export const SITE_CONFIG = {
  name: "VDP Global Logistics",
  tagline: "International courier service and domestic dispatch from Hyderabad.",
  description:
    "Send documents and parcels worldwide, with domestic courier and doorstep pickup across Hyderabad. Shipment options depend on the item and destination rules.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://vdpgloballogistics.in",
  logo: "/images/vdp-logo.jpeg",
  contact: {
    phoneDisplay: "(+91) 7995707796",
    phoneShort: "7995707796",
    phoneHref: "tel:+917995707796",
    email: "v.durgaprasad0108@gmail.com",
    emailHref: "mailto:v.durgaprasad0108@gmail.com",
    whatsappHref: "https://wa.me/917995707796",
    address: "Sanath Nagar, Erragadda, Hyderabad, Telangana 500070",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500070",
    country: "IN",
  },
  socials: [
    { label: "Facebook", href: "https://facebook.com" },
    { label: "Instagram", href: "https://instagram.com" },
  ],
  navLinks: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Why Us", href: "/why-us" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export const CORE_SERVICES = [
  {
    id: "international",
    code: "01 / AIR & GLOBAL",
    title: "International courier",
    summary:
      "Our main focus: documents and parcels dispatched worldwide from Hyderabad, with routing shaped by destination rules.",
    detail:
      "Air freight connections for business papers, personal effects and commercial cargo, arranged with carriers and subject to destination rules.",
    href: "/services#international",
  },
  {
    id: "domestic",
    code: "02 / PAN-INDIA",
    title: "Domestic courier",
    summary:
      "Domestic courier service for shipments moving within India, handled alongside our international dispatch operations.",
    detail:
      "Express networks move parcels and documents door-to-door across Indian commercial centres, with clear tracking of each consignment.",
    href: "/services#domestic",
  },
  {
    id: "doorstep",
    code: "03 / HYDERABAD",
    title: "Doorstep pickup",
    summary:
      "Doorstep pickup in Hyderabad so your parcels and documents are collected from your address for dispatch.",
    detail:
      "We collect your parcel or documents from your home or office in Hyderabad, so you do not need to visit a counter.",
    href: "/services#doorstep",
  },
] as const;

export const SHIPMENT_CATEGORIES = [
  {
    id: "documents",
    code: "CAT-01",
    title: "Documents",
    shortLabel: "Documents",
    summary:
      "Business papers and personal documents are packed in protective envelopes or boxes. Please keep copies of originals for your records.",
    regulationNote:
      "Protected against moisture and bending; keep personal copies of all original certificates or legal filings.",
  },
  {
    id: "medicines",
    code: "CAT-02",
    title: "Medicines",
    shortLabel: "Medicines",
    summary:
      "Medicines are shipped only where permitted and must be accompanied by the documents the destination country requires. Contact us before sending.",
    regulationNote:
      "Subject to destination import rules, valid prescription, and itemized invoice verification prior to dispatch.",
  },
  {
    id: "food-pickles",
    code: "CAT-03",
    title: "Food & pickles",
    shortLabel: "Food and pickles",
    summary:
      "Food items such as pickles are subject to leak-proof packing and destination food import rules.",
    regulationNote:
      "Must be sealed in leak-proof containers and verified against destination agricultural and food import restrictions.",
  },
  {
    id: "clothes",
    code: "CAT-04",
    title: "Clothes & apparel",
    shortLabel: "Clothes and apparel",
    summary:
      "Garments and personal apparel are packed in sealed, moisture-resistant bags for international and domestic transit.",
    regulationNote:
      "Declared accurately by item count and value; packed in sealed protective liners.",
  },
  {
    id: "electronics",
    code: "CAT-05",
    title: "Electronics",
    shortLabel: "Electronics",
    summary:
      "Devices should be packed with cushioning and fully powered down. Batteries may carry separate shipping restrictions that depend on the route.",
    regulationNote:
      "Lithium battery rules and carrier restrictions vary by destination and airline routing; confirm device specs before pickup.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Booking confirmation",
    description:
      "We confirm your shipment details, destination and item category, and flag any restrictions that apply before collection.",
  },
  {
    step: "02",
    title: "Doorstep pickup inspection",
    description:
      "Our team collects directly from your location and checks packing, labelling and contents against the shipment requirements.",
  },
  {
    step: "03",
    title: "Customs paperwork clearance",
    description:
      "We prepare and verify export documentation so customs checks are less likely to cause avoidable delays.",
  },
  {
    step: "04",
    title: "Carrier handoff",
    description:
      "Your parcel is passed to the appropriate carrier with its documents in order, and we keep you informed at each stage.",
  },
] as const;

export const GLOBAL_CORRIDORS = [
  { code: "HYD → JFK", region: "North America", route: "Hyderabad to USA & Canada" },
  { code: "HYD → LHR", region: "United Kingdom", route: "Hyderabad to London & UK" },
  { code: "HYD → DXB", region: "Middle East", route: "Hyderabad to UAE & GCC" },
  { code: "HYD → FRA", region: "Europe", route: "Hyderabad to EU Destinations" },
  { code: "HYD → SIN", region: "Asia-Pacific", route: "Hyderabad to Singapore & APAC" },
  { code: "HYD → SYD", region: "Oceania", route: "Hyderabad to Australia & NZ" },
] as const;
