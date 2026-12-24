import type { Avulso, Precos } from "@/lib/precos";

/** "Blazer" existe em dois serviços: na lista enviada ao WhatsApp, o de passar precisa dizer que é só passar. */
export function nomeCompleto(item: Avulso): string {
    return item.grupo === "Somente passar" ? `${item.nome} (só passar)` : item.nome;
}

export function calcularTotal(precos: Precos, items: { [key: string]: number }): number {
    return Object.entries(items).reduce((total, [id, quantity]) => {
        const item = precos.avulsos.find((i) => i.id === id);
        return total + (item ? item.valor * quantity : 0);
    }, 0);
}

export function formatarMoeda(valor: number): string {
    return new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL",
    }).format(valor);
}
