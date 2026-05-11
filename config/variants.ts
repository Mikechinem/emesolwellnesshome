export const salesPageVariants = {
  v1: {
    heroType: "painkiller",
    headline:
      "When Painkillers, Balms & Hot Water No Longer Give You The Comfort You Need...",
    subheadline:
      "Bring home a simple wellness blower designed to soothe tired muscles, stiff joints, waist discomfort, back tension, and everyday body stress.",
    eyebrow: "For Nigerians tired of temporary body pain relief",
    cta: "Order Now — Pay When It Arrives",
    bullets: [
      "For waist and back discomfort after long sitting or standing",
      "For knee and joint stiffness that makes movement stressful",
      "For tired legs after market, work, travel, or house chores",
      "For people tired of using painkillers out of desperation",
    ],
    formType: "standard",
    offer: "homeBodyComfortKit",
  },

  v2: {
    heroType: "beforeAfter",
    headline: "Tried Everything For Body Pain And Still Feel Like Nothing Touches It?",
    subheadline:
      "A reusable home-use comfort device for people who want soothing warmth they can direct to the exact area disturbing them.",
    eyebrow: "For people who have tried almost every option",
    cta: "Reserve My Terahertz Blower",
    bullets: [
      "For those days when your body feels stiff all over",
      "For people tired of temporary comfort that disappears too fast",
      "For people who want something close by at home",
      "For movement, sleep, work, and daily comfort support",
    ],
    formType: "short",
    offer: "homeBodyComfortKit",
  },

  v3: {
    heroType: "videoDemo",
    headline: "Stop Letting Waist, Back & Knee Discomfort Control How You Move",
    subheadline:
      "Use the Terahertz Blower at home when your back, waist, knees, shoulders, neck, legs, or feet start disturbing you.",
    eyebrow: "For people who want body comfort at home",
    cta: "Get Mine Now",
    bullets: [
      "Easy to use at home",
      "Reusable comfort device",
      "WhatsApp usage guidance after purchase",
      "Nationwide delivery available",
    ],
    formType: "whatsappFirst",
    offer: "homeBodyComfortKit",
  },
} as const;

export type SalesPageVariantKey = keyof typeof salesPageVariants;
export type SalesPageVariant = (typeof salesPageVariants)[SalesPageVariantKey];
