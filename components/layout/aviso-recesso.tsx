import { WhatsAppLink } from "@/components/whatsapp-link";
import { FASES_AVISO, scriptDoAviso } from "@/lib/aviso-recesso";

const MENSAGEM = "Olá! Vi o aviso de fim de ano no site e quero consultar o prazo de um serviço.";

/**
 * Faixa temporária de fim de ano. Fica no fluxo, acima do cabeçalho: não cobre
 * nada e sai da tela ao rolar. Nasce escondida; o script logo abaixo revela a
 * fase vigente antes da pintura, por isso não há salto de layout.
 *
 * Remover depois de 04/01/2027: este arquivo, lib/aviso-recesso.ts, o teste e
 * a linha no app/layout.tsx.
 */
export function AvisoRecesso() {
    return (
        <>
            <aside
                id="aviso-recesso"
                aria-label="Horário de fim de ano"
                data-nosnippet=""
                hidden
                suppressHydrationWarning
                className="relative z-10 bg-[#0A2466] text-white"
            >
                {FASES_AVISO.map((f) => (
                    <div key={f.inicio} hidden suppressHydrationWarning>
                        <div className="mx-auto flex max-w-6xl flex-col gap-1.5 px-4 py-2.5 text-sm leading-snug sm:flex-row sm:items-center sm:justify-center sm:gap-4">
                            <p>
                                <strong className="mr-2 font-semibold text-[#FFE12E]">{f.selo}</strong>{" "}
                                {f.texto}
                            </p>
                            <WhatsAppLink
                                text={MENSAGEM}
                                className="inline-flex min-h-6 w-fit shrink-0 items-center font-semibold underline decoration-[#FFE12E] decoration-2 underline-offset-4 hover:text-[#FFE12E]"
                            >
                                {f.cta}
                            </WhatsAppLink>
                        </div>
                    </div>
                ))}
            </aside>
            <script dangerouslySetInnerHTML={{ __html: scriptDoAviso(process.env.NODE_ENV !== "production") }} />
        </>
    );
}
