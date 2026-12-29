import { afterEach, describe, expect, it, vi } from "vitest";
import { FASES_AVISO, indiceDaFase, scriptDoAviso } from "@/lib/aviso-recesso";

const em = (brasilia: string) => Date.parse(`${brasilia}:00-03:00`);
const fase = (brasilia: string) => FASES_AVISO[indiceDaFase(em(brasilia))];

describe("aviso de fim de ano: fases", () => {
    it("não tem buraco nem sobreposição entre as fases", () => {
        for (let i = 1; i < FASES_AVISO.length; i++) expect(FASES_AVISO[i].inicio).toBe(FASES_AVISO[i - 1].fim);
    });

    it.each([
        ["2026-12-29T18:00", "Loja fechada até domingo, 03/01"],
        ["2026-12-31T23:59", "Loja fechada até domingo, 03/01"],
        ["2027-01-01T00:00", "Loja em recesso até domingo, 03/01"],
        ["2027-01-03T23:59", "Loja em recesso até domingo, 03/01"],
        ["2027-01-04T08:59", "Abrimos às 9h desta segunda"],
    ])("%s mostra: %s", (quando, trecho) => expect(fase(quando).texto).toContain(trecho));

    it("some às 9h de 04/01/2027 e não existe antes de 29/12, 18h", () => {
        expect(indiceDaFase(em("2027-01-04T09:00"))).toBe(-1);
        expect(indiceDaFase(em("2027-06-01T12:00"))).toBe(-1);
        expect(indiceDaFase(em("2026-12-29T17:59"))).toBe(-1);
    });

    it("os dias da semana escritos batem com o calendário", () => {
        const nomes = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
        for (const f of FASES_AVISO)
            for (const [, dia, d, m] of f.texto.matchAll(/(domingo|segunda|terça|quarta|quinta|sexta|sábado), (\d\d)\/(\d\d)/gi)) {
                const ano = m === "01" ? 2027 : 2026;
                expect(nomes[new Date(Date.UTC(ano, Number(m) - 1, Number(d))).getUTCDay()]).toBe(dia.toLowerCase());
            }
    });
});

describe("aviso de fim de ano: script do navegador", () => {
    afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

    function montar(quando: string) {
        vi.useFakeTimers();
        vi.setSystemTime(em(quando));
        const barra = { hidden: true, children: FASES_AVISO.map(() => ({ hidden: true })) };
        vi.stubGlobal("document", { getElementById: () => barra, addEventListener: () => {} });
        new Function(scriptDoAviso(false))();
        return { barra, visiveis: () => barra.children.flatMap((c, i) => (c.hidden ? [] : [i])) };
    }

    it("concorda com indiceDaFase de meia em meia hora, no período todo", () => {
        for (let t = em("2026-12-29T00:00"); t < em("2027-01-05T00:00"); t += 1_800_000) {
            const { barra, visiveis } = montar(new Date(t - 3 * 3_600_000).toISOString().slice(0, 16));
            const k = indiceDaFase(t);
            expect(visiveis()).toEqual(k < 0 ? [] : [k]);
            expect(barra.hidden).toBe(k < 0);
        }
    });

    it("troca e se remove sozinho com a página aberta", () => {
        const { barra, visiveis } = montar("2026-12-31T23:59");
        expect(visiveis()).toEqual([0]);
        vi.advanceTimersByTime(61_000);
        expect(visiveis()).toEqual([1]);
        const fim = montar("2027-01-04T08:59");
        expect(fim.barra.hidden).toBe(false);
        vi.advanceTimersByTime(61_000);
        expect(fim.barra.hidden).toBe(true);
        expect(barra).toBeTruthy();
    });

    it("em produção não aceita data simulada", () => {
        expect(scriptDoAviso(false)).not.toContain("aviso')");
        expect(scriptDoAviso(true)).toContain("URLSearchParams");
    });
});
