import { INSTANTES, faseEm, precosDaFase, type Fase, type Instantes } from "@/lib/precos";

/**
 * Relógio do servidor. As páginas são montadas a cada visita
 * (`connection()` em app/layout.tsx), então a virada acontece sozinha.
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

/**
 * Recuperação: PRECOS_FIXAR=2027 liga a tabela 2027 sem depender do relógio.
 * Só funciona para 2027; não existe chave para voltar aos preços de 2026.
 */
export const fixado = (env: Record<string, string | undefined> = process.env) => env.PRECOS_FIXAR === "2027";

export function faseAgora(agora = Date.now(), env: Record<string, string | undefined> = process.env): Fase {
    return fixado(env) ? "nova" : faseEm(agora, instantes(env));
}

export const precosAgora = () => precosDaFase(faseAgora());
