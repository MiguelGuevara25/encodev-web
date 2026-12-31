export const services = [
  {
    title: "Páginas web",
    description:
      "Tus clientes ven qué ofreces y cómo escribirte, desde el celular o la computadora. Puede ser una landing page, que es una web de una sola página, o una web de hasta 5 páginas con menú. Si quieres cambiar tus textos y fotos, se le agrega un panel.",
  },
  {
    title: "Carta digital",
    description:
      "Tus clientes escanean un código QR y ven la carta de tu restaurante en su celular. También puedes compartirla con un enlace. Incluye panel.",
    href: "/carta-digital",
    linkLabel: "Ver la carta digital",
  },
  {
    title: "Proyectos a medida",
    description:
      "Tiendas virtuales, sistemas web y automatizaciones. Explica cómo trabajas hoy y qué quieres resolver, y recibe una cotización.",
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
    scope: "Se cotiza según lo que necesites.",
    includes: ["Tiendas virtuales", "Sistemas web", "Automatizaciones"],
    cta: "Pedir cotización",
  },
];

export const pricingNote =
  "Los precios incluyen IGV. Se paga 50% al empezar y 50% al aprobar. El plazo corre desde que entregas tus textos y fotos. El dominio, el hosting y el mantenimiento no están incluidos. El panel puede sumar días a la entrega.";

export const processSteps = [
  {
    title: "Escribe qué necesitas",
    text: "Por WhatsApp o con el formulario. Cuenta qué negocio tienes y qué quieres lograr.",
  },
  {
    title: "Recibe tu presupuesto",
    text: "Llega en menos de 48 h, junto con los siguientes pasos.",
  },
  {
    title: "Paga el 50% y entrega tus textos y fotos",
    text: "El plazo corre desde que los entregas.",
  },
  {
    title: "Revisa y pide cambios",
    text: "Las landing pages y páginas web incluyen 2 rondas de cambios. En proyectos a medida, el plazo y el soporte se definen en la cotización.",
  },
  {
    title: "Aprueba y se publica",
    text: "Al aprobar pagas el otro 50%. Las landing pages y páginas web tienen 1 semana de soporte.",
  },
];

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
    q: "¿Cuánto cuesta?",
    a: "Depende de lo que necesites. Estos precios incluyen IGV:",
    list: [
      "Landing page: desde S/650. El panel para editar textos y fotos es opcional y suma S/150.",
      "Página web de hasta 5 páginas: desde S/1,000. El panel es opcional y suma S/200.",
      "Carta digital para restaurantes: S/29 al mes o S/290 al año, más S/99 de activación. Incluye panel.",
      "Tiendas virtuales, sistemas web y automatizaciones: se cotizan según lo que necesites.",
    ],
  },
  {
    q: "¿Cómo se paga?",
    a: "En landing pages, páginas web y proyectos a medida se paga 50% al empezar y 50% al aprobar. La carta digital se paga al mes o al año, más la activación. Puedes pagar por transferencia, Yape o Plin.",
  },
  {
    q: "¿Cuánto demora?",
    a: "Los días se cuentan desde que entregas tus textos y fotos. Si agregas el panel, puede demorar un poco más.",
    list: [
      "Landing page: de 5 a 7 días útiles.",
      "Página web: de 7 a 12 días útiles.",
      "Proyecto a medida: el plazo y el soporte se definen en la cotización, según lo que necesites.",
    ],
  },
  {
    q: "¿El dominio y el hosting están incluidos?",
    a: "No. El dominio es la dirección de tu web y el hosting es el servicio que la mantiene en internet. En landing pages, páginas web y proyectos a medida se pagan aparte. Para la carta digital no necesitas contratar ninguno de los dos.",
  },
  {
    q: "¿Qué pasa después de la entrega?",
    a: "Las landing pages y páginas web tienen 1 semana de soporte, y en ese tiempo cualquier error se corrige sin costo. Las 2 rondas de cambios también están incluidas. El mantenimiento va aparte: los cambios que pidas después se cotizan. Cambiar un color cuesta poco; agregar una sección o una función cuesta más. En proyectos a medida, el plazo y el soporte se definen en la cotización, según lo que necesites.",
  },
];

export const TRUST_METRICS = [
  { value: "48 h", label: "Máximo para enviarte un presupuesto" },
  { value: "100%", label: "Remoto, desde Lima" },
  { value: "50/50", label: "Mitad al empezar, mitad al aprobar" },
  { value: "1 a 1", label: "Trato directo" },
] as const;
