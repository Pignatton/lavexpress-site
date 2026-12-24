/**
 * TABELA DE PREÇOS — FONTE ÚNICA DO SITE, COM VIRADA AUTOMÁTICA.
 *
 * As duas tabelas moram aqui e o relógio decide qual aparece:
 *   até 29/12/2026            → tabela 2026, sem anúncio (fase "atual")
 *   de 30/12/2026 às 0h       → tabela 2026, com aviso da nova (fase "aviso")
 *   de 04/01/2027 às 9h       → tabela 2027 (fase "nova")
 * Horário de Brasília (UTC-3, sem horário de verão). Ver lib/precos-agora.ts.
 *
 * Origem de 2027: catálogos MASTER homologados pelo dono em 22/12/2026.
 * Origem de 2026: pacotes, tabela publicada no site; avulsos, tabela da loja de 03/11/2026.
 * Vigência decidida pelo dono em 24/12/2026.
 *
 * Nenhuma página escreve preço à mão. Para mudar um preço, mude APENAS este
 * arquivo e rode `npm test`. Item fora do MASTER não tem preço no site.
 */

export type Fase = "atual" | "aviso" | "nova";
export type Instantes = { aviso: string; inicio: string };

export const INSTANTES: Instantes = {
    aviso: "2026-12-30T00:00:00-03:00",
    inicio: "2027-01-04T09:00:00-03:00",
};

export function faseEm(agora: number, instantes: Instantes = INSTANTES): Fase {
    if (agora >= Date.parse(instantes.inicio)) return "nova";
    return agora >= Date.parse(instantes.aviso) ? "aviso" : "atual";
}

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

const PACOTES_2026: Pacotes = {
    lavarSecar: [
        faixa(60, 365), faixa(80, 430), faixa(120, 590), faixa(160, 730),
        faixa(215, 945), faixa(245, 1065), faixa(280, 1195), faixa(360, 1450),
    ],
    lavarSecarPassar: [
        faixa(40, 360), faixa(60, 435), faixa(90, 570), faixa(120, 710),
        faixa(160, 885), faixa(200, 1045), faixa(240, 1155), faixa(320, 1410),
    ],
    passar: [faixa(40, 320), faixa(60, 390), faixa(90, 510), faixa(120, 640)],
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

/** Mesmos itens de 2027 com o valor praticado em 2026. */
const VALOR_2026: Record<IdAvulso, number> = {
    cesto: 55, "camisa-social": 18, "calca-jeans": 15, blazer: 35, terno: 48,
    "vestido-simples": 45, "vestido-festa": 90, lencol: 15,
    "edredom-solteiro": 45, "edredom-casal": 50, "edredom-queen-king": 55,
    cortina: 55, "cortina-dupla": 75, tenis: 50,
    jaqueta: 60, "jaqueta-couro": 75, sobretudo: 70,
    "passar-malha": 8, "passar-blazer": 20,
};
const AVULSOS_2026: Avulso[] = AVULSOS_2027.map((a) => ({ ...a, valor: VALOR_2026[a.id] }));

export const GRUPOS_AVULSOS: GrupoAvulso[] = [
    "Dia a dia e sociais", "Cama e casa", "Calçados e casacos", "Somente passar",
];

export type Precos = {
    ano: 2026 | 2027;
    fase: Fase;
    pacotes: Pacotes;
    avulsos: Avulso[];
    /** Frase que acompanha toda exibição de preço. */
    aviso: string;
    /** Versão curta, para o texto enviado ao WhatsApp. */
    avisoCurto: string;
    /** Para clientes com pacote já contratado. */
    contratados: string;
    /** Só na fase "aviso": a tabela que ainda vai começar. */
    proxima?: Precos;
};

const NOVA: Precos = {
    ano: 2027,
    fase: "nova",
    pacotes: PACOTES_2027,
    avulsos: [...AVULSOS_2027],
    aviso: "Preços válidos a partir de 04/01/2027.",
    avisoCurto: "preços válidos a partir de 04/01/2027",
    contratados: "Pacotes já contratados seguem nas condições da contratação.",
};

const ATUAL: Precos = {
    ano: 2026,
    fase: "atual",
    pacotes: PACOTES_2026,
    avulsos: AVULSOS_2026,
    aviso: "Preços vigentes em 2026.",
    avisoCurto: "preços de 2026",
    contratados: "",
};

const AVISO: Precos = {
    ...ATUAL,
    fase: "aviso",
    aviso: "Preços válidos até 03/01/2027. A nova tabela vale a partir de 04/01/2027, às 9h.",
    avisoCurto: "preços válidos até 03/01/2027",
    contratados: NOVA.contratados,
    proxima: NOVA,
};

export function precosDaFase(fase: Fase): Precos {
    return { atual: ATUAL, aviso: AVISO, nova: NOVA }[fase];
}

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
