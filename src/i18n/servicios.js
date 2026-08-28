import { mergeCopy } from './shared.js';

const PAGE_COPY = {
  es: {
    meta: {
      title: 'Servicios — Binah',
      description: 'Software a la medida, IA y agentes, automatización y datos. Todo lo que construimos, en detalle.',
    },
    waGreeting: 'Hola Binah, quiero una consulta gratis.',
    hero: {
      kicker: 'Servicios',
      title: 'Lo que construimos, en detalle.',
      sub: 'Tres frentes que se combinan según el proyecto: construir el software, poner IA a trabajar dentro de él, y automatizar lo que hoy hace alguien a mano.',
    },
    pillars: [
      {
        title: 'Software a la medida',
        long: 'Construimos producto completo o la pieza que le falta al tuyo: interfaz, API, backend y base de datos. Sin plantillas atadas a un proveedor que después no puedes mover.',
        detail: [
          { name: 'Landing pages', body: 'Páginas rápidas, medibles y listas para recibir campañas.' },
          { name: 'Desarrollo a la medida', body: 'Lo que tu operación necesita y ningún software genérico resuelve.' },
          { name: 'Software completo', body: 'Producto de punta a punta: interfaz, lógica, datos y despliegue.' },
          { name: 'Backend', body: 'Servicios, autenticación, colas y trabajos programados.' },
          { name: 'APIs', body: 'APIs propias documentadas, o consumo de las que ya usas.' },
        ],
      },
      {
        title: 'IA & Agentes',
        long: 'IA conectada a tus sistemas reales, no un chat aislado. El agente consulta tus datos, ejecuta acciones y sabe cuándo pasar la conversación a una persona.',
        detail: [
          { name: 'Bots de IA', body: 'Atención en WhatsApp o web que responde con tu información.' },
          { name: 'Agentes', body: 'Tareas de varios pasos: consultar, decidir, ejecutar y reportar.' },
          { name: 'MCPs', body: 'Servidores MCP para que la IA use tus herramientas con permisos claros.' },
          { name: 'Integraciones con LLMs', body: 'Claude, OpenAI y otros dentro de tu producto, con control de costos.' },
          { name: 'Asistentes internos', body: 'Para tu equipo: buscar, resumir y redactar sobre datos propios.' },
        ],
      },
      {
        title: 'Automatización & Datos',
        long: 'Identificamos el trabajo repetitivo, lo convertimos en flujos y dejamos los datos donde deben estar: en un solo lugar, limpios y consultables.',
        detail: [
          { name: 'Automatizaciones', body: 'Procesos que corren solos, con alertas cuando algo falla.' },
          { name: 'n8n', body: 'Flujos en n8n, autoalojados o en la nube, mantenibles por tu equipo.' },
          { name: 'Integraciones', body: 'Que tus herramientas se hablen entre sí, sin copiar y pegar.' },
          { name: 'Bases de datos', body: 'Diseño, optimización y respaldos que sí se prueban.' },
          { name: 'Migraciones', body: 'Mover datos o sistemas sin perder información ni parar la operación.' },
        ],
      },
    ],
    allServicesSection: {
      title: 'Todos los servicios',
      sub: 'Y si lo que necesitas no está en la lista, pregúntanos: casi siempre la respuesta es sí.',
    },
    allServices: [
      'Consultas gratis',
      'Landing pages',
      'Desarrollo a la medida',
      'APIs',
      'Backend',
      'Software completo',
      'Integraciones',
      'Bots de IA',
      'Agentes',
      'Bases de datos',
      'Migraciones',
      'MCPs',
      'Automatizaciones',
      'n8n',
    ],
    cta: {
      title: 'La primera consulta es gratis y sin compromiso.',
      button: 'Escríbenos por WhatsApp',
    },
  },
  en: {
    meta: {
      title: 'Services — Binah',
      description: 'Custom software, AI and agents, automation and data. Everything we build, in detail.',
    },
    waGreeting: "Hi Binah, I'd like a free consult.",
    hero: {
      kicker: 'Services',
      title: 'What we build, in detail.',
      sub: 'Three fronts that combine per project: build the software, put AI to work inside it, and automate what someone does by hand today.',
    },
    pillars: [
      {
        title: 'Custom software',
        long: "We build the whole product or the piece yours is missing: interface, API, backend and database. No vendor-locked templates you can't move later.",
        detail: [
          { name: 'Landing pages', body: 'Fast, measurable pages ready to take campaign traffic.' },
          { name: 'Custom development', body: "What your operation needs and off-the-shelf software won't solve." },
          { name: 'Full products', body: 'End to end: interface, logic, data and deployment.' },
          { name: 'Backends', body: 'Services, auth, queues and scheduled jobs.' },
          { name: 'APIs', body: 'Documented APIs of your own, or consuming the ones you already use.' },
        ],
      },
      {
        title: 'AI & agents',
        long: 'AI wired into your real systems, not an isolated chat. The agent reads your data, takes action, and knows when to hand off to a human.',
        detail: [
          { name: 'AI bots', body: 'WhatsApp or web support that answers with your own information.' },
          { name: 'Agents', body: 'Multi-step work: look up, decide, execute and report.' },
          { name: 'MCPs', body: 'MCP servers so AI can use your tools with clear permissions.' },
          { name: 'LLM integrations', body: 'Claude, OpenAI and others inside your product, with cost control.' },
          { name: 'Internal assistants', body: 'For your team: search, summarize and draft over your own data.' },
        ],
      },
      {
        title: 'Automation & data',
        long: 'We find the repetitive work, turn it into flows, and put your data where it belongs: one place, clean and queryable.',
        detail: [
          { name: 'Automations', body: 'Processes that run themselves, with alerts when something breaks.' },
          { name: 'n8n', body: 'Flows in n8n, self-hosted or cloud, maintainable by your team.' },
          { name: 'Integrations', body: 'Your tools talking to each other, without copy-paste.' },
          { name: 'Databases', body: 'Design, tuning and backups that are actually tested.' },
          { name: 'Migrations', body: 'Moving data or systems without losing records or stopping work.' },
        ],
      },
    ],
    allServicesSection: {
      title: 'All services',
      sub: "And if what you need isn't listed, ask — the answer is almost always yes.",
    },
    allServices: [
      'Free consults',
      'Landing pages',
      'Custom development',
      'APIs',
      'Backend',
      'Full products',
      'Integrations',
      'AI bots',
      'Agents',
      'Databases',
      'Migrations',
      'MCPs',
      'Automations',
      'n8n',
    ],
    cta: {
      title: 'The first consult is free, no strings attached.',
      button: 'Message us on WhatsApp',
    },
  },
};

export const COPY = mergeCopy(PAGE_COPY);
