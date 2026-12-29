/**
 * TABELA DE PREÇOS 2027 — FONTE ÚNICA DO SITE.
 *
 * Origem: catálogos MASTER homologados pelo dono em 22/12/2026.
 * Vigência antecipada pelo dono em 29/12/2026, no recesso. A tabela de 2026 e a
 * troca por data saíram do código: não existe mais preço antigo para aparecer.
 *
 * Nenhuma página escreve preço à mão. Para mudar um preço, mude APENAS este
 * arquivo e rode `npm test`. Item fora do MASTER não tem preço no site.
 */

export type Pacote = { pecas: number; valor: number; porPeca: number };

/** Valor por peça = pacote ÷ quantidade, arredondado ao centavo (média com o uso de todo o pacote). */
const faixa = (pecas: number, valor: number): Pacote => ({
    pecas,
    valor,
    porPeca: Math.round((valor / pecas + Number.EPSILON) * 100) / 100,
});

export type Pacotes = { lavarSecar: Pacote[]; lavarSecarPassar: Pacote[]; passar: Pacote[] };

const PACOTES_2027: Pacotes = {
    lavarSecar: [
        faixa(60, 425), faixa(80, 500), faixa(120, 685), faixa(160, 850),
        faixa(215, 1100), faixa(245, 1240), faixa(280, 1390), faixa(360, 1690),
    ],
    lavarSecarPassar: [
        faixa(40, 420), faixa(60, 505), faixa(90, 665), faixa(120, 825),
        faixa(160, 1030), faixa(200, 1215), faixa(240, 1345), faixa(320, 1645),
    ],
    passar: [faixa(40, 375), faixa(60, 455), faixa(90, 595), faixa(120, 745)],
};

/** A faixa de menor valor por peça. Exibir sempre junto da quantidade de peças. */
export const melhorFaixa = (tabela: Pacote[]) =>
    tabela.reduce((a, b) => (b.porPeca < a.porPeca ? b : a));

export type GrupoAvulso = "Dia a dia e sociais" | "Cama e casa" | "Calçados e casacos" | "Somente passar";

export type Avulso = {
    id: string;
    nome: string;
    valor: number;
    grupo: GrupoAvulso;
    /** true = "a partir de": o valor final sai depois de avaliar a peça. */
    aPartirDe?: boolean;
    detalhe?: string;
};

const AVULSOS_2027 = [
    { id: "cesto", nome: "Cesto lavar + secar", valor: 65, grupo: "Dia a dia e sociais", detalhe: "em média, 14 a 20 peças do dia a dia, conforme o volume; passadoria à parte" },
    { id: "camisa-social", nome: "Camisa social", valor: 18, grupo: "Dia a dia e sociais" },
    { id: "calca-jeans", nome: "Calça jeans", valor: 18, grupo: "Dia a dia e sociais" },
    { id: "blazer", nome: "Blazer", valor: 40, grupo: "Dia a dia e sociais" },
    { id: "terno", nome: "Terno", valor: 55, grupo: "Dia a dia e sociais" },
    { id: "vestido-simples", nome: "Vestido simples", valor: 55, grupo: "Dia a dia e sociais", aPartirDe: true },
    { id: "vestido-festa", nome: "Vestido de festa", valor: 100, grupo: "Dia a dia e sociais", aPartirDe: true },
    { id: "lencol", nome: "Lençol", valor: 18, grupo: "Cama e casa", detalhe: "lavar, secar e passar" },
    { id: "edredom-solteiro", nome: "Edredom solteiro", valor: 50, grupo: "Cama e casa" },
    { id: "edredom-casal", nome: "Edredom casal", valor: 60, grupo: "Cama e casa" },
    { id: "edredom-queen-king", nome: "Edredom queen e king", valor: 65, grupo: "Cama e casa" },
    { id: "cortina", nome: "Cortina", valor: 65, grupo: "Cama e casa", aPartirDe: true },
    { id: "cortina-dupla", nome: "Cortina dupla", valor: 80, grupo: "Cama e casa" },
    { id: "tenis", nome: "Tênis e calçados", valor: 60, grupo: "Calçados e casacos", detalhe: "o par" },
    { id: "jaqueta", nome: "Jaqueta", valor: 70, grupo: "Calçados e casacos" },
    { id: "jaqueta-couro", nome: "Jaqueta de couro", valor: 80, grupo: "Calçados e casacos" },
    { id: "sobretudo", nome: "Sobretudo", valor: 80, grupo: "Calçados e casacos" },
    { id: "passar-malha", nome: "Camisa de malha", valor: 10, grupo: "Somente passar" },
    { id: "passar-blazer", nome: "Blazer", valor: 25, grupo: "Somente passar" },
] as const satisfies readonly Avulso[];

export type IdAvulso = (typeof AVULSOS_2027)[number]["id"];

export const GRUPOS_AVULSOS: GrupoAvulso[] = [
    "Dia a dia e sociais", "Cama e casa", "Calçados e casacos", "Somente passar",
];

export type Precos = {
    ano: 2027;
    pacotes: Pacotes;
    avulsos: Avulso[];
    /** Frase que acompanha toda exibição de preço. */
    aviso: string;
    /** Versão curta, para o texto enviado ao WhatsApp. */
    avisoCurto: string;
    /** Para clientes com pacote já contratado. */
    contratados: string;
};

export const PRECOS: Precos = {
    ano: 2027,
    pacotes: PACOTES_2027,
    avulsos: [...AVULSOS_2027],
    aviso: "Tabela de preços 2027.",
    avisoCurto: "tabela de preços 2027",
    contratados: "Pacotes já contratados seguem nas condições da contratação.",
};

export function avulso(precos: Precos, id: IdAvulso): Avulso {
    return precos.avulsos.find((a) => a.id === id) as Avulso;
}

/** 1100 → "1.100"; 7.08 → "7,08"; 10.5 → "10,50". */
export function reais(valor: number): string {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: Number.isInteger(valor) ? 0 : 2,
        maximumFractionDigits: 2,
    });
}
