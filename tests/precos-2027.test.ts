import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { calcularTotal } from "@/lib/calcularEstimativa";
import { ofertasJsonLd } from "@/lib/ofertas-json-ld";
import { PRECOS, avulso, melhorFaixa, reais } from "@/lib/precos";

/**
 * Tabela 2027, única do site desde 29/12/2026. `fonte-master-2027.csv` é cópia da fonte
 * dos catálogos MASTER homologados em 22/12/2026: preço divergente derruba o teste.
 */
const NOVA = PRECOS;
const PACOTES = NOVA.pacotes;
const AVULSOS = NOVA.avulsos;
const raiz = fileURLToPath(new URL("..", import.meta.url));
const linhas = readFileSync(join(raiz, "tests/fonte-master-2027.csv"), "utf8")
    .replace(/^\uFEFF/, "").trim().split(/\r?\n/).slice(1)
    .map((l) => l.split(";"))
    .map(([servico, modalidade, pecas, valor, aPartir, porPeca]) => ({
        servico, modalidade, pecas: Number(pecas), valor: Number(valor),
        aPartir: aPartir === "sim", porPeca: Number(porPeca.replace(",", ".")),
    }));

describe("Pacotes iguais ao MASTER", () => {
    const tipos = {
        "Lavar + Secar": PACOTES.lavarSecar,
        "Lavar + Secar + Passar": PACOTES.lavarSecarPassar,
        "Somente Passar": PACOTES.passar,
    };
    it.each(Object.entries(tipos))("%s", (tipo, tabela) => {
        const fonte = linhas.filter((l) => l.servico === `Pacote ${tipo}`)
            .map(({ pecas, valor, porPeca }) => ({ pecas, valor, porPeca }));
        expect(tabela).toEqual(fonte);
    });
    it("são 20 faixas", () => {
        expect(Object.values(PACOTES).flat()).toHaveLength(20);
    });
    it("menor valor por peça de cada tipo", () => {
        expect(melhorFaixa(PACOTES.lavarSecar)).toMatchObject({ pecas: 360, porPeca: 4.69 });
        expect(melhorFaixa(PACOTES.lavarSecarPassar)).toMatchObject({ pecas: 320, porPeca: 5.14 });
        expect(melhorFaixa(PACOTES.passar)).toMatchObject({ pecas: 120, porPeca: 6.21 });
    });
    it("exemplo de economia do MASTER: R$ 435", () => {
        expect(3 * PACOTES.lavarSecarPassar[0].valor - PACOTES.lavarSecarPassar[3].valor).toBe(435);
    });
});

describe("Avulsos iguais ao MASTER", () => {
    const fonte = linhas.filter((l) => !l.servico.startsWith("Pacote"));
    const chave = (nome: string, passar: boolean) => `${passar ? "passar:" : ""}${nome.toLowerCase()}`;
    // O MASTER junta queen e king numa linha só, com o mesmo preço.
    const site = new Map(AVULSOS.flatMap((a) => {
        const nomes = a.id === "edredom-queen-king" ? ["Edredom queen", "Edredom king"] : [a.nome];
        return nomes.map((n) => [chave(n, a.grupo === "Somente passar"), a] as const);
    }));
    it("mesmos itens, nem a mais nem a menos", () => {
        expect([...site.keys()].sort()).toEqual(fonte.map((l) => chave(l.servico, l.modalidade === "Somente passar")).sort());
    });
    it("mesmos valores e mesmos 'a partir de'", () => {
        for (const l of fonte) {
            const a = site.get(chave(l.servico, l.modalidade === "Somente passar"));
            expect([l.servico, a?.valor, Boolean(a?.aPartirDe)]).toEqual([l.servico, l.valor, l.aPartir]);
        }
    });
    it("simulador usa a mesma tabela e soma certo", () => {
        expect(calcularTotal(NOVA, { cesto: 2, terno: 1, "edredom-casal": 1 })).toBe(245);
        expect(calcularTotal(NOVA, { inexistente: 3 })).toBe(0);
    });
});

describe("Fonte única", () => {
    const arquivos = (dir: string): string[] => readdirSync(join(raiz, dir)).flatMap((n) => {
        const p = `${dir}/${n}`;
        return statSync(join(raiz, p)).isDirectory() ? arquivos(p) : /\.tsx?$/.test(n) ? [p] : [];
    });
    it("nenhuma página, componente ou outra lib escreve preço à mão", () => {
        const achados = [...arquivos("app"), ...arquivos("components"), ...arquivos("lib")]
            .filter((f) => f !== "lib/precos.ts")
            .flatMap((f) => {
                const t = readFileSync(join(raiz, f), "utf8");
                return (t.match(/R\$\s?\d[\d.,]*|(?:valor|price|PRICE\w*)\s*[:=]\s*\d[\d.]*/g) ?? []).map((m) => `${f}: ${m}`);
            });
        expect(achados).toEqual([]);
    });
    it("só existe a tabela 2027, sem anúncio de mudança futura", () => {
        const ofertas = ofertasJsonLd(NOVA).itemListElement as { price?: number; priceSpecification?: { minPrice: number } }[];
        const valores = ofertas.map((o) => o.price ?? o.priceSpecification?.minPrice);
        expect(valores).toHaveLength(39);
        expect(new Set(valores)).toEqual(new Set(linhas.map((l) => l.valor)));
        for (const f of ["lib/precos.ts", "lib/ofertas-json-ld.ts", "components/sections/quick-calculator.tsx", "app/pacotes/page.tsx"])
            expect(readFileSync(join(raiz, f), "utf8")).not.toMatch(/_2026|04\/01\/2027|VALOR_2026|nova tabela/i);
        expect([NOVA.aviso, NOVA.avisoCurto, NOVA.contratados].join(" ")).not.toMatch(/2026|a partir de|nova/i);
    });
    it("formato dos valores", () => {
        expect(reais(1100)).toBe("1.100");
        expect(reais(10.5)).toBe("10,50");
        expect(reais(avulso(NOVA, "cesto").valor)).toBe("65");
    });
});

describe("Textos aprovados em 23/11/2026", () => {
    const ler = (f: string) => readFileSync(join(raiz, f), "utf8");
    it("rodapé (D4): Jardim Camburi e coleta sob consulta", () => {
        const rodape = ler("components/layout/site-footer.tsx").replace(/\s+/g, " ");
        expect(rodape).toContain(
            "Lavanderia em Jardim Camburi, Vitória/ES. Coleta e entrega mediante consulta de disponibilidade e condições.",
        );
    });
    it("Termos (D2): data de atualização da publicação", () => {
        expect(ler("app/termos/page.tsx")).toMatch(/const ATUALIZADO_EM = "23 de novembro de 2026";/);
    });
});
