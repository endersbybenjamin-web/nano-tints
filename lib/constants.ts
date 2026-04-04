export const COMPANY = {
  name: "Nano Tints",
  tagline: "Smart Adjustable Window Tint",
  description:
    "Upgrade your car windows with adjustable tint. Instantly switch between 5% and 70% shade for privacy, heat reduction, and UV protection — all in one smart, durable film.",
  shopUrl: "https://nanotints.com/collections/nanotint-smart-tint",
  contactUrl: "https://nanotints.com/pages/contact",
  trackingUrl: "https://nanotints.com/apps/17TRACK",
  promoCode: "NANO",
  promoDiscount: "10%",
} as const;

export const PRODUCTS = [
  {
    title: "NanoTint Gen II",
    subtitle: "Smart Blackout Tint",
    description: "Adjustable tint 5%-50%. Blocks 99% UV. Blocks 85% infrared heat. Patented Liquid Crystal Technology.",
    features: ["Adjustable Tint 5%-50%", "Blocks 99% UV", "Blocks 85% Infrared Heat", "Patented Liquid Crystal Technology"],
    image: "/images/product-gen2.jpg",
    rating: 4.81,
    reviews: 52,
    prices: [
      { variant: "2 Side Windows", price: 300, original: 600 },
      { variant: "4 Side Windows", price: 400, original: 900 },
      { variant: "1 Windshield", price: 400, original: 900 },
      { variant: "Full Car Set", price: 800, original: 1900 },
    ],
  },
  {
    title: "NanoTint Pro",
    subtitle: "Smart Blackout Tint",
    description: "Adjustable tint 2%-70%. Blocks 99% UV. Blocks 90% infrared heat. Patented SPD Technology.",
    features: ["Adjustable Tint 2%-70%", "Blocks 99% UV", "Blocks 90% Infrared Heat", "Patented SPD Technology"],
    image: "/images/product-pro.jpg",
    rating: 5.0,
    reviews: 17,
    prices: [
      { variant: "2 Side Windows", price: 900, original: 1800 },
      { variant: "4 Side Windows", price: 1600, original: 2400 },
      { variant: "1 Windshield", price: 1100, original: 2200 },
      { variant: "Full Car Set", price: 2900, original: 5500 },
    ],
  },
] as const;

export const REVIEWS = [
  { name: "Daniel S.", location: "Tampa, FL", text: "The tint adjusts perfectly. I can go dark for privacy and lighten up for night driving. Best upgrade I've made to my car.", rating: 5 },
  { name: "Tony R.", location: "Houston, TX", text: "Installed the Gen II on my truck. Blocks so much heat it's unbelievable. My AC barely has to work now. Worth every penny.", rating: 5 },
  { name: "Brian S.", location: "Los Angeles, CA", text: "I was skeptical about smart tint but this is the real deal. Crystal clear when I want it, blacked out when I don't. Amazing technology.", rating: 5 },
  { name: "Michael R.", location: "Austin, TX", text: "Got the Pro for my Tesla. The SPD technology is next level — smooth transitions and the UV blocking keeps my interior cool.", rating: 5 },
] as const;
