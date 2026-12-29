import { INSTANTES, type Pacote, type Precos } from "@/lib/precos";
import { SITE_URL } from "@/lib/site-url";

/** Catálogo de preços em schema.org. Só repete o que está visível em /pacotes. */
const oferta = (validade: object, nome: string, valor: number, minimo = false) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: nome },
    priceCurrency: "BRL",
    ...(minimo
        ? { priceSpecification: { "@type": "PriceSpecification", minPrice: valor, priceCurrency: "BRL" } }
        : { price: valor }),
    ...validade,
});

const pacote = (validade: object, tipo: string, t: Pacote[]) => t.map((p) => oferta(validade, `Pacote ${tipo}, ${p.pecas} peças, uso em até 90 dias`, p.valor));

export function ofertasJsonLd(precos: Precos): Record<string, unknown> {
    const v = { nova: { validFrom: INSTANTES.inicio }, aviso: { validThrough: INSTANTES.inicio }, atual: {} }[precos.fase];
    return {
        "@context": "https://schema.org",
        "@type": "OfferCatalog",
        name: "Pacotes e serviços avulsos da Lavexpress",
        url: `${SITE_URL}/pacotes`,
        provider: { "@id": `${SITE_URL}/#negocio` },
        itemListElement: [
            ...pacote(v, "lavar e secar", precos.pacotes.lavarSecar),
            ...pacote(v, "lavar, secar e passar", precos.pacotes.lavarSecarPassar),
            ...pacote(v, "somente passar", precos.pacotes.passar),
            ...precos.avulsos.map((a) => oferta(v, a.grupo === "Somente passar" ? `${a.nome}, somente passar` : a.nome, a.valor, a.aPartirDe)),
        ],
    };
}
