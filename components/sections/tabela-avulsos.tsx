import { GRUPOS_AVULSOS, reais, type Precos } from "@/lib/precos";

/** Tabela completa de avulsos. Os valores vêm só de lib/precos.ts. */
export function TabelaAvulsos({
    precos,
    id = "avulsos",
    titulo = "Serviços avulsos: contrate só o que precisa",
}: { precos: Precos; id?: string; titulo?: string }) {
    const itens = precos.avulsos;
    return (
        <section id={id} className="scroll-mt-24 border-t border-slate-100 bg-white py-14 md:py-20">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mx-auto mb-10 max-w-3xl text-center">
                    <h2 className="mb-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                        {titulo}
                    </h2>
                    <p className="text-lg text-slate-600">
                        Sem pacote. O valor final das peças “a partir de” sai depois da avaliação.
                    </p>
                    <p className="mt-2 text-sm font-semibold text-blue-700">{precos.aviso}</p>
                </div>
                <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
                    {GRUPOS_AVULSOS.map((grupo) => (
                        <div key={grupo} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                            <h3 className="bg-gradient-to-r from-blue-700 to-emerald-700 px-5 py-3 font-extrabold text-white">{grupo}</h3>
                            <ul className="divide-y divide-slate-100">
                                {itens.filter((i) => i.grupo === grupo).map((i) => (
                                    <li key={i.id} className="flex items-center justify-between gap-4 px-5 py-3">
                                        <span className="font-semibold text-slate-800">
                                            {i.nome}
                                            {i.detalhe && <span className="block text-xs font-normal text-slate-500">{i.detalhe}</span>}
                                        </span>
                                        <span className="shrink-0 text-right">
                                            {i.aPartirDe && <span className="mr-1 text-xs text-slate-500">a partir de</span>}
                                            <span className="font-extrabold text-blue-700">R$ {reais(i.valor)}</span>
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-slate-600">
                    Cobertor: sob avaliação. Não encontrou o item? Mande uma foto dele no WhatsApp e fazemos o orçamento.
                </p>
            </div>
        </section>
    );
}
