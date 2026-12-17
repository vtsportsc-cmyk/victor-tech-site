// Conte?do do site Victor.Tech ? editado para credibilidade e portf?lio real/demonstrativo.

export const person = {
  brand: "Victor.Tech",
  name: "Victor",
  role: "Especialista em Sites & Ativos Digitais de Vendas",
  thesis:
    "Landing pages de alta convers?o e sites premium em c?digo nativo ? pensados para apresentar seu neg?cio com clareza e gerar contatos qualificados.",
  location: "Serop?dica, Jardim Maracan? ? RJ",
  whatsapp: "5521987215550",
  whatsappLabel: "(21) 98721-5550",
  instagram: "victor.tech1",
  instagramUrl: "https://instagram.com/victor.tech1",
  mapsUrl: "https://maps.google.com/?q=Serop?dica,+Jardim+Maracan?+-+RJ",
  mapsEmbed: "https://www.google.com/maps?q=Serop%C3%A9dica,+Jardim+Maracan%C3%A3,+RJ&output=embed",
  dirUrl: "https://www.google.com/maps/dir/?api=1&destination=Serop%C3%A9dica,+Jardim+Maracan%C3%A3,+RJ",
  year: 2026,
};

export const whatsappHref = `https://wa.me/${person.whatsapp}?text=${encodeURIComponent(
  "Ol? Victor! Vim pelo site e quero um diagn?stico do meu projeto digital."
)}`;

export const hero = {
  eyebrow: "Desenvolvimento web de elite",
  titleLead: "P?ginas de alta convers?o que",
  titleAccent: "transformam visitantes em clientes.",
  lead: "Posicionamento profissional, copy estrat?gica e c?digo nativo para com?rcios locais e profissionais liberais. Sem promessa vazia: processo claro, prazo combinado e suporte direto.",
  ctaPrimary: "Quero um diagn?stico",
  ctaSecondary: "Ver projetos",
};

export const promptExamples = [
  "Crie uma landing page para minha cl?nica de est?tica...",
  "Quero um site premium para meu escrit?rio de advocacia...",
  "Monte uma automa??o de WhatsApp que qualifica meus leads...",
  "Crie uma p?gina de lan?amento para o meu aplicativo...",
];

// Provas reais (sem n?meros inventados)
export const stats = [
  { text: "At? 7 dias", label: "Prazo combinado para colocar no ar" },
  { text: "C?digo nativo", label: "Sem WordPress ou Elementor" },
  { text: "Suporte direto", label: "Atendimento comigo no WhatsApp" },
  { text: "Sob medida", label: "Estrat?gia para o seu neg?cio" },
];

export const diferenciais = {
  eyebrow: "Diferenciais estrat?gicos",
  title: "Por que um site bem feito vende melhor?",
  lead: "N?o ? s? layout. ? estrat?gia, texto, performance e um caminho claro para o visitante pedir contato.",
  items: [
    {
      k: "01",
      title: "Copywriting direcionado",
      body: "Textos pensados para explicar seu valor, tirar d?vidas e levar o visitante ? a??o com clareza.",
    },
    {
      k: "02",
      title: "Estrat?gia aplicada",
      body: "Cada bloco guia o usu?rio at? o contato. Menos fric??o, mais clareza e mais chance de convers?o.",
    },
    {
      k: "03",
      title: "Performance real",
      body: "P?ginas leves, pensadas para mobile e tr?fego pago. Velocidade ajuda experi?ncia, an?ncio e SEO.",
    },
    {
      k: "04",
      title: "Presen?a de autoridade",
      body: "Um visual profissional que transmite confian?a desde o primeiro segundo e valoriza seu servi?o.",
    },
  ],
};

