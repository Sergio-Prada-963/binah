import { mergeCopy } from './shared.js';

const PAGE_COPY = {
  es: {
    meta: {
      title: 'Proyectos — Binah',
      description: 'Casos ilustrativos de automatización, IA y software a la medida. El tipo de problemas que resolvemos.',
    },
    waGreeting: 'Hola Binah, tengo un proyecto parecido a uno de estos casos.',
    hero: {
      kicker: 'Proyectos',
      title: 'El tipo de problemas que resolvemos.',
      sub: 'Tres proyectos representativos: qué estaba roto, qué construimos y qué cambió en la operación.',
      note: 'Ejemplos ilustrativos con cifras de referencia. Mándanos tus casos reales y los reemplazamos por los tuyos.',
    },
    labels: {
      problem: 'El problema:',
      solution: 'Lo que hicimos:',
    },
    cases: [
      {
        tag: 'Automatización',
        title: 'Una operación que dejó de copiar y pegar',
        problem: 'Cada pedido se pasaba a mano entre el chat de ventas, la factura y el inventario. Tres personas, errores diarios y ningún reporte confiable.',
        solution: 'Flujos en n8n que toman el pedido, generan la factura, descuentan inventario, avisan al cliente y consolidan todo en un reporte diario.',
        metrics: [
          { v: '~15 h', k: 'semanales liberadas' },
          { v: '1 fuente', k: 'de verdad en datos' },
          { v: '3 sem.', k: 'de implementación' },
        ],
        stack: ['n8n', 'PostgreSQL', 'APIs', 'WhatsApp'],
      },
      {
        tag: 'IA',
        title: 'Un agente que atiende y agenda solo',
        problem: 'El WhatsApp de la empresa recibía cientos de mensajes repetidos y las citas se perdían entre conversaciones.',
        solution: 'Un agente de IA que responde con la información real del negocio, agenda directo en el calendario, registra el contacto en el CRM y escala a una persona cuando la consulta se sale del guion.',
        metrics: [
          { v: '24/7', k: 'atención' },
          { v: '~70 %', k: 'resuelto sin humano' },
          { v: '< 1 min', k: 'primera respuesta' },
        ],
        stack: ['Claude', 'MCP', 'Node.js', 'Calendario'],
      },
      {
        tag: 'Producto',
        title: 'Un sistema interno hecho a la medida',
        problem: 'La información vivía en cinco hojas de cálculo distintas y nadie sabía cuál era la versión buena.',
        solution: 'Backend, APIs y un panel propio para gestionar clientes, operación e indicadores en un solo lugar, con permisos por rol y respaldos automáticos.',
        metrics: [
          { v: '5 → 1', k: 'herramientas' },
          { v: 'Tiempo real', k: 'indicadores' },
          { v: 'Por roles', k: 'permisos' },
        ],
        stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      },
    ],
    more: {
      title: 'Otros trabajos típicos',
      items: [
        { tag: 'Landing', title: 'Página para campañas', body: 'Rápida, medible y lista para publicidad.' },
        { tag: 'API', title: 'Integración con proveedores', body: 'Conectar sistemas que no hablaban entre sí.' },
        { tag: 'Migración', title: 'Cambio de plataforma', body: 'Mover datos sin detener la operación.' },
        { tag: 'MCP', title: 'Herramientas para IA', body: 'Exponer tus sistemas a un agente con permisos.' },
        { tag: 'Datos', title: 'Reportes automáticos', body: 'El informe que hoy alguien arma a mano.' },
        { tag: 'Soporte', title: 'Rescate de proyecto', body: 'Retomar código que quedó a medias.' },
      ],
    },
    cta: {
      title: '¿Tu caso se parece a alguno de estos?',
      button: 'Cuéntanos por WhatsApp',
    },
  },
  en: {
    meta: {
      title: 'Work — Binah',
      description: 'Illustrative cases in automation, AI and custom software. The kind of problems we solve.',
    },
    waGreeting: 'Hi Binah, I have a project similar to one of these cases.',
    hero: {
      kicker: 'Work',
      title: 'The kind of problems we solve.',
      sub: 'Three representative projects: what was broken, what we built, and what changed in the operation.',
      note: "Illustrative examples with reference figures. Send us your real cases and we'll swap them in.",
    },
    labels: {
      problem: 'The problem:',
      solution: 'What we did:',
    },
    cases: [
      {
        tag: 'Automation',
        title: 'An operation that stopped copy-pasting',
        problem: 'Every order was moved by hand between the sales chat, the invoice and inventory. Three people, daily mistakes, no reliable reporting.',
        solution: "n8n flows that take the order, issue the invoice, adjust inventory, notify the customer and roll everything into a daily report.",
        metrics: [
          { v: '~15 h', k: 'freed weekly' },
          { v: '1 source', k: 'of truth' },
          { v: '3 wks', k: 'to ship' },
        ],
        stack: ['n8n', 'PostgreSQL', 'APIs', 'WhatsApp'],
      },
      {
        tag: 'AI',
        title: 'An agent that answers and books on its own',
        problem: 'The company WhatsApp took hundreds of repeated messages, and appointments got lost inside threads.',
        solution: "An AI agent that answers with the business's real information, books straight into the calendar, logs the contact in the CRM, and escalates to a person when the question leaves the script.",
        metrics: [
          { v: '24/7', k: 'coverage' },
          { v: '~70%', k: 'solved without a human' },
          { v: '< 1 min', k: 'first reply' },
        ],
        stack: ['Claude', 'MCP', 'Node.js', 'Calendar'],
      },
      {
        tag: 'Product',
        title: 'A custom internal system',
        problem: 'Information lived across five spreadsheets and nobody knew which copy was current.',
        solution: 'Backend, APIs and an in-house panel to run clients, operations and metrics from one place, with role permissions and automatic backups.',
        metrics: [
          { v: '5 → 1', k: 'tools' },
          { v: 'Real time', k: 'metrics' },
          { v: 'By role', k: 'permissions' },
        ],
        stack: ['React', 'Node.js', 'PostgreSQL', 'Docker'],
      },
    ],
    more: {
      title: 'Other typical work',
      items: [
        { tag: 'Landing', title: 'Campaign page', body: 'Fast, measurable, ad-ready.' },
        { tag: 'API', title: 'Vendor integration', body: 'Connecting systems that never talked.' },
        { tag: 'Migration', title: 'Platform switch', body: 'Moving data without stopping work.' },
        { tag: 'MCP', title: 'Tools for AI', body: 'Exposing your systems to an agent, with permissions.' },
        { tag: 'Data', title: 'Automatic reporting', body: 'The report someone assembles by hand today.' },
        { tag: 'Support', title: 'Project rescue', body: 'Picking up code left half-finished.' },
      ],
    },
    cta: {
      title: 'Does your case look like one of these?',
      button: 'Tell us on WhatsApp',
    },
  },
};

export const COPY = mergeCopy(PAGE_COPY);
