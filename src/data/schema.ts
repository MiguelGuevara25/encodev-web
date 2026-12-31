import { digitalMenu, plans, services } from ".";

const BASE_URL = "https://encodev.site";
const ORG_ID = `${BASE_URL}/#encodev`;
const areaServed = [
  { "@type": "City", name: "Lima" },
  { "@type": "Country", name: "Perú" },
];

// "S/1,000" → 1000
const amount = (price: string) => Number(price.replace(/\D/g, ""));

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Encodev",
      url: `${BASE_URL}/`,
      image: `${BASE_URL}/og-encodev.png`,
      description:
        "Páginas web, cartas digitales para restaurantes y proyectos a medida.",
      areaServed,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+51931130017",
        availableLanguage: "es",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#web`,
      name: "Encodev",
      url: `${BASE_URL}/`,
      inLanguage: "es-PE",
      publisher: { "@id": ORG_ID },
    },
    ...plans.map((p) => ({
      "@type": "Service",
      name: p.name,
      description: p.from ? p.scope : services[2].description,
      provider: { "@id": ORG_ID },
      areaServed,
      ...(p.from && {
        offers: {
          "@type": "Offer",
          url: `${BASE_URL}/#precios`,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: amount(p.price),
            priceCurrency: "PEN",
            valueAddedTaxIncluded: true,
          },
        },
      }),
    })),
  ],
};

const menuPrice = (name: string, price: string, unitText?: string) => ({
  "@type": "UnitPriceSpecification",
  name,
  price: amount(price),
  priceCurrency: "PEN",
  valueAddedTaxIncluded: true,
  ...(unitText && { unitText }),
});

export const digitalMenuSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Cartalista, carta digital con QR",
  serviceType: "Carta digital para restaurantes y cafeterías",
  url: `${BASE_URL}/carta-digital/`,
  provider: {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Encodev",
    url: `${BASE_URL}/`,
  },
  areaServed: { "@type": "Country", name: "Perú" },
  offers: [
    {
      "@type": "Offer",
      name: "Pago mensual",
      priceSpecification: [
        menuPrice("Mensualidad", digitalMenu.monthly, "mes"),
        menuPrice("Activación", digitalMenu.activation),
      ],
    },
    {
      "@type": "Offer",
      name: "Pago anual",
      priceSpecification: [
        menuPrice("Anualidad", digitalMenu.yearly, "año"),
        menuPrice("Activación", digitalMenu.activation),
      ],
    },
  ],
};
