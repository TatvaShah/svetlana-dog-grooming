import type { SiteConfig } from "@/lib/types";

export const site: SiteConfig = {
  name: "Dog Grooming SvetLana",
  shortName: "SvetLana Grooming",
  tagline: "Professional in home dog grooming in Mississauga. Stress free, one on one care for small and medium dogs.",
  category: "In home dog grooming",
  schemaType: "LocalBusiness",
  area: "Mississauga, ON",
  siteUrl: "https://svetlana-dog-grooming-ca.vercel.app",

  theme: {
    tone: "blush",
    preset: "floral-elegant",
    colors: { accent: "#6c4d35" },
    wordmark: "display",
  },
  logo: "/images/logo.jpg",
  showNameWithLogo: true,

  hero: {
    eyebrow: "In home dog grooming in Mississauga",
    headline: "Stress free grooming, one on one",
    subhead: "Dog Grooming SvetLana brings professional, affordable in home dog grooming to small and medium dogs in Mississauga, with 10+ years of experience and stress free, one on one care. Face shaping, full grooms and baths. DM us or call or text 647-998-5617 to book.",
    primaryCta: { label: "Book a groom", href: "https://ig.me/m/svet.lana_grooming" },
    images: [
      { src: "/images/post-5.jpg", alt: "A curly coated dog held up after bath time", width: 1179, height: 2096 },
      { src: "/images/post-3.jpg", alt: "Two small white dogs together on a grooming table", width: 720, height: 1280 },
      { src: "/images/post-4.jpg", alt: "A small dog standing on a grooming table", width: 720, height: 1280 },
    ],
    secondaryCta: { label: "Meet our clients", href: "#gallery" },
  },

  highlights: [
    "In home grooming in Mississauga",
    "Small and medium dogs",
    "Stress free, one on one care",
    "10+ years of experience",
    "Face shaping, full grooms and baths",
  ],

  about: {
    title: "Calm, one on one care at home",
    body: [
      "Dog Grooming SvetLana offers professional in home dog grooming in Mississauga, with 10+ years of experience. Every groom is one on one, so small and medium dogs get calm, stress free care.",
      "From face shaping to full grooms and bath time, each visit is tailored to your dog. DM us or call or text 647-998-5617 to book your appointment.",
    ],
    image: { src: "/images/post-4.jpg", alt: "A small dog standing on a grooming table", width: 720, height: 1280 },
  },

  menu: {
    label: "Services",
    title: "Grooming services",
    variant: "list",
    showPrices: false,
    priceNote: "DM us or call or text 647-998-5617 to ask about pricing.",
    groups: [
      {
        title: "Grooming",
        items: [
          { name: "Face shaping", description: "Neat, shaped faces, for example for Bichon poodle cuts." },
          { name: "Full grooms", description: "A full groom for small and medium dogs." },
          { name: "Baths", description: "Bath time for your dog." },
        ],
      },
      {
        title: "How we groom",
        items: [
          { name: "In home service", description: "Professional grooming in the comfort of home, in Mississauga." },
          { name: "One on one care", description: "Stress free care for small and medium dogs." },
        ],
      },
    ],
    footnote: "DM us or call or text 647-998-5617 to book your appointment.",
  },

  gallery: {
    title: "Our happy clients",
    items: [
      { src: "/images/post-5.jpg", width: 1179, height: 2096, alt: "A curly coated dog held up after bath time", caption: "Bath time", href: "https://www.instagram.com/p/Dgs5tHVJnVi/" },
      { src: "/images/post-2.jpg", width: 640, height: 1136, alt: "A black curly coated dog wrapped in a towel", caption: "After the groom", href: "https://www.instagram.com/p/Dg3bbBBqvVd/" },
      { src: "/images/post-3.jpg", width: 720, height: 1280, alt: "Two small white dogs together on a grooming table", caption: "Double trouble", href: "https://www.instagram.com/p/Dg0XdiqqELJ/" },
      { src: "/images/post-4.jpg", width: 720, height: 1280, alt: "A small dog standing on a grooming table", caption: "Ready for a groom", href: "https://www.instagram.com/p/DgvZPvqqxHE/" },
      { src: "/images/post-1.jpg", width: 640, height: 1136, alt: "A white Bichon having its face trimmed with scissors", caption: "Face shaping", href: "https://www.instagram.com/p/DhBq9pjqvdS/" },
      { src: "/images/post-6.jpg", width: 720, height: 1280, alt: "A small fluffy dog held in front of a decorated Christmas tree", caption: "First visit", href: "https://www.instagram.com/p/DgqG5S0pHMk/" },
    ],
  },

  reels: { items: [] },

  instagram: {
    handle: "svet.lana_grooming",
    embeds: ["https://www.instagram.com/p/Dgs5tHVJnVi/", "https://www.instagram.com/p/Dg0XdiqqELJ/", "https://www.instagram.com/p/DgvZPvqqxHE/"],
  },

  order: {
    label: "Book",
    title: "Book your dog’s groom",
    intro: "DM us or call or text 647-998-5617 to book your appointment. Tell us your dog’s breed and size, the service you would like and your preferred day.",
    headerCtaLabel: "Book",
    dmMessage: "Hi Dog Grooming SvetLana! I would like to book an appointment.\nDog breed and size:\nService:\nPreferred day:",
    links: [
      { label: "Message on Instagram", href: "https://ig.me/m/svet.lana_grooming" },
      { label: "Call 647-998-5617", href: "tel:+16479985617" },
      { label: "Text 647-998-5617", href: "sms:+16479985617" },
    ],
    note: "In home grooming in Mississauga.",
  },

  reviews: { items: [] },

  faq: [
    { q: "How do I book?", a: "DM us or call or text 647-998-5617 to book your appointment." },
    { q: "Do you come to my home?", a: "Yes. We offer professional in home dog grooming in Mississauga." },
    { q: "What size dogs do you groom?", a: "Small and medium dogs, with stress free, one on one care." },
    { q: "What services do you offer?", a: "Face shaping, full grooms and baths." },
  ],

  contact: {
    title: "Contact",
    area: "Mississauga, ON",
    phone: "647-998-5617",
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/svet.lana_grooming/" },
    ],
  },

  seo: {
    title: "Dog Grooming SvetLana | In home dog grooming in Mississauga",
    description: "Professional in home dog grooming in Mississauga for small and medium dogs. Face shaping, full grooms and baths with stress free, one on one care. DM or call to book.",
    keywords: ["Dog Grooming SvetLana", "in home dog grooming Mississauga", "mobile dog grooming Mississauga", "dog face shaping", "small dog grooming"],
    ogPhoto: "/images/og-photo.jpg",
  },
};
