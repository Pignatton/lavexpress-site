import { INSTANTES, faseEm, precosDaFase, type Instantes } from "@/lib/precos";

/**
 * Relógio do servidor. As páginas são regeradas a cada minuto
 * (`revalidate` em app/layout.tsx), então a virada acontece sozinha.
 *
 * Fora da produção dá para ensaiar a virada com PRECOS_AVISO_TESTE e
 * PRECOS_INICIO_TESTE (data ISO). Em produção as duas são ignoradas.
 */
export function instantes(env: Record<string, string | undefined> = process.env): Instantes {
    if (env.VERCEL_ENV === "production") return INSTANTES;
    return {
        aviso: env.PRECOS_AVISO_TESTE || INSTANTES.aviso,
        inicio: env.PRECOS_INICIO_TESTE || INSTANTES.inicio,
    };
}

export const precosAgora = () => precosDaFase(faseEm(Date.now(), instantes()));
