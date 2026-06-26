/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, JourneyStep, QuizResult } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    category: 'motivacao',
    text: "Qual é a principal razão que te move a considerar o Jejum de Daniel agora?",
    options: [
      "Recebi uma palavra ou chamado de Deus e sinto que este é o momento certo",
      "Estou passando por uma situação difícil e preciso de uma resposta espiritual urgente",
      "Vi outras pessoas fazendo e fiquei curioso(a) para experimentar",
      "Quero emagrecer ou detox e o método religioso pareceu mais fácil de seguir"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 2,
    category: 'disciplina',
    text: "O que você sabe sobre o Jejum de Daniel e suas regras alimentares?",
    options: [
      "Conheço bem — abstenção de carnes, derivados e alimentos processados; base em vegetais, frutas e água",
      "Sei o básico: é um jejum mais leve, sem carne, mas não conheço as regras detalhadas",
      "Ouvi falar que é diferente do jejum normal, mas não sei explicar as diferenças",
      "Não tenho ideia — só sei o nome"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 3,
    category: 'disciplina',
    text: "Como está sua vida de oração hoje, antes de iniciar o jejum?",
    options: [
      "Oro diariamente, tenho horário fixo e sinto uma conexão real com Deus nas orações",
      "Oro com certa frequência, mas de forma irregular e muitas vezes superficial",
      "Oro apenas em momentos de necessidade extrema ou crise emocional",
      "Faz tempo que não tenho uma vida de oração consistente ou significativa"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 4,
    category: 'expectativa',
    text: "Durante o jejum, a leitura bíblica diária é essencial. Como está seu hábito atual com a Palavra?",
    options: [
      "Leio a Bíblia todos os dias ou quase todos; tenho um plano de leitura ativo",
      "Leio esporadicamente — alguns dias sim, outros não — sem um plano estruturado",
      "Leio apenas no culto, missa ou quando alguém me indica um versículo específico",
      "Raramente ou nunca abro a Bíblia de forma autônoma"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 5,
    category: 'disciplina',
    text: "Você já fez algum tipo de jejum espiritual anteriormente?",
    options: [
      "Sim, já fiz jejuns de vários dias e tenho experiência com os desafios físicos e espirituais",
      "Já tentei jejuar por 1 ou 2 dias, mas nunca completei um período mais longo",
      "Fiz uma vez há muito tempo e foi difícil — desisti antes de completar",
      "Nunca fiz nenhum tipo de jejum espiritual antes"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 6,
    category: 'comunhao',
    text: "Você terá apoio de outras pessoas durante os 21 dias do jejum?",
    options: [
      "Sim — farei junto com minha família, grupo de oração ou comunidade organizada",
      "Tenho um ou dois amigos cristãos que me apoiam, mas cada um fará no seu ritmo",
      "Farei sozinho(a), mas pretendo comunicar à família para que respeitem minha decisão",
      "Farei completamente sozinho(a) e sem compartilhar com ninguém ao meu redor"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 7,
    category: 'disciplina',
    text: "Como você lida com os primeiros dias de adaptação (dor de cabeça, fraqueza, compulsão alimentar) que são comuns no início do jejum?",
    options: [
      "Entendo que é uma fase de desintoxicação e uso oração e hidratação para atravessar com fé",
      "Fico abalado(a), mas tento persistir mesmo desconfortável",
      "Costumo desistir quando o desconforto físico aparece — acho que é sinal para parar",
      "Nunca passei por isso e tenho muito medo de não aguentar os sintomas físicos"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 8,
    category: 'motivacao',
    text: "Você tem um propósito ou petição específica para apresentar a Deus neste jejum de 21 dias?",
    options: [
      "Sim — tenho um pedido claro e específico, e estou crendo por uma resposta sobrenatural",
      "Tenho uma área da vida que quero ver transformada, mas ainda estou definindo o foco",
      "Quero crescer espiritualmente de forma geral, sem uma petição específica definida",
      "Ainda não pensei nisso — quero fazer o jejum e ver o que acontece"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 9,
    category: 'comunhao',
    text: "Como está sua participação em uma comunidade de fé (igreja, grupo de células, grupo de oração)?",
    options: [
      "Estou ativo(a) — frequento regularmente e tenho relacionamentos profundos na comunidade",
      "Frequento às vezes, mas me sinto mais espectador(a) do que parte da comunidade",
      "Estou afastado(a) há algum tempo por razões pessoais ou decepções",
      "Não faço parte de nenhuma comunidade de fé atualmente"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 10,
    category: 'expectativa',
    text: "O que você genuinamente espera que aconteça nos 21 dias do Jejum de Daniel?",
    options: [
      "Crer por milagres, curas, restaurações e rompimento de padrões que me prendem há anos",
      "Espero uma renovação espiritual e maior clareza sobre minha vida e propósito",
      "Quero sentir algo diferente, mas honestamente estou inseguro(a) se vai funcionar para mim",
      "Sou cético(a) — acho que é mais um exercício de autodisciplina do que algo espiritual"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  },
  {
    id: 11,
    category: 'expectativa',
    text: "O Jejum de Daniel exige 21 dias ininterruptos de comprometimento. Como você se sente em relação a essa jornada agora?",
    options: [
      "Determinado(a) e firme — já tomei a decisão e estou pronto(a) para começar",
      "Animado(a), mas ainda tenho algumas inseguranças práticas para resolver antes",
      "Com vontade, mas com muito medo de não aguentar e desistir no meio do caminho",
      "Ainda muito indeciso(a) — não sei se este é o momento certo ou se sou capaz"
    ],
    optionWeights: [10, 7, 4, 1],
    type: 'multiple_choice'
  }
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'step_q1',
    type: 'question',
    questionId: 1
  },
  {
    id: 'step_info1',
    type: 'information',
    title: "Os Quatro Pilares do Jejum de Daniel",
    subtitle: "A estrutura que vamos avaliar juntos agora.",
    content: "O Jejum de Daniel não é apenas uma dieta espiritual — é uma guerra santa de 21 dias travada em quatro frentes simultâneas: sua Motivação e Propósito, sua Disciplina e Rotina, sua Fé e Expectativa, e sua Rede de Comunhão. Vamos mapear cada uma delas.",
    illustrationType: 'shield',
    accentText: "PILAR 1: INTENÇÃO E MOTIVAÇÃO",
    buttonText: "Entendido, vamos continuar!"
  },
  {
    id: 'step_q2',
    type: 'question',
    questionId: 2
  },
  {
    id: 'step_feed1',
    type: 'feedback',
    title: "Conhecimento é a Armadura do Guerreiro",
    subtitle: "Por que entender o jejum muda tudo?",
    content: "Daniel não entrou em jejum por impulso. Ele tinha um propósito claro, uma petição específica e conhecia as regras da sua consagração. Um jejum desinformado gera abandono — um jejum estruturado gera transformação real. Aqui você vai receber as duas coisas: clareza e estrutura.",
    illustrationType: 'book',
    accentText: "Consagração Consciente",
    buttonText: "Continuar Diagnóstico"
  },
  {
    id: 'step_q3',
    type: 'question',
    questionId: 3
  },
  {
    id: 'step_mile1',
    type: 'milestone',
    title: "25% Concluído — Você já está na frente!",
    subtitle: "Sua intenção de fazer este diagnóstico revela maturidade espiritual.",
    content: "A maioria das pessoas que pensa em jejuar nunca para para se perguntar: 'Estou realmente pronto?' O simples ato de responder essas perguntas com honestidade já é um ato de humildade diante de Deus. Continue — o mapeamento está revelando padrões importantes.",
    illustrationType: 'heart',
    accentText: "A honestidade prepara o terreno da fé",
    buttonText: "Avançar para Disciplina e Rotina"
  },
  {
    id: 'step_q4',
    type: 'question',
    questionId: 4
  },
  {
    id: 'step_inter1',
    type: 'interstitial',
    title: "Pausa Sagrada — A Palavra que Sustentou Daniel",
    subtitle: "Daniel 10:12",
    content: `"Não temas, Daniel, pois desde o primeiro dia em que puseste o teu coração a entender e a humilhar-te diante do teu Deus, as tuas palavras foram ouvidas; e eu vim por causa das tuas palavras."\n\nDeus ouvia Daniel desde o PRIMEIRO DIA. Seu jejum não é invisível.`,
    illustrationType: 'quote',
    accentText: "Desde o Primeiro Dia",
    buttonText: "Isso me fortalece — continuar!",
    quoteAuthor: "Daniel 10:12"
  },
  {
    id: 'step_q5',
    type: 'question',
    questionId: 5
  },
  {
    id: 'step_feed2',
    type: 'feedback',
    title: "Cada Jejum Anterior Foi um Treinamento",
    subtitle: "Seus erros passados são sua maior escola.",
    content: "Tentou e não conseguiu completar antes? Isso é mais comum do que parece. A diferença entre quem desiste e quem vence nos 21 dias não é força de vontade — é estrutura, comunidade e um plano diário claro. É exatamente isso que separa uma tentativa solitária de uma jornada guiada.",
    illustrationType: 'cross',
    accentText: "Treino vs. Transformação",
    buttonText: "Continuar Mapeamento"
  },
  {
    id: 'step_q6',
    type: 'question',
    questionId: 6
  },
  {
    id: 'step_eng1',
    type: 'engagement',
    title: "Daniel Não Jejuou Sozinho",
    subtitle: "A comunidade é o combustível do jejum.",
    content: "O Livro de Daniel revela que Hananias, Misael e Azarias — os três amigos — também estavam no mesmo comprometimento. Eles criaram um pacto de fé coletivo. A ciência confirma: pessoas que jejuam em grupo têm taxa de conclusão 3x maior do que quem tenta sozinho. Quem está no seu círculo de fé neste jejum?",
    illustrationType: 'stars',
    accentText: "O Pacto dos Quatro",
    buttonText: "Próxima Etapa do Diagnóstico"
  },
  {
    id: 'step_mile2',
    type: 'milestone',
    title: "Metade do Diagnóstico Concluída! 🔥",
    subtitle: "Estamos mapeando seus pontos de força e os pontos que precisam de reforço.",
    content: "Incrível! Suas respostas estão construindo um perfil espiritual preciso. O próximo bloco avalia sua Fé Ativa e a Expectativa que você carrega para estes 21 dias — porque a fé que você ENTRA no jejum determina o que você ENCONTRA ao final.",
    illustrationType: 'stars',
    accentText: "Fé + Estrutura = Resultado Sobrenatural",
    buttonText: "Avançar para Fé e Expectativa"
  },
  {
    id: 'step_q7',
    type: 'question',
    questionId: 7
  },
  {
    id: 'step_q8',
    type: 'question',
    questionId: 8
  },
  {
    id: 'step_q9',
    type: 'question',
    questionId: 9
  },
  {
    id: 'step_feed3',
    type: 'feedback',
    title: "A Chama que Não Apaga é a Compartilhada",
    subtitle: "Por que a comunidade salva o jejum nos dias difíceis?",
    content: "O dia 7 e o dia 14 são os dois momentos mais críticos de abandono no Jejum de Daniel. Não por fraqueza — mas por isolamento. Quando você tem alguém para ligar, um grupo de oração para se reportar, ou um devocional compartilhado para seguir, você transforma uma batalha solitária em uma vitória coletiva.",
    illustrationType: 'heart',
    accentText: "Juntos até o Dia 21",
    buttonText: "Continuar para Fé Final"
  },
  {
    id: 'step_q10',
    type: 'question',
    questionId: 10
  },
  {
    id: 'step_q11',
    type: 'question',
    questionId: 11
  },
  {
    id: 'step_prev1',
    type: 'preview',
    title: "Diagnóstico Completo — Calculando seu Nível Espiritual!",
    subtitle: "O algoritmo de consagração está analisando suas 11 respostas.",
    content: "Com base nas suas respostas, avaliamos seus quatro pilares: Motivação, Disciplina, Comunhão e Expectativa de Fé. Estamos preparando seu Diagnóstico Personalizado para os 21 Dias do Jejum de Daniel.",
    illustrationType: 'swords',
    accentText: "SEU NÍVEL DE PREPARO ESPIRITUAL",
    buttonText: "Ver Meu Diagnóstico Completo"
  }
];

export const RESULTS: QuizResult[] = [
  {
    scoreMin: 85,
    scoreMax: 110,
    title: "Guerreiro Ungido para os 21 Dias",
    badge: "NÍVEL AVANÇADO DE PREPARO (85% a 100%)",
    description: "Parabéns! Seu diagnóstico revela que você possui o perfil espiritual de quem está genuinamente preparado para viver os 21 dias do Jejum de Daniel com profundidade e propósito. Você tem uma vida de oração consistente, conhecimento das regras do jejum, uma petição definida e uma rede de suporte ativa. Você não está apenas pronto para começar — você está pronto para avançar.",
    advice: [
      "Use estes 21 dias para elevar o nível: adicione intercessão por outras pessoas além das suas próprias petições.",
      "Considere liderar um grupo de jejum — sua maturidade pode ser o combustível espiritual de outras pessoas ao seu redor.",
      "Aprofunde o estudo do Livro de Daniel paralelamente ao jejum para extrair revelações estratégicas de cada capítulo."
    ],
    actionPlan: [
      "Antes de começar: Escreva sua petição principal em papel e ore sobre ela toda manhã.",
      "Durante o jejum: Reserve 30 minutos diários para leitura da Palavra além das orações.",
      "No Dia 21: Crie um registro escrito do que Deus revelou ao longo dos dias para guardar como testemunho."
    ]
  },
  {
    scoreMin: 45,
    scoreMax: 84,
    title: "Candidato em Preparo — O Jejum Vai Te Transformar",
    badge: "NÍVEL INTERMEDIÁRIO DE PREPARO (45% a 84%)",
    description: "Atenção e esperança! Seu diagnóstico mostra que há um desejo real e genuíno de consagração — mas também há lacunas importantes que, se não forem preenchidas, podem fazer você desistir antes do Dia 21. A boa notícia: identificamos exatamente onde estão essas lacunas. Com a estrutura certa, você não apenas completa o jejum — você sai transformado(a) por ele.",
    advice: [
      "Defina uma petição específica antes de começar o jejum — o foco espiritual é o combustível que sustenta os dias difíceis.",
      "Encontre ao menos uma pessoa para fazer o jejum junto, mesmo que virtualmente — o isolamento é o maior sabotador dos 21 dias.",
      "Crie uma rotina diária simples: horário de oração, versículo do dia e refeições planejadas dentro das regras do Jejum de Daniel."
    ],
    actionPlan: [
      "Esta semana: Estude as regras alimentares do Jejum de Daniel e monte seu cardápio base para não ser pego(a) de surpresa.",
      "Antes de começar: Comunique sua decisão a alguém de confiança e peça cobertura em oração.",
      "Estrutura diária: Use um guia devocional de 21 dias para não depender apenas de força de vontade."
    ]
  },
  {
    scoreMin: 11,
    scoreMax: 44,
    title: "A Semente Foi Plantada — Hora de Preparar o Solo",
    badge: "NÍVEL INICIAL DE PREPARO (11% a 44%)",
    description: "Alerta com esperança! Seu diagnóstico revela que, apesar do desejo que te trouxe até aqui, ainda há um terreno a ser preparado antes de iniciar os 21 dias. Não é uma questão de fé insuficiente — é questão de estrutura ausente. Daniel chegou a Babilônia já com convicções formadas. Você está no processo de formação — e este é o momento mais poderoso para agir.",
    advice: [
      "Não comece o jejum sem um plano: iniciar sem estrutura é a receita para desistir e se sentir ainda pior espiritualmente.",
      "Comece com um jejum menor (1 ou 3 dias) para experimentar o ambiente espiritual antes dos 21 dias completos.",
      "Busque urgentemente uma comunidade de fé ou grupo de oração — o Jejum de Daniel é uma jornada coletiva, não uma aventura solitária."
    ],
    actionPlan: [
      "Primeiro passo (hoje): Leia o Livro de Daniel — os 12 capítulos revelam o espírito e o propósito do jejum que leva o seu nome.",
      "Esta semana: Identifique uma petição específica que você quer apresentar a Deus neste período de consagração.",
      "Antes de começar: Conecte-se a um programa estruturado com devocional diário, cardápio e comunidade de suporte."
    ]
  }
];

export const SPECIAL_OFFER = {
  title: "Programa Completo 'Jejum de Daniel: 21 Dias de Transformação'",
  subtitle: "O guia definitivo para completar os 21 dias com propósito, disciplina e fé ativa.",
  originalPrice: "R$ 97,00",
  promoPrice: "R$ 19,90",
  features: [
    "Guia Devocional Diário com reflexão bíblica para cada um dos 21 dias",
    "Cardápio completo e lista de compras do Jejum de Daniel (do café da manhã ao jantar)",
    "Plano de Oração Personalizado baseado no Livro de Daniel",
    "Grupo de Suporte e Comunidade dos 21 Dias com acompanhamento ao vivo",
    "Áudios de Decretos e Orações para cada etapa crítica do jejum"
  ],
  bonus: "🎁 Bônus Exclusivo: Diário Espiritual dos 21 Dias — Um caderno digital para registrar revelações, respostas e testemunhos ao longo da jornada!",
  urgencyBadge: "⏳ Oferta válida apenas para quem completou o diagnóstico hoje",
  spotsText: "Apenas 14 vagas restantes nesta turma"
};

export const REFLECTION_QUOTE = {
  text: '"Naqueles dias eu, Daniel, fiquei em luto por três semanas. Não comi comida saborosa, nem carne nem vinho entrou na minha boca, e eu não me ungi até que as três semanas se passaram."',
  source: "Daniel 10:2-3",
  context: "O jejum de Daniel não foi um ritual vazio — foi uma postura deliberada de humildade que abriu os céus."
};

export const TESTIMONIALS = [
  {
    name: "Ana Paula R.",
    avatarSeed: "anapaula",
    role: "Participante da Turma de Março",
    text: "Fiz o jejum sozinha 3 vezes e desisti. Com o programa, completei todos os 21 dias."
  },
  {
    name: "Pr. Marcos S.",
    avatarSeed: "marcos",
    role: "Líder de Ministério",
    text: "Indico para toda a minha congregação. É a estrutura que o povo de Deus precisava."
  },
  {
    name: "Renata C.",
    avatarSeed: "renata",
    role: "Participante da Turma de Janeiro",
    text: "No Dia 14 quase desisti. O grupo de suporte me sustentou. Meu milagre veio no Dia 19."
  },
  {
    name: "Josué L.",
    avatarSeed: "josue",
    role: "Participante da Turma de Abril",
    text: "Entrei pedindo renovação e saí com uma revelação de chamado que mudou minha vida."
  },
  {
    name: "Fernanda M.",
    avatarSeed: "fernanda",
    role: "Mãe e Dona de Casa",
    text: "O cardápio resolveu minha maior dúvida: 'o que vou comer?' Simples e dentro das regras."
  },
  {
    name: "Cristiane B.",
    avatarSeed: "cristiane",
    role: "Líder de Célula",
    text: "Os decretos de oração me deram autoridade nos momentos de fraqueza física."
  }
];