export const processo = {
  eyebrow: "Processo",
  title: "Do primeiro contato ao site no ar, com processo claro.",
  lead: "Simples, transparente e sem dor de cabe?a. Prazo combinado no diagn?stico.",
  steps: [
    {
      n: "1",
      title: "Diagn?stico",
      body: "Entendo seu neg?cio, p?blico e objetivo. A partir disso, defino a estrutura e o caminho do projeto.",
    },
    {
      n: "2",
      title: "Desenvolvimento",
      body: "C?digo nativo, copy estrat?gica e design premium. Cada se??o pensada para guiar o visitante ao contato.",
    },
    {
      n: "3",
      title: "Lan?amento e suporte",
      body: "Publica??o, ajustes finais e orienta??o. Voc? sabe o que foi entregue e tem suporte direto comigo.",
    },
  ],
};

export const automacao = {
  eyebrow: "Intelig?ncia artificial",
  title: "Automatize tarefas repetitivas com IA sob medida.",
  lead: "Quando faz sentido para o seu neg?cio, criamos automa??es para atendimento, qualifica??o e rotina. Sem promessas m?gicas: primeiro entendemos o processo, depois automatizamos.",
  pillars: [
    {
      tag: "WhatsApp",
      title: "Automa??o WhatsApp",
      body: "Fluxos para responder d?vidas, coletar informa??es e organizar atendimentos. Voc? define as regras; a automa??o executa.",
      chips: ["Chatbot", "Fluxos", "Integra??es"],
    },
    {
      tag: "Telegram",
      title: "Automa??o Telegram",
      body: "Bots para atendimento, notifica??es e rotinas internas, integrados ao que voc? j? usa.",
      chips: ["Bot", "Notifica??es", "Rotinas"],
    },
    {
      tag: "IA Custom",
      title: "IA sob medida",
      body: "Solu??es espec?ficas para o seu contexto: organiza??o de dados, gera??o de conte?do e assistentes internos.",
      chips: ["Assistentes", "Dados", "Processos"],
    },
  ],
  compare: {
    title: "Onde a automa??o costuma ajudar",
    lead: "Exemplo ilustrativo (n?o ? promessa de resultado): compare um atendimento manual com um fluxo bem configurado.",
    without: { n: 160, unit: "horas/m?s", caption: "Exemplo: tempo gasto em tarefas repetitivas como responder mensagens, qualificar contatos e agendar manualmente." },
    with: { n: 40, unit: "horas/m?s", caption: "Exemplo: com fluxos e regras definidos, sobra mais tempo para acompanhar casos e fechar neg?cios." },
    highlights: [
      { text: "24/7", label: "Atendimento poss?vel fora do hor?rio" },
      { text: "Padr?o", label: "Respostas consistentes" },
      { text: "Controle", label: "Voc? define regras e limites" },
    ],
    cta: "Quero entender se faz sentido",
  },
};

export const revenueSim = {
  eyebrow: "Simulador ilustrativo",
  title: "Simule o potencial de uma p?gina melhor estruturada.",
  lead: "Simula??o hipot?tica para ajudar no racioc?nio. N?o ? promessa de faturamento: resultado real depende de oferta, tr?fego, atendimento e mercado.",
  segments: [
    { label: "Cl?nica de Est?tica / Harmoniza??o", lift: 0.03 },
    { label: "Consult?rio Odontol?gico", lift: 0.03 },
    { label: "Barbearia Premium / Sal?o", lift: 0.03 },
    { label: "Escrit?rio de Advocacia", lift: 0.03 },
    { label: "Cl?nica M?dica / Especialista", lift: 0.03 },
    { label: "Servi?os / Consultoria Geral", lift: 0.03 },
  ],
  defaultVisitors: 500,
  defaultTicket: 350,
  note: "Simula??o ilustrativa com +3% de convers?o hipot?tica. N?o representa garantia de resultado.",
  cta: "Quero um diagn?stico no WhatsApp",
};

export const whatsappSim = {
  header: "Exemplo de fluxo autom?tico",
  messages: [
    { from: "lead", text: "Oi, voc?s fazem avalia??o de harmoniza??o facial?" },
    { from: "bot", text: "Ol?! Fazemos sim. Posso coletar algumas informa??es para agilizar seu atendimento?" },
    { from: "lead", text: "Pode! Prefiro na parte da tarde." },
    { from: "bot", text: "Perfeito. Vou registrar sua prefer?ncia e encaminhar para confirma??o do hor?rio." },
    { from: "lead", text: "Quinta 15h funciona." },
    { from: "bot", text: "Anotado. O respons?vel confirma os detalhes com voc? em seguida." },
  ],
};

