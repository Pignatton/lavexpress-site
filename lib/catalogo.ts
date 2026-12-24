// Preços: só em lib/precos.ts. Este arquivo tem apenas os textos dos serviços.

export const SERVICES_DETAILS: Record<string, {
    title: string;
    subtitle: string;
    heroImage: string;
    description: string;
    benefits: { title: string; description: string; icon: "Clock" | "ShieldCheck" | "Truck" | "Sparkles" | "Zap" | "Wallet" }[];
    process: { step: number; title: string; description: string }[];
    faq?: { question: string; answer: string }[];
    included?: string[];
    allowedItems?: string[];
    excludedItems?: string[];
    ctaText: string;
}> = {
    "lavagem-de-roupas": {
        title: "Serviço por Cesto",
        subtitle: "A solução ideal para quem busca comodidade total, economia e praticidade.",
        heroImage: "/images/service_basket.png",
        description: "Você recebe um cesto exclusivo, coloca suas roupas do dia a dia, e nós cuidamos de todo o processo. Atenção: O cliente decide a separação das peças. Se colocar tudo junto no cesto, lavaremos tudo junto (responsabilidade do cliente sobre mistura de cores).",
        benefits: [
            { title: "Economia de Tempo", description: "Você não perde horas lavando roupa. Deixe isso com a gente.", icon: "Clock" },
            { title: "Valor por cesto", description: "O valor é por cesto, e não peça por peça.", icon: "Wallet" },
            { title: "Atendimento no balcão", description: "Traga à loja em Jardim Camburi. Coleta e entrega: consulte as condições.", icon: "Truck" }
        ],
        included: [
            "Atendimento no balcão (coleta e entrega: consulte as condições)",
            "Lavagem profissional com produtos adequados",
            "Secagem",
            "Dobra organizada",
            "Processo padronizado"
        ],
        allowedItems: [
            "Camisetas",
            "Calças",
            "Bermudas",
            "Shorts",
            "Roupas íntimas",
            "Meias",
            "Pijamas",
            "Roupas leves em geral"
        ],
        excludedItems: [
            "Edredons e cobertores",
            "Ternos e blazers",
            "Vestidos de festa",
            "Peças delicadas ou especiais",
            "Qualquer roupa que não possa ser lavada em máquina"
        ],
        process: [
            { step: 1, title: "Solicitação", description: "Peça seu cesto exclusivo Lavexpress." },
            { step: 2, title: "Preenchimento", description: "Coloque suas roupas (separe por cor se desejar lavagem separada)." },
            { step: 3, title: "Lavagem", description: "Lavamos conforme o seu cesto." },
            { step: 4, title: "Retirada", description: "Você retira tudo limpo, seco e dobrado." }
        ],
        ctaText: "Pedir Meu Cesto"
    },
    "lavagem-de-tenis": {
        title: "Spa de Tênis e Calçados",
        subtitle: "Seus tênis favoritos, novos de novo.",
        heroImage: "/imagens/hero-sneakers.png",
        description: "Tênis sujo estraga qualquer visual. Mande uma foto do par pelo WhatsApp: avaliamos o material e o estado e passamos o valor e o prazo antes de fechar.",
        benefits: [
            { title: "Avaliação do par", description: "Olhamos o material e o estado antes de fechar.", icon: "Sparkles" },
            { title: "Orçamento antes", description: "Valor e prazo confirmados antes de você autorizar.", icon: "ShieldCheck" },
            { title: "Atendimento no balcão", description: "Traga o par à loja em Jardim Camburi.", icon: "Zap" }
        ],
        process: [
            { step: 1, title: "Avaliação", description: "Inspecionamos o material e o estado do calçado." },
            { step: 2, title: "Orçamento", description: "Confirmamos valor e prazo antes de fechar." },
            { step: 3, title: "Lavagem", description: "Conforme o material do par." },
            { step: 4, title: "Retirada", description: "Você retira o par na loja." }
        ],
        faq: [
            { question: "Qual é o prazo?", answer: "O prazo é confirmado após a avaliação do material e do estado do par." },
            { question: "Lavam qualquer material?", answer: "Depende do par. Mande uma foto pelo WhatsApp que a equipe avalia." }
        ],
        ctaText: "Pedir orçamento do meu tênis"
    },
    "lavagem-de-edredons": {
        title: "Edredons e Cobertores",
        subtitle: "Peças volumosas que não cabem bem na máquina de casa.",
        heroImage: "/images/carousel_comforter.png",
        description: "Edredons e cobertores são pesados e difíceis de lavar e secar em casa. Traga ao balcão: confirmamos valor e prazo antes de fechar.",
        benefits: [
            { title: "Lavar e secar", description: "Peças volumosas lavadas e secas na loja.", icon: "Sparkles" },
            { title: "Orçamento antes", description: "Valor e prazo confirmados antes de fechar.", icon: "ShieldCheck" },
            { title: "Atendimento no balcão", description: "Traga à loja em Jardim Camburi.", icon: "Zap" }
        ],
        process: [
            { step: 1, title: "Avaliação", description: "Conferimos o tamanho e o tipo da peça." },
            { step: 2, title: "Lavagem", description: "Conforme o que a etiqueta permite." },
            { step: 3, title: "Secagem", description: "A peça é seca na loja." },
            { step: 4, title: "Retirada", description: "Você retira na loja." }
        ],
        faq: [
            { question: "Qual é o prazo?", answer: "O prazo depende da peça e é confirmado antes de fechar." },
            { question: "Vocês buscam?", answer: "Coleta e entrega: consulte as condições pelo WhatsApp." }
        ],
        ctaText: "Pedir orçamento"
    },
    "passadoria": {
        title: "Passadoria Express",
        subtitle: "Chega de perder horas no ferro de passar.",
        heroImage: "/images/carousel_ironing.png",
        description: "Passar roupa toma tempo. Deixe isso com a gente: você traz as peças e retira tudo passado, pronto para vestir.",
        benefits: [
            { title: "Roupa pronta para usar", description: "Camisas e roupas de trabalho passadas com cuidado.", icon: "Sparkles" },
            { title: "Economia de Tempo", description: "Quantas horas você gasta passando? Nós devolvemos esse tempo para você.", icon: "Clock" },
            { title: "Orçamento antes", description: "Valor e prazo confirmados antes de fechar.", icon: "Truck" }
        ],
        process: [
            { step: 1, title: "Balcão", description: "Você traz as roupas limpas e secas à loja." },
            { step: 2, title: "Orçamento", description: "Confirmamos valor e prazo antes de fechar." },
            { step: 3, title: "Passadoria", description: "As peças são passadas conforme o tecido." },
            { step: 4, title: "Retirada", description: "Você retira tudo pronto para usar." }
        ],
        faq: [
            { question: "Como as peças voltam?", answer: "Combine no atendimento como prefere receber as peças." },
            { question: "Qual o prazo?", answer: "O prazo depende do volume e é confirmado antes de fechar." },
            { question: "Passam qualquer tecido?", answer: "Depende do tecido e da etiqueta. Na dúvida, mande uma foto pelo WhatsApp." }
        ],
        ctaText: "Quero Minhas Roupas Passadas"
    },
    "lavagem-de-cortinas": {
        title: "Cortinas",
        subtitle: "Peças grandes que dão trabalho em casa.",
        heroImage: "/images/carousel_delicate.png",
        description: "Cortinas acumulam poeira e são pesadas para lavar em casa. Informe o tipo e o tamanho aproximado e receba o orçamento.",
        benefits: [
            { title: "Orçamento antes", description: "Valor e prazo confirmados antes de fechar.", icon: "ShieldCheck" },
            { title: "Peças grandes", description: "Cortinas pesadas para lavar e secar em casa.", icon: "Sparkles" },
            { title: "Atendimento no balcão", description: "Traga à loja em Jardim Camburi.", icon: "Truck" }
        ],
        process: [
            { step: 1, title: "Orçamento", description: "Você informa tipo e tamanho; confirmamos valor e prazo." },
            { step: 2, title: "Lavagem", description: "Conforme o tecido e a etiqueta." },
            { step: 3, title: "Secagem", description: "A peça é seca na loja." },
            { step: 4, title: "Retirada", description: "Você retira na loja." }
        ],
        faq: [
            { question: "E a retirada e a instalação da cortina?", answer: "Fale com a gente no WhatsApp antes para combinar como a cortina chega e volta." },
        ],
        ctaText: "Orçar Lavagem de Casa"
    },
    "lavagem-de-ternos": {
        title: "Ternos e Roupas Sociais",
        subtitle: "Cuidado delicado para peças que exigem respeito.",
        heroImage: "/imagens/hero-suit.png",
        // A Lavexpress NÃO faz lavagem a seco. O nome do processo e os resultados
        // (durabilidade, remoção de manchas) não estão confirmados: o texto
        // descreve só o atendimento (avaliação e orçamento por peça).
        description: "Ternos, blazers e vestidos de festa com valor por peça. Consulte a equipe sobre a sua peça antes de trazer.",
        benefits: [
            { title: "Avaliação da peça", description: "A equipe olha tecido, etiqueta e manchas antes de fechar.", icon: "Zap" },
            { title: "Valor por peça", description: "Fora dos pacotes, com valor informado antes.", icon: "Sparkles" },
            { title: "Orçamento antes", description: "Valor e prazo confirmados antes de fechar.", icon: "ShieldCheck" }
        ],
        process: [
            { step: 1, title: "Avaliação", description: "Olhamos o tecido, a etiqueta e as manchas." },
            { step: 2, title: "Orçamento", description: "Valor e prazo confirmados antes de fechar." },
            { step: 3, title: "Cuidado", description: "Conforme o que a etiqueta da peça permite." },
            { step: 4, title: "Retirada", description: "Você retira a peça na loja." }
        ],
        faq: [
            { question: "Tira mancha?", answer: "Depende do tecido e do tempo da mancha. Mande uma foto que a equipe avalia." },
            { question: "Quanto tempo leva?", answer: "O prazo depende da peça e é confirmado antes de fechar." },
            { question: "Vocês buscam?", answer: "Coleta e entrega: consulte as condições pelo WhatsApp." }
        ],
        ctaText: "Cuidar dos Meus Ternos"
    }
};

export const SERVICES = Object.entries(SERVICES_DETAILS).map(([slug, details]) => ({
    title: details.title,
    description: details.subtitle,
    icon: "Sparkles", // Default icon for the list view if needed
    slug: slug
}));
