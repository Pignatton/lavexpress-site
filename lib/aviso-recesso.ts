/**
 * Aviso temporário de fim de ano (29/12/2026, 18h, a 04/01/2027, 9h).
 *
 * Todas as datas são instantes absolutos com o fuso de Brasília escrito
 * (-03:00). Nunca use getHours() aqui: o relógio do visitante pode estar em
 * outro fuso. Fora da janela não há aviso, então o componente se remove
 * sozinho às 9h de 04/01/2027, sem novo deploy.
 */
export type FaseAviso = {
    /** Início (inclusive), horário de Brasília. */
    inicio: string;
    /** Fim (exclusive), horário de Brasília. */
    fim: string;
    selo: string;
    texto: string;
    cta: string;
};

const FALAR = "Chamar no WhatsApp";

export const FASES_AVISO: readonly FaseAviso[] = [
    { inicio: "2026-12-29T18:00:00-03:00", fim: "2027-01-01T00:00:00-03:00", selo: "Recesso", texto: "Loja fechada até domingo, 03/01. Voltamos na segunda, 04/01, às 9h.", cta: FALAR },
    { inicio: "2027-01-01T00:00:00-03:00", fim: "2027-01-04T00:00:00-03:00", selo: "Feliz 2027!", texto: "Loja em recesso até domingo, 03/01. Voltamos na segunda, 04/01, às 9h.", cta: FALAR },
    { inicio: "2027-01-04T00:00:00-03:00", fim: "2027-01-04T09:00:00-03:00", selo: "Voltamos hoje", texto: "Abrimos às 9h desta segunda, 04/01.", cta: FALAR },
];

/** Índice da fase vigente, ou -1 quando não há aviso. */
export function indiceDaFase(agora: number, fases: readonly { inicio: string; fim: string }[] = FASES_AVISO): number {
    return fases.findIndex((f) => agora >= Date.parse(f.inicio) && agora < Date.parse(f.fim));
}

/**
 * Script que roda antes da primeira pintura: mostra a fase vigente e agenda a
 * próxima troca. As páginas são estáticas; decidir a data no servidor
 * congelaria a mensagem do dia do build.
 *
 * `permitirSimulacao` só é ligado fora de produção: aceita ?aviso=<data ISO>.
 */
export function scriptDoAviso(permitirSimulacao: boolean): string {
    const limites = FASES_AVISO.map((f) => [Date.parse(f.inicio), Date.parse(f.fim)]);
    const simulacao = permitirSimulacao
        ? "var q=new URLSearchParams(location.search).get('aviso');if(q)d=Date.parse(q)-Date.now();"
        : "";
    return `(function(){var L=${JSON.stringify(limites)},d=0;${simulacao}function m(){var b=document.getElementById('aviso-recesso');if(!b)return;var n=Date.now()+d,k=-1;for(var i=0;i<L.length;i++)if(n>=L[i][0]&&n<L[i][1])k=i;for(var j=0;j<b.children.length;j++)b.children[j].hidden=j!==k;b.hidden=k<0;if(n<L[L.length-1][1])setTimeout(m,Math.min(60000,Math.max(1000,(k<0?L[0][0]:L[k][1])-n)))}m();document.addEventListener('visibilitychange',m)})();`;
}
