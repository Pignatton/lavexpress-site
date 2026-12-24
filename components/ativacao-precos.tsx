"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { faseEm, type Fase, type Instantes } from "@/lib/precos";

/**
 * Segunda trava da virada: se a página ficou aberta durante a troca, ou voltou da
 * memória do navegador (botão "voltar"), busca a versão nova sozinha.
 */
export function AtivacaoPrecos({ fase, instantes }: { fase: Fase; instantes: Instantes }) {
    const router = useRouter();
    const { aviso, inicio } = instantes;
    useEffect(() => {
        const limites = { aviso, inicio };
        let relogio: ReturnType<typeof setTimeout>;
        let tentativas = 0;
        const conferir = () => {
            const agora = Date.now();
            if (faseEm(agora, limites) !== fase) {
                // Poucas tentativas: o relógio do aparelho pode estar errado, e vale o do servidor.
                if (tentativas++ < 6) {
                    router.refresh();
                    relogio = setTimeout(conferir, 3000 * tentativas);
                }
                return;
            }
            const proximo = [aviso, inicio].map((d) => Date.parse(d)).find((d) => d > agora);
            if (proximo) relogio = setTimeout(conferir, Math.min(proximo - agora + 1000, 6 * 3600 * 1000));
        };
        const aoVoltar = () => {
            if (document.visibilityState !== "visible") return;
            clearTimeout(relogio);
            conferir();
        };
        conferir();
        document.addEventListener("visibilitychange", aoVoltar);
        window.addEventListener("pageshow", aoVoltar);
        return () => {
            clearTimeout(relogio);
            document.removeEventListener("visibilitychange", aoVoltar);
            window.removeEventListener("pageshow", aoVoltar);
        };
    }, [router, fase, aviso, inicio]);
    return null;
}
