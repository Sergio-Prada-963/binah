import { mergeCopy } from './shared.js';

const PAGE_COPY = {
  es: {
    meta: {
      title: 'Precios — Binah',
      description: 'Tres formas de trabajar con Binah, qué depende el precio y tiempos de referencia por tipo de proyecto.',
    },
    waGreeting: 'Hola Binah, quiero una cotización.',
    hero: {
      kicker: 'Precios',
      title: 'Rangos claros, sin sorpresas.',
      sub: 'Cada proyecto se cotiza por alcance, pero así funcionan nuestras tres formas de trabajar y qué incluye cada una.',
      note: 'Los montos son marcadores de posición: dinos tus rangos reales y los ponemos.',
    },
    tiers: [
      {
        name: 'Consulta',
        price: 'Gratis',
        body: 'Media hora para entender el problema y ver si hay solución.',
        items: ['Diagnóstico honesto', 'Opciones y alternativas', 'Rango de costo y tiempo'],
        cta: 'Agendar',
      },
      {
        name: 'Proyecto puntual',
        price: 'Desde $—',
        body: 'Alcance cerrado, precio cerrado. Ideal para algo concreto.',
        items: ['Alcance por escrito', 'Entregas semanales', 'Documentación y accesos', '30 días de garantía'],
        cta: 'Cotizar',
      },
      {
        name: 'Equipo por mes',
        price: 'Desde $— / mes',
        body: 'Nos sumamos a tu operación de forma continua.',
        items: ['Horas dedicadas al mes', 'Prioridades que tú defines', 'Mantenimiento y mejoras', 'Canal directo por WhatsApp'],
        cta: 'Hablemos',
      },
    ],
    factors: {
      title: 'De qué depende el precio',
      sub: 'Cuatro cosas mueven la aguja. En la consulta gratis te decimos en qué punto cae tu proyecto y por qué.',
    },
    factorsList: [
      { name: 'Alcance', body: 'Cuántas pantallas, flujos o integraciones entran.' },
      { name: 'Integraciones', body: 'Con cuántos sistemas ajenos hay que hablar y qué tan bien documentados están.' },
      { name: 'Datos', body: 'Si hay que migrar, limpiar o modelar información existente.' },
      { name: 'Urgencia', body: 'Un plazo apretado exige más equipo en paralelo.' },
    ],
    factorsChart: {
      axis1: 'Simple',
      axis2: 'Medio',
      axis3: 'Complejo',
      axisY: 'esfuerzo',
    },
    table: {
      title: 'Referencias por tipo de trabajo',
      colWhat: 'Trabajo',
      colScope: 'Qué incluye típicamente',
      colTime: 'Tiempo',
      note: 'Tiempos estimados con alcance acordado y respuestas de tu lado en menos de 48 horas.',
    },
    rows: [
      { what: 'Landing page', scope: 'Diseño, contenido, analítica y formulario o WhatsApp', time: '3 a 7 días' },
      { what: 'Automatización', scope: 'Flujo en n8n, integraciones y alertas de error', time: '1 a 3 semanas' },
      { what: 'Bot o agente de IA', scope: 'Conexión a tus datos, acciones y escalamiento a humano', time: '2 a 5 semanas' },
      { what: 'API o backend', scope: 'Servicios, autenticación, documentación y despliegue', time: '3 a 8 semanas' },
      { what: 'Software completo', scope: 'Interfaz, backend, base de datos, roles y despliegue', time: '6 semanas +' },
      { what: 'Migración', scope: 'Plan, prueba en paralelo, ejecución y verificación', time: '1 a 4 semanas' },
    ],
    cta: {
      title: 'Cotizamos en la consulta gratis, sin compromiso.',
      button: 'Pedir cotización',
    },
  },
  en: {
    meta: {
      title: 'Pricing — Binah',
      description: 'Three ways to work with Binah, what drives the price, and reference timelines by project type.',
    },
    waGreeting: "Hi Binah, I'd like a quote.",
    hero: {
      kicker: 'Pricing',
      title: 'Clear ranges, no surprises.',
      sub: "Every project is quoted by scope, but here's how our three engagement models work and what each includes.",
      note: "Amounts are placeholders — tell us your real ranges and we'll set them.",
    },
    tiers: [
      {
        name: 'Consult',
        price: 'Free',
        body: "Half an hour to understand the problem and see if it's solvable.",
        items: ['Honest diagnosis', 'Options and alternatives', 'Cost and time range'],
        cta: 'Book it',
      },
      {
        name: 'One-off project',
        price: 'From $—',
        body: 'Fixed scope, fixed price. Best for something concrete.',
        items: ['Written scope', 'Weekly deliveries', 'Docs and credentials', '30-day warranty'],
        cta: 'Get a quote',
      },
      {
        name: 'Team by the month',
        price: 'From $— / mo',
        body: 'We join your operation on an ongoing basis.',
        items: ['Dedicated hours per month', 'Priorities you set', 'Maintenance and improvements', 'Direct WhatsApp channel'],
        cta: "Let's talk",
      },
    ],
    factors: {
      title: 'What the price depends on',
      sub: 'Four things move the needle. In the free consult we tell you where your project lands and why.',
    },
    factorsList: [
      { name: 'Scope', body: 'How many screens, flows or integrations are in.' },
      { name: 'Integrations', body: 'How many outside systems we must talk to, and how well documented they are.' },
      { name: 'Data', body: 'Whether existing information must be migrated, cleaned or modelled.' },
      { name: 'Urgency', body: 'A tight deadline means more people working in parallel.' },
    ],
    factorsChart: {
      axis1: 'Simple',
      axis2: 'Medium',
      axis3: 'Complex',
      axisY: 'effort',
    },
    table: {
      title: 'Reference by type of work',
      colWhat: 'Work',
      colScope: 'What it typically includes',
      colTime: 'Time',
      note: 'Estimates assume agreed scope and answers from your side within 48 hours.',
    },
    rows: [
      { what: 'Landing page', scope: 'Design, content, analytics and a form or WhatsApp', time: '3 to 7 days' },
      { what: 'Automation', scope: 'n8n flow, integrations and failure alerts', time: '1 to 3 weeks' },
      { what: 'AI bot or agent', scope: 'Connection to your data, actions and human escalation', time: '2 to 5 weeks' },
      { what: 'API or backend', scope: 'Services, auth, documentation and deployment', time: '3 to 8 weeks' },
      { what: 'Full product', scope: 'Interface, backend, database, roles and deployment', time: '6 weeks +' },
      { what: 'Migration', scope: 'Plan, parallel test run, execution and verification', time: '1 to 4 weeks' },
    ],
    cta: {
      title: 'We quote during the free consult, no strings attached.',
      button: 'Request a quote',
    },
  },
};

export const COPY = mergeCopy(PAGE_COPY);