const demoWhatsApp = (name: string) =>
  `https://wa.me/5521987215550?text=${encodeURIComponent(`Ol? Victor! Quero uma demonstra??o do ${name}.`)}`;

export const portfolio = {
  eyebrow: "Portf?lio",
  title: "Projetos e sistemas para vender com mais clareza.",
  lead: "Sele??o de sites e sistemas. Quando for projeto demonstrativo/preview, isso fica indicado no card. Sem promessas de resultado e sem alegar autoria de c?digo open-source de terceiros.",
  items: [
    {
      slug: "lex-vanguarda",
      name: "Lex",
      logo: "/img/logos/lex.svg",
      kind: "Sistema Vanguarda ? Advocacia",
      tags: ["Prazos", "Processos", "Clientes"],
      blurb: "Gest?o para escrit?rios de advocacia organizarem rotina jur?dica em um s? lugar.",
      metric: "Sistema",
      accent: "orange",
      caption: "Sistema para gest?o jur?dica",
      audience: "Advogados e escrit?rios",
      problem: "Organiza prazos, processos e atendimento para reduzir retrabalho e risco de perda de prazo.",
      demonstrative: true,
    },
    {
      slug: "pulso-vanguarda",
      name: "Pulso",
      logo: "/img/logos/pulso.svg",
      kind: "Sistema Vanguarda ? Cl?nicas",
      tags: ["Agenda", "Atendimento", "Organiza??o"],
      blurb: "Painel para cl?nicas organizarem agenda, pacientes e rotina de atendimento.",
      metric: "Sistema",
      accent: "cyan",
      caption: "Sistema para cl?nicas",
      audience: "Cl?nicas e consult?rios",
      problem: "Centraliza agendamentos e informa??es do atendimento para a equipe ganhar controle da rotina.",
      demonstrative: true,
    },
    {
      slug: "arauto-vanguarda",
      name: "Arauto",
      logo: "/img/logos/arauto.svg",
      kind: "Sistema Vanguarda ? WhatsApp",
      tags: ["WhatsApp", "Fluxos", "Atendimento"],
      blurb: "Automa??o para organizar conversas e fluxos de atendimento no WhatsApp.",
      metric: "Sistema",
      accent: "orange",
      caption: "Automa??o para WhatsApp",
      audience: "Neg?cios que atendem pelo WhatsApp",
      problem: "Padroniza o primeiro atendimento e reduz respostas repetidas no dia a dia.",
      demonstrative: true,
    },
    {
      slug: "shapeiro-academia",
      name: "Shapeiro",
      logo: "/img/logos/shapeiro.svg",
      kind: "Sistema ? Academia (nome Vanguarda a definir)",
      tags: ["Treinos", "Alunos", "Gest?o"],
      blurb: "Sistema para academias organizarem alunos, treinos e rotina operacional.",
      metric: "Sistema",
      accent: "cyan",
      caption: "Sistema para academias",
      audience: "Academias e personal trainers",
      problem: "Ajuda a organizar cadastro de alunos, treinos e acompanhamento em um ?nico painel.",
      demonstrative: true,
    },
    {
      slug: "site-leandro",
      name: "Dr. Leandro",
      kind: "Site ? Advocacia",
      tags: ["Institucional", "WhatsApp", "SEO local"],
      blurb: "Site institucional para advogado transmitir confian?a e facilitar contato.",
      metric: "Preview",
      accent: "orange",
      caption: "Site institucional para advocacia",
      audience: "Advogados e escrit?rios",
      problem: "Apresenta o profissional com clareza e cria um caminho simples para o contato no WhatsApp.",
      demonstrative: true,
    },
    {
      slug: "dr-thiago",
      name: "Dr. Thiago",
      kind: "Site ? Sa?de",
      tags: ["Autoridade", "Servi?os", "Contato"],
      blurb: "Site profissional para apresentar servi?os e facilitar agendamentos/contato.",
      metric: "Site",
      accent: "cyan",
      caption: "Site profissional para sa?de",
      audience: "Profissionais de sa?de",
      problem: "Organiza informa??es do atendimento e transmite credibilidade para quem pesquisa antes de ligar.",
      demonstrative: false,
    },
    {
      slug: "nova-forma-sorriso",
      name: "Nova Forma & Sorriso",
      kind: "Site ? Odontologia",
      tags: ["Odonto", "Servi?os", "WhatsApp"],
      blurb: "Site para cl?nica odontol?gica apresentar tratamentos e captar contatos.",
      metric: "Site",
      accent: "orange",
      caption: "Site para odontologia",
      audience: "Cl?nicas odontol?gicas",
      problem: "Mostra tratamentos e facilita o primeiro contato de quem busca dentista na regi?o.",
      demonstrative: false,
    },
    {
      slug: "seropiscinas",
      name: "Seropiscinas",
      kind: "Site ? Servi?os locais",
      tags: ["Local", "Servi?os", "Or?amento"],
      blurb: "Site para empresa de piscinas apresentar servi?os e receber pedidos de or?amento.",
      metric: "Site",
      accent: "cyan",
      caption: "Site para neg?cio local",
      audience: "Neg?cios locais de servi?os",
      problem: "Explica servi?os e direciona o cliente para pedir or?amento sem enrola??o.",
      demonstrative: false,
    },
    {
      slug: "fortuna-site",
      name: "Fortuna Buffet",
      kind: "Site ? Restaurante/Buffet",
      tags: ["Card?pio", "Local", "Contato"],
      blurb: "Site para buffet/rod?zio apresentar proposta, localiza??o e contato.",
      metric: "Site",
      accent: "orange",
      caption: "Site para restaurante/buffet",
      audience: "Restaurantes e buffets",
      problem: "Re?ne informa??es essenciais para o cliente decidir visitar ou fazer contato.",
      demonstrative: false,
    },
    {
      slug: "adaptamente",
      name: "Adaptamente",
      kind: "Site ? Profissional",
      tags: ["Institucional", "Clareza", "Contato"],
      blurb: "Site institucional para apresentar servi?o profissional com clareza.",
      metric: "Site",
      accent: "cyan",
      caption: "Site institucional",
      audience: "Profissionais e servi?os",
      problem: "Transforma a apresenta??o do servi?o em uma p?gina clara, confi?vel e f?cil de contatar.",
      demonstrative: false,
    },
    {
      slug: "legado-biblico",
      name: "Legado B?blico",
      kind: "Site ? Conte?do",
      tags: ["Conte?do", "Leitura", "Comunidade"],
      blurb: "Projeto de site para organizar e apresentar conte?do de forma acess?vel.",
      metric: "Site",
      accent: "orange",
      caption: "Site de conte?do",
      audience: "Projetos de conte?do/comunidade",
      problem: "Organiza conte?do em uma experi?ncia de leitura simples para desktop e celular.",
      demonstrative: false,
    },
    {
      slug: "fitflow-ia",
      name: "FitFlow IA",
      kind: "Produto ? Fitness",
      tags: ["Treino", "IA", "App"],
      blurb: "Conceito de produto para organizar treinos e evolu??o com apoio de IA.",
      metric: "Demo",
      accent: "cyan",
      caption: "Produto demonstrativo fitness",
      audience: "Profissionais de educa??o f?sica e academias",
      problem: "Facilita a organiza??o de treinos e acompanhamento com apoio de automa??o.",
      demonstrative: true,
    },
    {
      slug: "vtcortes",
      name: "VTcortes",
      kind: "Produto ? V?deo com IA",
      tags: ["V?deo", "Cortes", "IA"],
      blurb: "Ferramenta para transformar v?deos longos em cortes curtos para redes sociais.",
      metric: "Demo",
      accent: "orange",
      caption: "Produto demonstrativo de v?deo",
      audience: "Criadores e neg?cios que publicam v?deo",
      problem: "Reduz o trabalho manual de cortar v?deos longos em formatos curtos.",
      demonstrative: true,
    },
    {
      slug: "loja-informatica",
      name: "Loja Inform?tica",
      kind: "Sistema ? Varejo",
      tags: ["Cat?logo", "Pedidos", "Gest?o"],
      blurb: "Base de sistema para gest?o de loja de inform?tica e atendimento.",
      metric: "Demo",
      accent: "cyan",
      caption: "Sistema demonstrativo para varejo",
      audience: "Lojas de inform?tica e assist?ncia t?cnica",
      problem: "Ajuda a organizar cat?logo, pedidos e rotina de atendimento.",
      demonstrative: true,
    },
    {
      slug: "expenseguard",
      name: "ExpenseGuard",
      kind: "Produto ? Finan?as",
      tags: ["Despesas", "Controle", "Dashboard"],
      blurb: "Aplica??o para controle de despesas e vis?o financeira do dia a dia.",
      metric: "Demo",
      accent: "orange",
      caption: "Produto demonstrativo financeiro",
      audience: "Profissionais e pequenos neg?cios",
      problem: "D? visibilidade simples sobre despesas para tomar decis?es com mais controle.",
      demonstrative: true,
    },
  ],
  mini: [
    { text: "Site + sistema", label: "Portf?lio completo" },
    { text: "WhatsApp", label: "Demonstra??o r?pida" },
    { text: "Local", label: "Foco em neg?cio real" },
  ],
};

