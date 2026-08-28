import { mergeCopy } from './shared.js';

const PAGE_COPY = {
  es: {
    meta: {
      title: 'Cómo trabajamos — Binah',
      description: 'Cuatro etapas claras: consulta gratis, propuesta y alcance, construcción por entregas, entrega y soporte.',
    },
    waGreeting: 'Hola Binah, quiero agendar la consulta gratis.',
    hero: {
      kicker: 'Cómo trabajamos',
      title: 'Claro desde la primera llamada.',
      sub: 'Sin cotizaciones eternas ni sorpresas a mitad del proyecto. Estas son las cuatro etapas y qué pasa en cada una.',
    },
    steps: [
      {
        n: '01',
        title: 'Consulta gratis',
        time: '30 minutos',
        body: 'Nos cuentas el problema en tus palabras. Preguntamos, entendemos la operación y te decimos si tiene solución.',
        items: ['Diagnóstico honesto', 'Opciones posibles', 'Rango de esfuerzo y costo'],
      },
      {
        n: '02',
        title: 'Propuesta y alcance',
        time: '2 a 4 días',
        body: 'Escribimos qué se entrega, en qué orden, cuándo y cuánto cuesta. Si algo no vale la pena, te lo decimos.',
        items: ['Alcance por escrito', 'Cronograma con hitos', 'Precio cerrado o por mes'],
      },
      {
        n: '03',
        title: 'Construcción por entregas',
        time: 'Semanas',
        body: 'Avances cada semana que puedes abrir y probar. Ajustamos sobre lo real, no sobre suposiciones.',
        items: ['Demo semanal', 'Canal directo por WhatsApp', 'Cambios priorizados contigo'],
      },
      {
        n: '04',
        title: 'Entrega y soporte',
        time: 'Continuo',
        body: 'Queda documentado, desplegado y monitoreado. Después sigues con soporte mensual o nos llamas cuando haga falta.',
        items: ['Documentación y accesos', 'Capacitación al equipo', 'Soporte opcional'],
      },
    ],
    deliver: {
      title: 'Qué recibes al final',
      sub: 'No solo un sistema funcionando: también todo lo necesario para que otro equipo pueda continuar sin nosotros si algún día quieres.',
    },
    deliverables: [
      'Código fuente y accesos a nombre tuyo, no nuestro.',
      'Documentación de cómo funciona y cómo mantenerlo.',
      'Despliegue funcionando, con respaldos y monitoreo.',
      'Sesión de capacitación grabada para tu equipo.',
      'Lista clara de qué queda pendiente o es mejorable.',
    ],
    rulesTitle: 'Cuatro reglas que no negociamos',
    rules: [
      { title: 'Precio sin letra chica', body: 'Lo que cotizamos es lo que se cobra. Si el alcance cambia, se conversa antes, no en la factura.' },
      { title: 'Nada de cajas negras', body: 'Todo queda documentado y a tu nombre. Puedes cambiar de proveedor cuando quieras.' },
      { title: 'Hablamos claro', body: 'Te explicamos las decisiones técnicas en palabras normales, con sus ventajas y sus costos.' },
      { title: 'Preferimos decir que no', body: 'Si no somos el equipo adecuado o si algo no te conviene, lo decimos antes de cobrarte.' },
    ],
    cta: {
      title: 'Empecemos por la consulta gratis.',
      button: 'Agendar por WhatsApp',
    },
  },
  en: {
    meta: {
      title: 'How we work — Binah',
      description: 'Four clear stages: free consult, proposal and scope, build in increments, handoff and support.',
    },
    waGreeting: "Hi Binah, I'd like to book the free consult.",
    hero: {
      kicker: 'How we work',
      title: 'Clear from the first call.',
      sub: 'No endless quoting, no surprises halfway through. Here are the four stages and what happens in each.',
    },
    steps: [
      {
        n: '01',
        title: 'Free consult',
        time: '30 minutes',
        body: "You describe the problem in your own words. We ask, learn the operation, and say whether it's solvable.",
        items: ['Honest diagnosis', 'Possible options', 'Effort and cost range'],
      },
      {
        n: '02',
        title: 'Proposal and scope',
        time: '2 to 4 days',
        body: "We write down what ships, in what order, by when, and for how much. If something isn't worth building, we say so.",
        items: ['Written scope', 'Timeline with milestones', 'Fixed price or monthly'],
      },
      {
        n: '03',
        title: 'Build in increments',
        time: 'Weeks',
        body: 'Weekly progress you can open and test. We adjust against reality, not assumptions.',
        items: ['Weekly demo', 'Direct WhatsApp channel', 'Changes prioritized with you'],
      },
      {
        n: '04',
        title: 'Handoff and support',
        time: 'Ongoing',
        body: 'Documented, deployed and monitored. Then you keep monthly support or call us when you need us.',
        items: ['Docs and credentials', 'Team training', 'Optional support'],
      },
    ],
    deliver: {
      title: 'What you get at the end',
      sub: "Not just a running system: everything another team would need to continue without us, if you ever want that.",
    },
    deliverables: [
      'Source code and accounts in your name, not ours.',
      'Documentation of how it works and how to maintain it.',
      'A working deployment with backups and monitoring.',
      "A recorded training session for your team.",
      "A clear list of what's pending or could be improved.",
    ],
    rulesTitle: "Four rules we don't negotiate",
    rules: [
      { title: 'No fine print', body: 'What we quote is what we charge. If scope changes, we talk first — not in the invoice.' },
      { title: 'No black boxes', body: 'Everything is documented and in your name. You can change vendors whenever you want.' },
      { title: 'Plain language', body: 'We explain technical decisions in normal words, with the trade-offs stated.' },
      { title: "We'd rather say no", body: "If we're not the right team, or something isn't worth it for you, we say so before charging." },
    ],
    cta: {
      title: "Let's start with the free consult.",
      button: 'Book via WhatsApp',
    },
  },
};

export const COPY = mergeCopy(PAGE_COPY);
