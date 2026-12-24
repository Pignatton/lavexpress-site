import { Metadata } from "next";
import { precosAgora } from "@/lib/precos-agora";
import { ViradaPrecos } from "@/components/virada-precos";
import { QuickCalculator } from "@/components/sections/quick-calculator";

export const metadata: Metadata = {
    alternates: { canonical: "/agendamento" },
    title: "Simular preços e pedir orçamento",
    description: "Peça seu atendimento na Lavexpress, em Jardim Camburi, Vitória (ES). Coleta e entrega: consulte as condições pelo WhatsApp.",
};

export default function AgendamentoPage() {
    return (
        <main className="min-h-screen bg-slate-50 pb-32">
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                        Simule e peça o seu orçamento
                    </h1>
                    <p className="mt-4 text-lg text-slate-600">
                        Selecione os itens abaixo para uma estimativa ou fale com a gente no WhatsApp.
                    </p>
                </div>

                <ViradaPrecos />
                <QuickCalculator precos={precosAgora()} />
            </div>
        </main>
    );
}
