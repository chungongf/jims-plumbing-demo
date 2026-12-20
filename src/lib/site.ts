export const BASE_PATH = "/jims-plumbing-demo";

export const SITE_URL = "https://chungongf.github.io/jims-plumbing-demo";

export const BUSINESS = {
  name: "Jim's Plumbing & Irrigation",
  shortName: "Jim's Plumbing",
  phoneDisplay: "(407) 679-4173",
  phoneTel: "+14076794173",
  addressLine: "6915 Partridge Ln",
  cityStateZip: "Orlando, FL 32807",
  fullAddress: "6915 Partridge Ln, Orlando, FL 32807",
  zip: "32807",
  lat: 28.5758047,
  lon: -81.2960348,
} as const;

export const DEMO_BANNER =
  "Independent Website Demonstration Concept — Prepared for Jim's Plumbing & Irrigation (Orlando, FL) • Not an official or live business website";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about/", label: "About Us" },
  { href: "/plumbing-services/", label: "Plumbing" },
  { href: "/irrigation-services/", label: "Irrigation" },
  { href: "/service-areas/", label: "Service Areas" },
  { href: "/request-a-quote/", label: "Request a Quote" },
  { href: "/contact/", label: "Contact" },
] as const;

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export function osmEmbedUrl(): string {
  const { lat, lon } = BUSINESS;
  const delta = 0.012;
  const bbox = `${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
}

export function osmDirectionsUrl(): string {
  return `https://www.openstreetmap.org/?mlat=${BUSINESS.lat}&mlon=${BUSINESS.lon}#map=17/${BUSINESS.lat}/${BUSINESS.lon}`;
}