export const projectDetails: Record<
  string,
  { label: string; title: string; blurb: string; audience?: string; demonstrative?: boolean; note?: string; live: string; features: { title: string; body: string }[]; cta: string }
> = {
  "lex-vanguarda": {
    label: "Sistema Vanguarda ? Advocacia",
    title: "Lex",
    blurb: "Sistema para escrit?rios de advocacia organizarem prazos, processos e atendimento em um s? lugar.",
    audience: "Advogados e escrit?rios",
    demonstrative: true,
    note: "Produto Vanguarda. Implanta??o, configura??o, treinamento e suporte por Victor.Tech. Quando baseado em software open-source de terceiros, a licen?a e os avisos do autor original s?o mantidos.",
    live: "",
    features: [
      { title: "Prazos e audi?ncias", body: "Vis?o de vencimentos e compromissos para organizar a rotina do escrit?rio." },
      { title: "Processos e clientes", body: "Cadastro e acompanhamento centralizado para reduzir retrabalho." },
      { title: "Atendimento e financeiro", body: "M?dulos para organizar conversas, contratos e recebimentos conforme a opera??o." },
    ],
    cta: "Quero ver o Lex na pr?tica",
  },
  "pulso-vanguarda": {
    label: "Sistema Vanguarda ? Cl?nicas",
    title: "Pulso",
    blurb: "Sistema para cl?nicas organizarem agenda, pacientes e atendimento com mais controle.",
    audience: "Cl?nicas e consult?rios",
    demonstrative: true,
    note: "Produto Vanguarda. Implanta??o, configura??o, treinamento e suporte por Victor.Tech. Quando baseado em software open-source de terceiros, a licen?a e os avisos do autor original s?o mantidos.",
    live: "",
    features: [
      { title: "Agenda organizada", body: "Visualiza??o de hor?rios e compromissos para reduzir conflitos." },
      { title: "Cadastro de pacientes", body: "Informa??es essenciais centralizadas para o time de atendimento." },
      { title: "Rotina operacional", body: "Painel simples para acompanhar o dia a dia da cl?nica." },
    ],
    cta: "Quero ver o Pulso na pr?tica",
  },
  "arauto-vanguarda": {
    label: "Sistema Vanguarda ? WhatsApp",
    title: "Arauto",
    blurb: "Automa??o para organizar atendimento e fluxos de WhatsApp com regras claras.",
    audience: "Neg?cios que atendem pelo WhatsApp",
    demonstrative: true,
    note: "Produto Vanguarda. Implanta??o, configura??o, treinamento e suporte por Victor.Tech. Quando baseado em software open-source de terceiros, a licen?a e os avisos do autor original s?o mantidos.",
    live: "",
    features: [
      { title: "Fluxos de atendimento", body: "Mensagens e etapas configuradas para responder d?vidas frequentes." },
      { title: "Qualifica??o de contatos", body: "Coleta informa??es b?sicas antes do atendimento humano." },
      { title: "Opera??o sob controle", body: "Voc? define regras, hor?rios e limites da automa??o." },
    ],
    cta: "Quero ver o Arauto na pr?tica",
  },
  "shapeiro-academia": {
    label: "Sistema ? Academia",
    title: "Shapeiro",
    blurb: "Sistema para academias organizarem alunos, treinos e rotina. Nome Vanguarda final ainda ser? definido com o Victor.",
    audience: "Academias e personal trainers",
    demonstrative: true,
    note: "Em rebrand/defini??o de nome Vanguarda. Venda como servi?o de implanta??o, configura??o, treinamento e suporte; n?o ? afirma??o de autoria do c?digo original.",
    live: "",
    features: [
      { title: "Gest?o de alunos", body: "Cadastro e acompanhamento b?sico para organizar a base de alunos." },
      { title: "Treinos e rotina", body: "Estrutura para registrar treinos e facilitar o dia a dia da opera??o." },
      { title: "Painel de controle", body: "Vis?o pr?tica para acompanhar o funcionamento da academia." },
    ],
    cta: "Quero ver o Shapeiro na pr?tica",
  },
  "site-leandro": {
    label: "Site ? Advocacia",
    title: "Dr. Leandro",
    blurb: "Pr?via de site institucional para advocacia, focado em credibilidade e contato pelo WhatsApp.",
    audience: "Advogados e escrit?rios",
    demonstrative: true,
    note: "Projeto demonstrativo/preview. Sem alega??o de cliente contratado ou resultado garantido.",
    live: "https://site-leandro-pink.vercel.app",
    features: [
      { title: "Apresenta??o profissional", body: "Estrutura clara para mostrar ?reas de atua??o e perfil do escrit?rio." },
      { title: "Contato direto", body: "Bot?es e caminhos para levar o visitante ao WhatsApp." },
      { title: "Base para SEO local", body: "P?ginas e conte?do pensados para ser encontrados na regi?o atendida." },
    ],
    cta: "Quero um site assim",
  },
  "dr-thiago": {
    label: "Site ? Sa?de",
    title: "Dr. Thiago",
    blurb: "Site profissional para apresentar servi?os de sa?de com clareza e facilitar contato.",
    audience: "Profissionais de sa?de",
    demonstrative: false,
    live: "",
    features: [
      { title: "Apresenta??o clara", body: "Se??es objetivas para explicar servi?os e perfil profissional." },
      { title: "Confian?a", body: "Layout pensado para transmitir cuidado e profissionalismo." },
      { title: "Contato f?cil", body: "Caminho curto para o visitante pedir informa??es ou agendar." },
    ],
    cta: "Quero um site para minha ?rea",
  },
  "nova-forma-sorriso": {
    label: "Site ? Odontologia",
    title: "Nova Forma & Sorriso",
    blurb: "Site para cl?nica odontol?gica apresentar tratamentos e captar contatos.",
    audience: "Cl?nicas odontol?gicas",
    demonstrative: false,
    live: "",
    features: [
      { title: "Tratamentos em destaque", body: "Apresenta??o dos servi?os de forma simples para o paciente entender." },
      { title: "Credibilidade local", body: "Estrutura que refor?a confian?a para quem busca atendimento na regi?o." },
      { title: "WhatsApp em evid?ncia", body: "Bot?es de contato para facilitar o agendamento." },
    ],
    cta: "Quero um site para minha cl?nica",
  },
  "seropiscinas": {
    label: "Site ? Servi?os locais",
    title: "Seropiscinas",
    blurb: "Site para neg?cio local de piscinas apresentar servi?os e receber or?amentos.",
    audience: "Neg?cios locais de servi?os",
    demonstrative: false,
    live: "",
    features: [
      { title: "Servi?os claros", body: "Lista objetiva do que a empresa faz para o cliente decidir r?pido." },
      { title: "Chamada para or?amento", body: "Contato vis?vel para pedir or?amento sem burocracia." },
      { title: "Presen?a local", body: "P?gina pensada para refor?ar confian?a na regi?o atendida." },
    ],
    cta: "Quero um site para meu neg?cio local",
  },
  "fortuna-site": {
    label: "Site ? Restaurante/Buffet",
    title: "Fortuna Buffet",
    blurb: "Site para buffet/rod?zio apresentar a experi?ncia, localiza??o e contato.",
    audience: "Restaurantes e buffets",
    demonstrative: false,
    live: "",
    features: [
      { title: "Apresenta??o do espa?o", body: "Se??es para mostrar o ambiente e o tipo de experi?ncia." },
      { title: "Informa??es essenciais", body: "Hor?rio, localiza??o e contato f?ceis de encontrar." },
      { title: "A??o r?pida", body: "Bot?o de contato para reservas ou d?vidas." },
    ],
    cta: "Quero um site para meu restaurante",
  },
  "adaptamente": {
    label: "Site ? Profissional",
    title: "Adaptamente",
    blurb: "Site institucional para apresentar servi?o profissional com clareza e confian?a.",
    audience: "Profissionais e servi?os",
    demonstrative: false,
    live: "",
    features: [
      { title: "Mensagem clara", body: "Texto e estrutura focados em explicar o servi?o sem confus?o." },
      { title: "Visual profissional", body: "Identidade visual que apoia a credibilidade do profissional." },
      { title: "Contato objetivo", body: "Caminho simples para o visitante iniciar conversa." },
    ],
    cta: "Quero um site profissional",
  },
  "legado-biblico": {
    label: "Site ? Conte?do",
    title: "Legado B?blico",
    blurb: "Site de conte?do organizado para leitura confort?vel em celular e computador.",
    audience: "Projetos de conte?do e comunidade",
    demonstrative: false,
    live: "",
    features: [
      { title: "Conte?do organizado", body: "Estrutura que facilita encontrar e consumir o material." },
      { title: "Leitura confort?vel", body: "Layout limpo para leitura em diferentes telas." },
      { title: "Base para crescer", body: "Projeto preparado para receber novos conte?dos." },
    ],
    cta: "Quero um site de conte?do",
  },
  "fitflow-ia": {
    label: "Produto ? Fitness",
    title: "FitFlow IA",
    blurb: "Produto demonstrativo para organiza??o de treinos e acompanhamento com apoio de IA.",
    audience: "Profissionais de educa??o f?sica e academias",
    demonstrative: true,
    live: "",
    features: [
      { title: "Organiza??o de treinos", body: "Estrutura para montar e acompanhar rotinas de treino." },
      { title: "Apoio com IA", body: "Recursos para agilizar sugest?es e organiza??o." },
      { title: "Acompanhamento", body: "Vis?o simples da evolu??o e da rotina." },
    ],
    cta: "Quero uma demonstra??o do FitFlow IA",
  },
  "vtcortes": {
    label: "Produto ? V?deo com IA",
    title: "VTcortes",
    blurb: "Ferramenta demonstrativa para transformar v?deos longos em cortes curtos para redes sociais.",
    audience: "Criadores e neg?cios que publicam v?deo",
    demonstrative: true,
    live: "",
    features: [
      { title: "Cortes em formatos curtos", body: "Ajuda a adaptar v?deos longos para Reels, Shorts e TikTok." },
      { title: "Fluxo local", body: "Projeto pensado para rodar com ferramentas acess?veis." },
      { title: "Agilidade de publica??o", body: "Reduz o trabalho manual na prepara??o de clipes." },
    ],
    cta: "Quero uma demonstra??o do VTcortes",
  },
  "loja-informatica": {
    label: "Sistema ? Varejo",
    title: "Loja Inform?tica",
    blurb: "Base demonstrativa de sistema para gest?o de loja de inform?tica e atendimento.",
    audience: "Lojas de inform?tica e assist?ncia t?cnica",
    demonstrative: true,
    live: "",
    features: [
      { title: "Cat?logo e produtos", body: "Organiza??o de itens e informa??es para venda/atendimento." },
      { title: "Pedidos e rotina", body: "Estrutura para acompanhar pedidos e opera??es b?sicas." },
      { title: "Base para personalizar", body: "Pode ser adaptado para a realidade da loja." },
    ],
    cta: "Quero uma demonstra??o deste sistema",
  },
  "expenseguard": {
    label: "Produto ? Finan?as",
    title: "ExpenseGuard",
    blurb: "Aplica??o demonstrativa para controle de despesas e vis?o financeira simples.",
    audience: "Profissionais e pequenos neg?cios",
    demonstrative: true,
    live: "",
    features: [
      { title: "Registro de despesas", body: "Entrada organizada de gastos para acompanhar o m?s." },
      { title: "Vis?o de controle", body: "Resumo claro para entender para onde o dinheiro vai." },
      { title: "Base para evolu??o", body: "Pode receber integra??es e regras conforme a necessidade." },
    ],
    cta: "Quero uma demonstra??o do ExpenseGuard",
  },
};

