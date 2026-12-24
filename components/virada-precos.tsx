import { AtivacaoPrecos } from "@/components/ativacao-precos";
import { instantes, precosAgora } from "@/lib/precos-agora";

/** Colocar em toda página que mostra preço. */
export const ViradaPrecos = () => <AtivacaoPrecos fase={precosAgora().fase} instantes={instantes()} />;
