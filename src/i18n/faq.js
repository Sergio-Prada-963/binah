import { mergeCopy } from './shared.js';

const PAGE_COPY = {
  es: {
    meta: {
      title: 'Preguntas frecuentes — Binah',
      description: 'Todo lo que preguntan antes de empezar: para quién trabajamos, tiempos, precios, contratos y soporte.',
    },
    waGreeting: 'Hola Binah, tengo una pregunta.',
    hero: {
      kicker: 'FAQ',
      title: 'Preguntas frecuentes.',
      sub: 'Lo que nos preguntan antes de empezar. Si falta algo, escríbenos y lo respondemos ese mismo día.',
    },
    groups: [
      {
        name: 'Para empezar',
        items: [
          { q: '¿Trabajan con empresas pequeñas?', a: 'Sí. Trabajamos con PyMEs, startups, agencias y también con áreas de TI de empresas grandes. El alcance se ajusta al presupuesto: si no alcanza para todo, priorizamos lo que da resultado primero.' },
          { q: 'No tengo equipo técnico, ¿puedo contratarlos?', a: 'Es el caso más común. Tú defines el qué —el problema, la prioridad, el presupuesto— y nosotros el cómo. Traducimos todo a un plan técnico y explicamos las decisiones en palabras normales.' },
          { q: '¿La consulta gratis tiene truco?', a: 'No. Son 30 minutos para entender tu problema y decirte si tiene solución y cuánto costaría aproximadamente. Si no somos el equipo adecuado, te lo decimos ahí mismo.' },
          { q: '¿Atienden fuera de Colombia?', a: 'Sí, trabajamos en remoto. Coordinamos por WhatsApp y videollamada, y ajustamos horarios de reunión a tu zona.' },
        ],
      },
      {
        name: 'Proyectos',
        items: [
          { q: '¿Cuánto tarda un proyecto?', a: 'Una landing o una automatización simple: días. Un bot o una API: semanas. Un producto completo: de seis semanas en adelante. El cronograma con hitos va en la propuesta.' },
          { q: '¿Pueden retomar un proyecto ya empezado?', a: 'Sí. Revisamos el código y la infraestructura existentes, te decimos con honestidad en qué estado están y proponemos seguir desde ahí o rehacer la parte que convenga.' },
          { q: '¿Qué necesitan de mi lado?', a: 'Una persona que pueda decidir, accesos a los sistemas involucrados y respuestas en menos de 48 horas. Con eso el proyecto no se frena.' },
          { q: '¿Y si a mitad del camino quiero cambiar algo?', a: 'Se puede. Trabajamos por entregas justamente para eso: repriorizamos juntos y, si el cambio afecta tiempo o costo, lo conversamos antes de hacerlo.' },
        ],
      },
      {
        name: 'Precios y contratos',
        items: [
          { q: '¿Cómo cobran?', a: 'Dos formas: proyecto con alcance y precio cerrado, o equipo por mes con horas dedicadas. En proyectos cerrados normalmente es un anticipo y el resto contra entregas.' },
          { q: '¿El código queda a mi nombre?', a: 'Sí. Código fuente, repositorios y cuentas de servicios quedan a tu nombre. Puedes cambiar de proveedor cuando quieras, sin pedirnos permiso.' },
          { q: '¿Hay costos que no vea en la cotización?', a: 'Los servicios de terceros —hosting, base de datos, uso de modelos de IA, mensajería— se pagan directamente por ti y te los estimamos antes de empezar.' },
        ],
      },
      {
        name: 'Después de la entrega',
        items: [
          { q: '¿Qué pasa cuando termina el proyecto?', a: 'Queda documentado, desplegado y con capacitación para tu equipo. Puedes contratar soporte mensual, llamarnos por horas cuando haga falta, o seguir por tu cuenta.' },
          { q: '¿Qué cubre el soporte?', a: 'Corrección de errores, monitoreo, actualizaciones de dependencias y mejoras pequeñas priorizadas por ti. Los proyectos cerrados incluyen 30 días de garantía sobre errores.' },
          { q: '¿Y si la IA responde algo incorrecto?', a: 'Los agentes se construyen con límites: responden sobre información verificada, registran cada conversación y escalan a una persona cuando no tienen certeza. Además revisamos los registros durante las primeras semanas.' },
        ],
      },
    ],
    cta: {
      title: '¿Quedó una pregunta sin responder?',
      button: 'Pregúntanos por WhatsApp',
    },
  },
  en: {
    meta: {
      title: 'FAQ — Binah',
      description: 'Everything people ask before starting: who we work with, timelines, pricing, contracts and support.',
    },
    waGreeting: 'Hi Binah, I have a question.',
    hero: {
      kicker: 'FAQ',
      title: 'Frequently asked.',
      sub: "What people ask before starting. If something's missing, message us — we answer the same day.",
    },
    groups: [
      {
        name: 'Getting started',
        items: [
          { q: 'Do you work with small companies?', a: "Yes — SMBs, startups, agencies, and IT teams at larger companies. Scope adapts to the budget: if it doesn't cover everything, we prioritize what pays off first." },
          { q: 'I have no technical team. Can I still hire you?', a: 'That’s the most common case. You own the what — problem, priority, budget — and we own the how, explaining decisions in plain words.' },
          { q: 'Is the free consult a catch?', a: "No. Thirty minutes to understand your problem and tell you whether it's solvable and roughly what it would cost. If we're not the right team, we say so right there." },
          { q: 'Do you work outside Colombia?', a: 'Yes, we work remotely. We coordinate over WhatsApp and video calls and fit meetings to your timezone.' },
        ],
      },
      {
        name: 'Projects',
        items: [
          { q: 'How long does a project take?', a: 'A landing page or simple automation: days. A bot or an API: weeks. A full product: six weeks and up. The milestone timeline is in the proposal.' },
          { q: 'Can you pick up a project already in progress?', a: 'Yes. We review the existing code and infrastructure, tell you honestly where it stands, and propose continuing from there or redoing the parts worth redoing.' },
          { q: 'What do you need from us?', a: 'One person who can decide, access to the systems involved, and answers within 48 hours. With that, nothing stalls.' },
          { q: 'What if I want to change something midway?', a: 'You can. We work in increments for exactly that reason: we re-prioritize together, and if the change affects time or cost we discuss it before doing it.' },
        ],
      },
      {
        name: 'Pricing and contracts',
        items: [
          { q: 'How do you charge?', a: 'Two ways: a fixed-scope, fixed-price project, or a monthly team with dedicated hours. Fixed projects are usually a deposit plus payments against deliveries.' },
          { q: 'Do I own the code?', a: 'Yes. Source code, repositories and service accounts are in your name. You can switch vendors whenever you like, without asking us.' },
          { q: 'Are there costs not in the quote?', a: 'Third-party services — hosting, database, AI model usage, messaging — are billed to you directly, and we estimate them before we start.' },
        ],
      },
      {
        name: 'After handoff',
        items: [
          { q: 'What happens when the project ends?', a: 'It ships documented, deployed, with training for your team. You can add monthly support, call us by the hour, or carry on alone.' },
          { q: 'What does support cover?', a: 'Bug fixes, monitoring, dependency updates and small improvements you prioritize. Fixed projects include a 30-day bug warranty.' },
          { q: 'What if the AI answers something wrong?', a: 'Agents are built with limits: they answer from verified information, log every conversation, and escalate to a person when uncertain. We also review the logs during the first weeks.' },
        ],
      },
    ],
    cta: {
      title: 'Still have a question?',
      button: 'Ask us on WhatsApp',
    },
  },
};

export const COPY = mergeCopy(PAGE_COPY);