export const manifesto = {
  lead: "Se o seu neg?cio existe,",
  accent: "ele precisa ser f?cil de encontrar e de confiar.",
};

export const sobre = {
  eyebrow: "Quem ? Victor",
  title: "Especialista em sites e ativos digitais de vendas.",
  mission:
    "Ajudar neg?cios locais e profissionais a terem uma presen?a digital clara, profissional e pronta para gerar contato.",
  body: "Cada projeto ? desenvolvido com c?digo limpo e foco em performance, sem depender de construtores pesados. O trabalho ? feito sob medida: diagn?stico, constru??o, publica??o e suporte.",
  bullets: [
    "C?digo nativo, sem WordPress ou Elementor.",
    "Design pensado para clareza, confian?a e convers?o.",
    "Estrutura preparada para mobile, SEO local e tr?fego pago.",
  ],
  cta: "Conversar com o Victor",
};

export const contact = {
  eyebrow: "Contato",
  title: "Vamos tirar seu projeto do papel.",
  lead: "Fale diretamente com o Victor pelo WhatsApp e receba um diagn?stico do seu projeto.",
};

export const faq = {
  eyebrow: "D?vidas",
  title: "Perguntas frequentes",
  items: [
    {
      q: "Por que c?digo nativo e n?o WordPress ou Elementor?",
      a: "Construtores pesados podem carregar scripts desnecess?rios e dificultar a performance. C?digo nativo entrega p?ginas mais leves e controle total sobre o que entra no site.",
    },
    {
      q: "Em quanto tempo meu site fica pronto?",
      a: "O prazo ? combinado no diagn?stico. Para projetos de landing page, a meta ? colocar no ar em at? 7 dias ap?s o alinhamento do material.",
    },
    {
      q: "O site ? otimizado para an?ncios e tr?fego pago?",
      a: "Sim. A estrutura ? pensada para carregar r?pido, funcionar bem no celular e guiar o visitante at? o contato ? pontos importantes para campanhas.",
    },
    {
      q: "Como funcionam as automa??es de IA?",
      a: "Primeiro entendemos o processo e as regras do seu atendimento. Depois configuramos fluxos e integra??es (WhatsApp/Telegram/sistemas) com limites claros definidos por voc?.",
    },
    {
      q: "Voc? faz sistema tamb?m ou s? site?",
      a: "Tamb?m fa?o implanta??o e personaliza??o de sistemas para opera??o (agenda, atendimento, gest?o). Quando o sistema usa base open-source de terceiros, a licen?a e os avisos do autor original s?o mantidos.",
    },
  ],
};

export const nav = [
  { label: "In?cio", href: "/" },
  { label: "Estrat?gia", href: "/#diferenciais" },
  { label: "IA & Automa??o", href: "/#ia" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Blog", href: "/blog" },
  { label: "Sobre", href: "/sobre" },
];
