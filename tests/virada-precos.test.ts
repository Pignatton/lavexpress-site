import { describe, expect, it } from "vitest";

import { calcularTotal } from "@/lib/calcularEstimativa";
import { ofertasJsonLd } from "@/lib/ofertas-json-ld";
import { INSTANTES, avulso, faseEm, precosDaFase } from "@/lib/precos";
import { faseAgora, instantes } from "@/lib/precos-agora";

const em = (iso: string) => faseEm(Date.parse(iso));

describe("Virada automática, horário de Brasília", () => {
    it.each([
        ["2026-12-24T12:00:00-03:00", "atual"],
        ["2026-12-29T23:59:59-03:00", "atual"],
        ["2026-12-30T00:00:00-03:00", "aviso"],
        ["2027-01-04T08:59:59-03:00", "aviso"],
        ["2027-01-04T09:00:00-03:00", "nova"],
        ["2027-06-01T00:00:00-03:00", "nova"],
        // O servidor da Vercel usa UTC: 9h em Brasília = 12h UTC.
        ["2027-01-04T11:59:59Z", "aviso"],
        ["2027-01-04T12:00:00Z", "nova"],
    ])("%s → %s", (quando, fase) => expect(em(quando)).toBe(fase));

    it("em produção ninguém antecipa a data", () => {
        const env = { PRECOS_INICIO_TESTE: "2020-01-01T00:00:00Z", PRECOS_AVISO_TESTE: "2020-01-01T00:00:00Z" };
        expect(instantes({ ...env, VERCEL_ENV: "production" })).toEqual(INSTANTES);
        expect(instantes({ ...env, VERCEL_ENV: "preview" }).inicio).toBe(env.PRECOS_INICIO_TESTE);
    });
});

describe("Recuperação", () => {
    const antes = Date.parse("2027-01-04T11:00:00Z");
    const depois = Date.parse("2027-01-04T12:00:00Z");
    it("PRECOS_FIXAR=2027 liga a tabela nova, inclusive em produção", () => {
        expect(faseAgora(antes, { PRECOS_FIXAR: "2027", VERCEL_ENV: "production" })).toBe("nova");
    });
    it("nenhum outro valor muda a data nem traz 2026 de volta", () => {
        for (const v of [undefined, "", "2026", "nao"]) {
            expect(faseAgora(antes, { PRECOS_FIXAR: v, VERCEL_ENV: "production" })).toBe("aviso");
            expect(faseAgora(depois, { PRECOS_FIXAR: v, VERCEL_ENV: "production" })).toBe("nova");
        }
    });
});

describe("Fuso do servidor não muda a virada", () => {
    it.each(["UTC", "America/Sao_Paulo", "America/Rio_Branco", "Asia/Tokyo", "Pacific/Kiritimati"])("%s", (fuso) => {
        const antigo = process.env.TZ;
        process.env.TZ = fuso;
        try {
            expect(em("2027-01-04T11:59:59Z")).toBe("aviso");
            expect(em("2027-01-04T12:00:00Z")).toBe("nova");
        } finally {
            if (antigo === undefined) delete process.env.TZ; else process.env.TZ = antigo;
        }
    });
});

describe("Tabela 2026 preservada até a virada", () => {
    const atual = precosDaFase("atual");
    it("pacotes de 2026", () => {
        const valores = (t: { valor: number }[]) => t.map((p) => p.valor);
        expect(valores(atual.pacotes.lavarSecar)).toEqual([365, 430, 590, 730, 945, 1065, 1195, 1450]);
        expect(valores(atual.pacotes.lavarSecarPassar)).toEqual([360, 435, 570, 710, 885, 1045, 1155, 1410]);
        expect(valores(atual.pacotes.passar)).toEqual([320, 390, 510, 640]);
    });
    it("avulsos de 2026, mesmos itens de 2027", () => {
        expect(avulso(atual, "cesto").valor).toBe(55);
        expect(avulso(atual, "tenis").valor).toBe(50);
        expect(atual.avulsos.map((a) => a.id)).toEqual(precosDaFase("nova").avulsos.map((a) => a.id));
        expect(calcularTotal(atual, { cesto: 2, terno: 1, "edredom-casal": 1 })).toBe(208);
    });
    it("antes de 30/12 nada fala da nova tabela", () => {
        expect(JSON.stringify(atual)).not.toContain("2027");
        expect(atual.proxima).toBeUndefined();
        expect(JSON.stringify(ofertasJsonLd(atual))).not.toContain("2027");
    });
    it("de 30/12 a 04/01: valores de 2026, com as duas datas", () => {
        const aviso = precosDaFase("aviso");
        expect(aviso.pacotes).toEqual(atual.pacotes);
        expect(aviso.aviso).toContain("até 03/01/2027");
        expect(aviso.aviso).toContain("a partir de 04/01/2027, às 9h");
        expect(aviso.proxima?.ano).toBe(2027);
        expect(aviso.proxima?.aviso).toContain("04/01/2027");
    });
    it("depois da virada não sobra 2026", () => {
        expect(precosDaFase("nova").proxima).toBeUndefined();
        expect(JSON.stringify(precosDaFase("nova"))).not.toContain("2026");
    });
});
