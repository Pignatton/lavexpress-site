"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { faseEm, type Fase, type Instantes } from "@/lib/precos";

/**
 * Segunda trava da virada: se a página veio do cache com a fase anterior, ou se
 * ficou aberta durante a troca, busca a versão nova sem o visitante fazer nada.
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
                // O cache se renova logo depois do primeiro pedido atrasado.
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
        return () => {
            clearTimeout(relogio);
            document.removeEventListener("visibilitychange", aoVoltar);
        };
    }, [router, fase, aviso, inicio]);
    return null;
}
