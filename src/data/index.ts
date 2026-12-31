export const services = [
  {
    title: "Páginas web",
    description:
      "Landing pages de una sola página y páginas web de hasta 5 páginas con menú, adaptadas a celulares, tablets y computadoras. Puedes sumar un panel para editar textos y fotos.",
  },
  {
    title: "Carta digital",
    description:
      "La carta de tu restaurante en versión digital, con panel incluido. S/29 al mes o S/290 al año, más S/99 de activación.",
  },
  {
    title: "Proyectos a medida",
    description:
      "Tiendas virtuales, sistemas web y automatizaciones. Cuéntanos qué necesitas y te preparamos una cotización.",
  },
];

type Plan = {
  name: string;
  from: boolean;
  price: string;
  scope: string;
  includes: string[];
  optional?: string;
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Landing page",
    from: true,
    price: "S/650",
    scope: "Una sola página con las secciones que necesitas.",
    includes: [
      "Adaptada a celulares, tablets y computadoras",
      "2 rondas de cambios",
      "1 semana de soporte",
      "Entrega en 5 a 7 días útiles",
    ],
    optional: "panel para editar textos y fotos, + S/150.",
    cta: "Pedir presupuesto",
  },
  {
    name: "Página web",
    from: true,
    price: "S/1,000",
    scope: "Hasta 5 páginas con menú.",
    includes: [
      "Adaptada a celulares, tablets y computadoras",
      "2 rondas de cambios",
      "1 semana de soporte",
      "Entrega en 7 a 12 días útiles",
    ],
    optional: "panel para editar textos y fotos, + S/200.",
    cta: "Pedir presupuesto",
    featured: true,
  },
  {
    name: "Proyecto a medida",
    from: false,
    price: "A cotizar",
    scope: "Para lo que no entra en una landing page o una página web.",
    includes: ["Tiendas virtuales", "Sistemas web", "Automatizaciones"],
    cta: "Cuéntame qué necesitas",
  },
];

export const pricingNote =
  "Se paga 50% al empezar y 50% al aprobar. El plazo corre desde que recibimos tus textos y fotos. El dominio, el hosting y el mantenimiento no están incluidos. El panel puede sumar días a la entrega.";

export const digitalMenu = {
  name: "Carta digital",
  monthly: "S/29 al mes",
  yearly: "S/290 al año",
  activation: "S/99",
  details:
    "Funciona con un enlace y un código QR. No necesitas contratar dominio ni hosting.",
};

export const paymentNote =
  "En landing pages, páginas web y proyectos a medida se paga 50% al empezar y 50% al aprobar.";

export const faqs = [
  {
    q: "¿Cómo se calcula el presupuesto de mi proyecto?",
    a: "Depende de lo que necesites. Estos son los precios de referencia:",
    list: [
      "Landing page: desde S/650. Panel para editar textos y fotos, opcional: + S/150.",
      "Página web de hasta 5 páginas: desde S/1,000. Panel para editar textos y fotos, opcional: + S/200.",
      "Carta digital para restaurantes: S/29 al mes o S/290 al año, más S/99 de activación. Incluye panel.",
      "Tiendas virtuales, sistemas web y automatizaciones: se cotizan según lo que necesites.",
    ],
  },
  {
    q: "¿Cómo se paga? ¿Piden adelanto?",
    a: "En landing pages, páginas web y proyectos a medida se paga 50% al empezar y 50% al aprobar. La carta digital se paga al mes o al año, más la activación. El pago se hace por transferencia o con billeteras digitales como Yape o Plin.",
  },
  {
    q: "¿Cuánto demora hacer mi web o sistema?",
    a: "El plazo corre desde que recibimos tus textos y fotos. El panel puede sumar días a la entrega. Como referencia:",
    list: [
      "Landing page: de 5 a 7 días útiles.",
      "Página web: de 7 a 12 días útiles.",
      "Proyecto a medida: el plazo y el soporte se definen en la cotización, según lo que necesites.",
    ],
  },
  {
    q: "¿El dominio y el hosting están incluidos?",
    a: "No. En landing pages, páginas web y proyectos a medida, el dominio, el hosting y el mantenimiento no están incluidos. Para la carta digital no necesitas contratar dominio ni hosting.",
  },
  {
    q: "¿Ofrecen soporte o mantenimiento?",
    a: "Las landing pages y páginas web incluyen 2 rondas de cambios y 1 semana de soporte. En ese tiempo corregimos cualquier error sin costo. En proyectos a medida, el plazo y el soporte se definen en la cotización, según lo que necesites. El mantenimiento no está incluido: después, los cambios se cotizan según lo que pidas. Cambiar colores cuesta poco, y agregar una sección o una función nueva cuesta más.",
  },
];

export const CLIENT_LOGOS = ["Nexus Group", "Lumina Retail"] as const;

export const TRUST_METRICS = [
  { value: "48 h", label: "Respuesta con presupuesto" },
  { value: "100%", label: "Remoto · LatAm y España" },
  { value: "50/50", label: "Al empezar y al aprobar" },
  { value: "1 a 1", label: "Trato directo" },
] as const;
