import { TabelaAvulsos } from "@/components/sections/tabela-avulsos";
import { reais, type Precos } from "@/lib/precos";

/** Apresentação antecipada: só existe entre o anúncio e o início da nova tabela. */
export function NovaTabela({ precos }: { precos?: Precos }) {
    if (!precos) return null;
    const grupos = [
        ["Lavar + Secar", precos.pacotes.lavarSecar],
        ["Lavar + Secar + Passar", precos.pacotes.lavarSecarPassar],
        ["Somente Passar", precos.pacotes.passar],
    ] as const;
    return (
        <div id="nova-tabela" className="scroll-mt-24 border-t-4 border-emerald-600">
            <section className="bg-emerald-50 py-14 md:py-20">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="mx-auto mb-10 max-w-3xl text-center">
                        <h2 className="mb-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
                            Nova tabela: a partir de 04/01/2027, às 9h
                        </h2>
                        <p className="text-lg text-slate-600">
                            Estes preços ainda não estão valendo. {precos.contratados}
                        </p>
                    </div>
                    <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
                        {grupos.map(([nome, faixas]) => (
                            <div key={nome} className="overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-sm">
                                <h3 className="bg-emerald-700 px-5 py-3 font-extrabold text-white">
                                    {nome}
                                    <span className="block text-xs font-semibold">A partir de 04/01/2027</span>
                                </h3>
                                <ul className="divide-y divide-slate-100">
                                    {faixas.map((f) => (
                                        <li key={f.pecas} className="flex items-center justify-between px-5 py-3">
                                            <span className="font-semibold text-slate-800">{f.pecas} peças</span>
                                            <span className="text-right">
                                                <span className="block font-extrabold text-emerald-700">R$ {reais(f.valor)}</span>
                                                <span className="block text-xs text-slate-500">R$ {reais(f.porPeca)} por peça</span>
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 text-center text-sm text-slate-600">Valor por peça: média com o uso de todo o pacote em até 90 dias.</p>
                </div>
            </section>
            <TabelaAvulsos precos={precos} id="avulsos-2027" titulo="Serviços avulsos a partir de 04/01/2027" />
        </div>
    );
}
