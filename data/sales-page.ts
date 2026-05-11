export type PackageOption = {
  id: string;
  name: string;
  price: string;
  note: string;
};

export type FAQItem = {
  question: string;
  answer: string;
};

export const packages: PackageOption[] = [
  {
    id: "single",
    name: "1 Terahertz Blower",
    price: "₦180,000",
    note: "Best for personal use or one elderly parent",
  },
  {
    id: "double",
    name: "2 Terahertz Blowers",
    price: "₦350,000",
    note: "Best for couples, siblings, or buying for both parents",
  },
  {
    id: "family",
    name: "3 Terahertz Blowers",
    price: "₦520,000",
    note: "Best for family use or multiple homes",
  },
];

export const salesPageData = {
  trustBadges: [
    "WhatsApp Confirmation",
    "Nationwide Delivery",
    "Pay On Delivery Where Available",
    "Faulty Product Replacement Support",
  ],

  heroBullets: [
    "Use at home for waist, back, knee, shoulder, neck, leg, and foot discomfort",
    "Designed for soothing warmth, muscle relaxation, and body comfort",
    "Comes with free Pain-Area Usage Guide and 7-Day Guided Use Plan",
    "Includes WhatsApp setup support after purchase",
  ],

  painBullets: [
    "You are tired of spending money on relief that does not last.",
    "You are tired of taking tablets out of desperation.",
    "You are tired of acting fine when your body is not fine.",
    "You are tired of cancelling plans because your waist, back, knees, or legs are disturbing you.",
    "You are tired of depending on someone else before you can feel a little comfort.",
    "You are tired of feeling like your body is now controlling your life.",
  ],

  hiddenCosts: [
    {
      title: "It steals your sleep",
      text: "You lie down tired, but your waist, back, knees, or legs keep reminding you they are still there.",
    },
    {
      title: "It slows your movement",
      text: "Simple things like bending, climbing stairs, standing, sitting, or walking begin to feel like a negotiation.",
    },
    {
      title: "It affects your work",
      text: "Whether you trade, sit in an office, drive, or run a business, pain can reduce your energy and focus.",
    },
    {
      title: "It attacks your peace",
      text: "You start fearing what your body will do next instead of moving freely through your day.",
    },
  ],

  alternatives: [
    {
      name: "Painkillers",
      problem:
        "May give temporary relief, but many people do not want to keep depending on drugs every time discomfort starts.",
    },
    {
      name: "Balms and rubs",
      problem:
        "Can feel good on the surface, but they finish quickly and may not give the deeper soothing comfort you want.",
    },
    {
      name: "Massage",
      problem:
        "Can help, but you need someone else, and the cost keeps adding up.",
    },
    {
      name: "Hot water or heat pads",
      problem:
        "Can be useful, but not always convenient, targeted, or strong enough for everyone.",
    },
  ],

  bodyAreas: [
  {
    area: "Waist",
    icon: "waist",
    use: "For waist discomfort after standing, sitting, chores, or daily stress.",
  },
  {
    area: "Back",
    icon: "back",
    use: "For back tension and tiredness after long workdays.",
  },
  {
    area: "Knees",
    icon: "knee",
    use: "For knee stiffness that makes walking or climbing stairs stressful.",
  },
  {
    area: "Shoulders",
    icon: "shoulder",
    use: "For shoulder tension after work, carrying load, or daily stress.",
  },
  {
    area: "Neck",
    icon: "neck",
    use: "For neck tightness from sitting, phone use, or long work hours.",
  },
  {
    area: "Legs",
    icon: "leg",
    use: "For tired legs after market, shop, travel, or standing.",
  },
  {
    area: "Feet",
    icon: "foot",
    use: "For foot tiredness and discomfort after long movement.",
  },
  {
    area: "Arms",
    icon: "arm",
    use: "For tired arms after work, chores, or physical activity.",
  },
],

  buyerTypes: [
  {
    title: "Busy Workers",
    imageLabel: "Busy worker use-case image",
    problem:
      "Long sitting, standing, or office stress can leave the waist, neck, shoulders, and back feeling tense.",
    help: "Use it at home to direct soothing warmth to tired areas.",
  },
  {
    title: "Traders & Shop Owners",
    imageLabel: "Trader or shop owner use-case image",
    problem:
      "Market and shop hours can leave the legs, knees, waist, and feet feeling heavy.",
    help: "Use it after work as part of your evening body-comfort routine.",
  },
  {
    title: "Mothers & Home Managers",
    imageLabel: "Mother or home manager use-case image",
    problem:
      "You still have to cook, clean, care for people, and move around even when your body is disturbing you.",
    help: "Bring soothing comfort closer instead of waiting until the pain becomes unbearable.",
  },
  {
    title: "Elderly Parents",
    imageLabel: "Elderly parent use-case image",
    problem:
      "Stiffness and body discomfort can make movement feel stressful for mum, dad, or an elderly relative.",
    help: "A thoughtful home wellness gift they can use carefully with guidance.",
  },
  {
    title: "Drivers & Riders",
    imageLabel: "Driver or rider use-case image",
    problem:
      "Long hours on the road can leave the waist and lower back uncomfortable.",
    help: "Use it at home after the day’s work to support relaxation and comfort.",
  },
  {
    title: "People Tired Of Drugs",
    imageLabel: "Non-drug comfort option use-case image",
    problem:
      "You do not want to keep swallowing tablets every time your body starts disturbing you.",
    help: "A non-drug comfort option you can keep at home.",
  },
],
  benefits: [
    {
      title: "Helps Relax Tired Muscles",
      text: "Use it around areas that feel tight, tired, or stressed after work, standing, sitting, or daily activity.",
    },
    {
      title: "Supports Comfort Around Stiff Areas",
      text: "If your body feels stiff when you wake up or after sitting too long, the soothing warmth can help you unwind.",
    },
    {
      title: "Gives You A Home-Use Comfort Option",
      text: "You do not have to wait for massage, boil water, or depend only on tablets every time discomfort starts.",
    },
    {
      title: "Targets The Exact Area Disturbing You",
      text: "Waist, back, knees, shoulders, neck, legs, feet, and arms.",
    },
  ],

  offerItems: [
    {
      title: "1 Terahertz Blower",
      text: "A home-use wellness blower for soothing warmth and body comfort.",
    },
    {
      title: "Free Pain-Area Usage Guide",
      text: "A simple guide showing common body areas and how to use the device safely around them.",
    },
    {
      title: "7-Day Guided Use Plan",
      text: "A simple routine to help you start using the device correctly instead of guessing.",
    },
    {
      title: "WhatsApp Setup Support",
      text: "Our support team helps you understand how to use it after purchase.",
    },
    {
      title: "Nationwide Delivery",
      text: "Delivery support across Nigeria.",
    },
    {
      title: "Faulty Product Replacement Support",
      text: "If it arrives faulty or damaged, contact support within the stated period.",
    },
    {
      title: "Pay On Delivery Where Available",
      text: "Available in selected locations after order confirmation.",
    },
  ],

  testimonials: [
    {
      name: "Madam T.",
      location: "Lagos",
      text: "I bought it because my waist and knees disturb me after standing for long hours. I like that I can use it at home in the evening.",
    },
    {
      name: "Mrs. N.",
      location: "Port Harcourt",
      text: "I got it for my mum. She uses it on her waist and legs when she wants soothing warmth.",
    },
    {
      name: "Mr. K.",
      location: "Abuja",
      text: "The support team explained how to use it and confirmed everything before delivery. That gave me confidence.",
    },
  ],

  objections: [
    {
      question: "What if I have tried many things before?",
      answer:
        "That is exactly why this offer includes a usage guide and WhatsApp support. We do not want you guessing. We want you to understand how to use it properly for the area disturbing you.",
    },
    {
      question: "Is it a drug?",
      answer:
        "No. It is not a drug. It is a home-use wellness comfort device.",
    },
    {
      question: "Will it cure my pain permanently?",
      answer:
        "We do not position it as a miracle cure. It is designed for soothing warmth, muscle relaxation, stiffness comfort, and body comfort support. If you have serious or worsening pain, speak with a qualified health professional.",
    },
    {
      question: "Is it safe for elderly people?",
      answer:
        "Many people buy wellness devices like this for elderly parents. It should be used carefully according to the guide. If the person has a serious medical condition, they should ask a health professional before use.",
    },
    {
      question: "Why should I buy from you?",
      answer:
        "Because you are not just getting the device. You are getting the device, usage guide, 7-day guided use plan, WhatsApp support, delivery confirmation, and faulty product replacement support.",
    },
  ],

  faqs: [
    {
      question: "What is the Terahertz Blower used for?",
      answer:
        "It is a home-use wellness device designed to deliver soothing warmth around areas like the waist, back, knees, shoulders, neck, legs, feet, and arms.",
    },
    {
      question: "Does it replace hospital treatment?",
      answer:
        "No. It does not replace medical treatment. If you have serious, worsening, or unexplained pain, speak with a qualified health professional.",
    },
    {
      question: "Can I use it every day?",
      answer:
        "Follow the usage guide provided with your order. Start gently and use it as directed.",
    },
    {
      question: "Can elderly people use it?",
      answer:
        "Yes, but they should use it carefully and follow the usage guide. If they have a serious health condition, they should speak with a health professional first.",
    },
    {
      question: "Where do you deliver?",
      answer: "We deliver across Nigeria.",
    },
    {
      question: "Can I pay on delivery?",
      answer:
        "Pay on delivery may be available in selected locations. Our support team will confirm after you place your order.",
    },
    {
      question: "What happens after I order?",
      answer:
        "Our team will contact you on WhatsApp or phone to confirm your order, delivery address, and payment option.",
    },
    {
      question: "What if the product arrives faulty?",
      answer:
        "You are covered by our faulty product replacement support within the stated guarantee period.",
    },
  ],
};