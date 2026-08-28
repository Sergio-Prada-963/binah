import { mergeCopy } from './shared.js';

const PAGE_COPY = {
  es: {
    meta: {
      title: 'Quiénes somos — Binah',
      description: 'Un equipo pequeño que entiende la operación antes de programar. Por qué se llama Binah y cómo trabajamos.',
    },
    waGreeting: 'Hola Binah, quiero conversar sobre mi operación.',
    hero: {
      kicker: 'Quiénes somos',
      title: 'Un equipo pequeño que entrega software que funciona.',
      sub: 'Binah nació de una frustración simple: demasiadas empresas pagan por software que nadie usa, o esperan meses por algo que nunca llega. Nosotros trabajamos al revés — entendemos la operación primero, entregamos por partes y dejamos todo a nombre del cliente.',
    },
    why: {
      title: 'Por qué Binah',
      p1: 'Binah significa entendimiento: la capacidad de distinguir entre lo que parece el problema y lo que realmente lo es. Ese es el trabajo antes de escribir una línea de código.',
      p2: 'Por eso empezamos siempre con una consulta gratis. A veces la conclusión es construir un sistema; otras veces, automatizar dos pasos y no construir nada. Cobramos por resolver, no por programar.',
      diagram1: 'problema',
      diagram2: 'resultado',
      diagram3: 'operación',
      diagram4: 'datos',
    },
    valuesTitle: 'Cómo pensamos el trabajo',
    values: [
      { title: 'Primero el problema', body: 'Entender la operación antes de proponer tecnología. La mitad de los proyectos se simplifican en esta etapa.' },
      { title: 'Hablar claro', body: 'Explicamos decisiones técnicas en palabras normales, con sus ventajas y sus costos sobre la mesa.' },
      { title: 'Nada de cajas negras', body: 'Código, accesos y documentación quedan a tu nombre. Nunca dependes de nosotros por obligación.' },
      { title: 'Entregar rápido', body: 'Avances cada semana. Preferimos algo funcionando pronto que un plan perfecto en seis meses.' },
    ],
    how: {
      title: 'Cómo es trabajar con nosotros',
      sub: 'Equipo pequeño, comunicación directa, sin capas intermedias entre quien decide y quien construye.',
    },
    howItems: [
      'Hablas directamente con quien construye, no con un intermediario.',
      'Canal de WhatsApp abierto durante todo el proyecto.',
      'Una demo por semana, siempre algo que puedas abrir y probar.',
      'Si algo se va a retrasar, lo sabes antes de la fecha, no después.',
    ],
    stack: {
      title: 'Con lo que construimos',
      sub: 'Herramientas maduras y aburridas donde importa la estabilidad; nuevas donde dan ventaja real.',
    },
    stackItems: ['TypeScript', 'Node.js', 'Python', 'React', 'Next.js', 'PostgreSQL', 'Supabase', 'n8n', 'Docker', 'AWS', 'Claude / OpenAI', 'MCP'],
    cta: {
      title: 'Hablemos de tu operación.',
      button: 'Escríbenos por WhatsApp',
    },
  },
  en: {
    meta: {
      title: 'About — Binah',
      description: "A small team that understands the operation before writing code. Why it's called Binah and how we work.",
    },
    waGreeting: "Hi Binah, I'd like to talk about my operation.",
    hero: {
      kicker: 'About us',
      title: 'A small team that ships software people actually use.',
      sub: "Binah started from a simple frustration: too many companies pay for software nobody uses, or wait months for something that never arrives. We work the other way around — understand the operation first, ship in increments, and leave everything in the client's name.",
    },
    why: {
      title: 'Why Binah',
      p1: "Binah means understanding: the ability to tell what looks like the problem from what the problem actually is. That's the work that happens before a line of code.",
      p2: "That's why we always start with a free consult. Sometimes the conclusion is to build a system; sometimes it's to automate two steps and build nothing. We charge for solving, not for typing.",
      diagram1: 'problem',
      diagram2: 'outcome',
      diagram3: 'operation',
      diagram4: 'data',
    },
    valuesTitle: 'How we think about the work',
    values: [
      { title: 'Problem first', body: 'Understand the operation before proposing technology. Half of all projects get simpler at this stage.' },
      { title: 'Plain language', body: 'We explain technical decisions in normal words, trade-offs on the table.' },
      { title: 'No black boxes', body: 'Code, credentials and docs are in your name. You never depend on us out of obligation.' },
      { title: 'Ship fast', body: "Weekly progress. We'd rather have something working soon than a perfect plan in six months." },
    ],
    how: {
      title: 'What working with us is like',
      sub: 'Small team, direct communication, no layers between the person deciding and the person building.',
    },
    howItems: [
      'You talk directly to the people building, not to an account manager.',
      'An open WhatsApp channel for the whole project.',
      'One demo a week — always something you can open and test.',
      'If something will slip, you hear it before the date, not after.',
    ],
    stack: {
      title: 'What we build with',
      sub: 'Mature, boring tools where stability matters; new ones where they give a real edge.',
    },
    stackItems: ['TypeScript', 'Node.js', 'Python', 'React', 'Next.js', 'PostgreSQL', 'Supabase', 'n8n', 'Docker', 'AWS', 'Claude / OpenAI', 'MCP'],
    cta: {
      title: "Let's talk about your operation.",
      button: 'Message us on WhatsApp',
    },
  },
};

export const COPY = mergeCopy(PAGE_COPY);
