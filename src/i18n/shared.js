export const SHARED_COPY = {
  es: {
    skipLink: 'Saltar al contenido',
    nav: {
      servicios: 'Servicios',
      proceso: 'Cómo trabajamos',
      proyectos: 'Proyectos',
      precios: 'Precios',
      quienesSomos: 'Quiénes somos',
      faq: 'FAQ',
    },
    langSwitchLabel: 'Idioma',
    navToggleLabel: 'Abrir menú',
    waFloating: 'WhatsApp',
    waGreeting: 'Hola, quiero información sobre los servicios de Binah.',
    footer: {
      tagline: 'Binah — software a la medida, IA y automatización.',
      whatsapp: 'WhatsApp',
      email: 'Email',
      quienesSomos: 'Quiénes somos',
    },
  },
  en: {
    skipLink: 'Skip to content',
    nav: {
      servicios: 'Services',
      proceso: 'How we work',
      proyectos: 'Work',
      precios: 'Pricing',
      quienesSomos: 'About',
      faq: 'FAQ',
    },
    langSwitchLabel: 'Language',
    navToggleLabel: 'Open menu',
    waFloating: 'WhatsApp',
    waGreeting: "Hi, I'd like information about Binah's services.",
    footer: {
      tagline: 'Binah — custom software, AI and automation.',
      whatsapp: 'WhatsApp',
      email: 'Email',
      quienesSomos: 'About',
    },
  },
};

export function mergeCopy(pageCopy) {
  return {
    es: { shared: SHARED_COPY.es, ...pageCopy.es },
    en: { shared: SHARED_COPY.en, ...pageCopy.en },
  };
}
