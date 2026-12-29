import { AtivacaoPrecos } from "@/components/ativacao-precos";
import { fixado, instantes, precosAgora } from "@/lib/precos-agora";

/** Colocar em toda página que mostra preço. */
export const ViradaPrecos = () => fixado() ? null : <AtivacaoPrecos fase={precosAgora().fase} instantes={instantes()} />;
