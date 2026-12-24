import { AVULSOS, PACOTES, VIGENCIA, type Avulso, type Pacote } from "@/lib/precos";
import { SITE_URL } from "@/lib/site-url";

/** Catálogo de preços em schema.org. Só repete o que está visível em /pacotes. */
const oferta = (nome: string, valor: number, minimo = false) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: nome },
    priceCurrency: "BRL",
    ...(minimo
        ? { priceSpecification: { "@type": "PriceSpecification", minPrice: valor, priceCurrency: "BRL" } }
        : { price: valor }),
    validFrom: VIGENCIA.inicio,
});

const pacote = (tipo: string, t: Pacote[]) => t.map((p) => oferta(`Pacote ${tipo}, ${p.pecas} peças, uso em até 90 dias`, p.valor));

export function ofertasJsonLd(): Record<string, unknown> {
    const avulsos: readonly Avulso[] = AVULSOS;
    return {
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "Pacotes e serviços avulsos da Lavexpress",
        url: `${SITE_URL}/pacotes`,
        provider: { "@id": `${SITE_URL}/#negocio` },
        itemListElement: [
            ...pacote("lavar e secar", PACOTES.lavarSecar),
            ...pacote("lavar, secar e passar", PACOTES.lavarSecarPassar),
            ...pacote("somente passar", PACOTES.passar),
            ...avulsos.map((a) => oferta(a.grupo === "Somente passar" ? `${a.nome}, somente passar` : a.nome, a.valor, a.aPartirDe)),
        ],
    };
}
