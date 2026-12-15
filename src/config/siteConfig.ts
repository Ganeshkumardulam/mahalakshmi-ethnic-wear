/**
 * Mahalakshmi Ethnic Wear — Central Site Configuration
 * Edit phone numbers, social links, map URL, brand colors, copy, and media paths here.
 *
 * MEDIA PLACEMENT GUIDE:
 * - Logo:        public/assets/logo.png (and .webp)
 * - Images:      public/assets/images/*
 * - Videos:      public/assets/videos/*.mp4 + *-poster.jpg / *-poster.webp
 */

export const siteConfig = {
  brand: {
    name: "MAHALAKSHMI",
    subName: "ETHNIC WEAR",
    fullName: "Mahalakshmi Ethnic Wear",
    tagline: "Your Boutique Akka",
    location: "Telangana, India",
    logo: "/assets/logo.webp",
    logoFallback: "/assets/logo.png",
    kidswearImage: "/assets/images/looks/kids-purple-portrait.webp",
  },

  colors: {
    wineDark: "#4A1028",
    wine: "#5C1A33",
    plum: "#2A1018",
    gold: "#D9B26F",
    goldHighlight: "#F3DFB8",
    cream: "#F8F3EC",
    paper: "#FFFDF9",
    ink: "#242020",
    muted: "#756C65",
  },

  contact: {
    whatsappNumber: "917075535652",
    whatsappDisplay: "+91 70755 35652",
    whatsappUrl: "https://wa.me/917075535652",
    instagramHandle: "@mahalakshmi_ethnicwear",
    instagramUrl: "https://www.instagram.com/mahalakshmi_ethnicwear/",
    mapsUrl: "https://goo.gl/maps/Hz5cuHv8JSH5ia1t9?g_st=ac",
    // Embedded Google Map search/query centered on Mahalakshmi Ethnic Wear, Telangana
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Mahalakshmi+Ethnic+Wear+Telangana+India&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },

  announcement: [
    "HANDWORK WITH HEART",
    "MADE TO YOUR DESIGN",
    "BULK ORDERS WELCOME",
  ],

  nav: {
    links: [
      { label: "Edits", href: "#collections" },
      { label: "Try the look", href: "#looks" },
      { label: "Kids", href: "#kids" },
      { label: "Reels", href: "#videos" },
      { label: "Our story", href: "#about" },
      { label: "Contact", href: "#enquire" },
    ],
    cta: { label: "Let’s create", href: "#enquire" },
  },

  hero: {
    eyebrow: "YOUR BOUTIQUE AKKA",
    headlineLine1: "Elegance Woven",
    headlineAccent: "in Tradition.",
    copy: "Mahalakshmi Ethnic Wear brings your ideas to life with custom sarees, Maggam embroidery, kurta sets and kidswear — made for your moments.",
    primaryCta: { label: "Explore Collection", href: "#collections" },
    secondaryCta: { label: "Tell us what you have in mind", href: "#enquire" },
    sideNoteTop: "YOUR BOUTIQUE AKKA",
    sideNoteBottom: "FOR EVERY OCCASION",
    scrollCue: "SCROLL TO DISCOVER",
    slides: [
      {
        id: "01",
        label: "SAREE DETAILS",
        title: "A saree made to shine.",
        video: "/assets/videos/botiqakka-blue-saree-720.mp4",
        videoHd: "/assets/videos/botiqakka-blue-saree-1080.mp4",
        heroVideo: "/assets/videos/botiqakka-blue-saree-loop.mp4",
        poster: "/assets/videos/botiqakka-blue-saree-poster.webp",
        posterFallback: "/assets/videos/botiqakka-blue-saree-poster.jpg",
        objectPosition: "center 28%",
      },
      {
        id: "02",
        label: "FROM OUR BOUTIQUE",
        title: "Made for your special moments.",
        video: "/assets/videos/boutique-akka-moment-720.mp4",
        videoHd: "/assets/videos/boutique-akka-moment-1080.mp4",
        heroVideo: "/assets/videos/boutique-akka-moment-loop.mp4",
        poster: "/assets/videos/boutique-akka-moment-poster.webp",
        posterFallback: "/assets/videos/boutique-akka-moment-poster.jpg",
        objectPosition: "center 24%",
      },
      {
        id: "03",
        label: "MEET YOUR BOUTIQUE AKKA",
        title: "Custom style, your way.",
        video: "/assets/videos/boutique-akka-style-720.mp4",
        videoHd: "/assets/videos/boutique-akka-style-1080.mp4",
        heroVideo: "/assets/videos/boutique-akka-style-loop.mp4",
        poster: "/assets/videos/boutique-akka-style-poster.webp",
        posterFallback: "/assets/videos/boutique-akka-style-poster.jpg",
        objectPosition: "center 25%",
      },
      {
        id: "04",
        label: "LITTLE CELEBRATIONS",
        title: "Little looks, big celebrations.",
        video: "/assets/videos/dilrudha-edit-720.mp4",
        videoHd: "/assets/videos/dilrudha-edit-1080.mp4",
        heroVideo: "/assets/videos/dilrudha-edit-loop.mp4",
        poster: "/assets/videos/dilrudha-edit-poster.webp",
        posterFallback: "/assets/videos/dilrudha-edit-poster.jpg",
        objectPosition: "center 24%",
      },
    ],
  },

  about: {
    verticalLabel: "A LITTLE ABOUT US",
    eyebrow: "YOUR BOUTIQUE AKKA",
    titleBefore: "Tradition, with",
    titleAccent: "your touch.",
    copy: "We’re the familiar Boutique Akka our Instagram family knows — here to listen to your ideas, help shape your design and make an outfit that feels like you.",
    cta: { label: "Let’s make something together", href: "#enquire" },
    cards: [
      {
        src: "/assets/videos/boutique-akka-style-poster.webp",
        alt: "Your Boutique Akka inside Mahalakshmi Ethnic Wear",
        caption: "Thoughtful styling, tailored one-on-one",
      },
      {
        src: "/assets/videos/botiqakka-blue-saree-poster.webp",
        alt: "Richly woven festive saree crafted by Mahalakshmi Ethnic Wear",
        caption: "Handpicked drapes & heirloom Maggam detail",
      },
    ],
  },

  collections: {
    eyebrow: "MADE TO FEEL LIKE YOU",
    titleLine1: "Find your feeling.",
    titleAccent: "Find your fit.",
    aside: "Custom designs, thoughtful details\nand a little help from your Boutique Akka.",
    footNote: "YOUR IDEA IS ALWAYS WELCOME",
    footCta: { label: "Ask about a custom design", href: "#enquire" },
    items: [
      {
        number: "01 / SAREES",
        subtitle: "FOR THE MOMENT",
        title: "Sarees",
        interest: "Custom saree",
        href: "#enquire",
        image: "/assets/videos/botiqakka-blue-saree-poster.webp",
        alt: "A model in a richly detailed festive saree",
        objectPosition: "center 32%",
      },
      {
        number: "02 / HANDWORK",
        subtitle: "DETAILS THAT DAZZLE",
        title: "Maggam & embroidery",
        interest: "Maggam / embroidery work",
        href: "#enquire",
        image: "/assets/videos/boutique-akka-style-poster.webp",
        alt: "Mahalakshmi Ethnic Wear boutique and handwork showcase",
        objectPosition: "center 28%",
      },
      {
        number: "03 / WOMEN’S WEAR",
        subtitle: "EVERYDAY, ELEVATED",
        title: "Kurta sets",
        interest: "Kurta set",
        href: "#enquire",
        image: "/assets/videos/boutique-akka-moment-poster.webp",
        alt: "A festive ethnic kurta outfit in bright pink",
        objectPosition: "center 24%",
      },
      {
        number: "04 / KIDS",
        subtitle: "MADE FOR LITTLE JOY",
        title: "Kidswear",
        interest: "Kidswear",
        href: "#kids",
        image: "/assets/images/looks/kids-purple-portrait.webp",
        alt: "Child wearing a purple and silver festive ethnic outfit",
        objectPosition: "center 28%",
      },
    ],
  },

  kids: {
    eyebrow: "LITTLE MOMENTS, BEAUTIFULLY DRESSED",
    titleLine1: "Made for their",
    titleAccent: "big little days.",
    copy: "From family celebrations to the first twirl on the dance floor, we create kidswear that feels special and comfortable for their moment.",
    cta: { label: "Explore Kids Collection", href: "#enquire", interest: "Kidswear" },
    note: "CUSTOM MADE WITH CARE · SIZES AND DESIGNS BY ENQUIRY",
    image: "/assets/images/looks/kids-purple-portrait.webp",
    alt: "A child in a custom purple and silver festive outfit",
  },

  craft: {
    eyebrow: "ROOTED IN TRADITION, MADE FOR YOU",
    titleLine1: "Every stitch",
    titleAccent: "has a story.",
    copy: "At Mahalakshmi Ethnic Wear, craftsmanship begins with listening. Bring a sketch, a reference or just an idea; your Boutique Akka will help shape it into something made for your occasion.",
    imageCaption: "A CLOSER LOOK AT THE CRAFT",
    sealText: "MADE BY HAND • BOUTIQUE AKKA • ",
    cta: { label: "Start a conversation", href: "#enquire" },
    image: "/assets/videos/boutique-akka-moment-poster.webp",
    video: "/assets/videos/boutique-akka-moment-720.mp4",
        videoHd: "/assets/videos/boutique-akka-moment-1080.mp4",
    steps: [
      {
        number: "01",
        title: "YOU BRING THE IDEA",
        description: "Share a photo, a sketch, or just a feeling.",
      },
      {
        number: "02",
        title: "WE MAKE IT YOURS",
        description: "We’ll talk through the details and possibilities.",
      },
      {
        number: "03",
        title: "MADE WITH CARE",
        description: "Your piece is crafted for your occasion.",
      },
    ],
  },

  videos: {
    eyebrow: "A LITTLE SOMETHING FROM YOUR BOUTIQUE AKKA",
    titleLine1: "See the details.",
    titleAccent: "Feel the moment.",
    copy: "Our Instagram family knows us as their Boutique Akka. Watch a few favorites right here, and tell us what you’d love us to create.",
    items: [
      {
        id: "01",
        tag: "01 / SAREE DETAILS",
        title: "A saree made to shine.",
        video: "/assets/videos/botiqakka-blue-saree-720.mp4",
        videoHd: "/assets/videos/botiqakka-blue-saree-1080.mp4",
        poster: "/assets/videos/botiqakka-blue-saree-poster.webp",
        interest: "Custom saree",
      },
      {
        id: "02",
        tag: "02 / MEET YOUR BOUTIQUE AKKA",
        title: "Custom style, your way.",
        video: "/assets/videos/boutique-akka-style-720.mp4",
        videoHd: "/assets/videos/boutique-akka-style-1080.mp4",
        poster: "/assets/videos/boutique-akka-style-poster.webp",
        interest: "Maggam / embroidery work",
      },
      {
        id: "03",
        tag: "03 / LITTLE CELEBRATIONS",
        title: "Little looks, big celebrations.",
        video: "/assets/videos/dilrudha-edit-720.mp4",
        videoHd: "/assets/videos/dilrudha-edit-1080.mp4",
        poster: "/assets/videos/dilrudha-edit-poster.webp",
        interest: "Kidswear",
      },
      {
        id: "04",
        tag: "04 / FROM OUR BOUTIQUE",
        title: "Made for your special moments.",
        video: "/assets/videos/boutique-akka-moment-720.mp4",
        videoHd: "/assets/videos/boutique-akka-moment-1080.mp4",
        poster: "/assets/videos/boutique-akka-moment-poster.webp",
        interest: "Kurta set",
      },
    ],
  },

  why: {
    eyebrow: "A LITTLE MORE PERSONAL",
    titleLine1: "Why your Boutique Akka?",
    titleAccent: "Because your story matters.",
    cards: [
      {
        number: "01",
        statValue: 100,
        statSuffix: "%",
        statLabel: "TAILORED TO YOUR IDEA",
        title: "Your idea leads",
        description:
          "We customise all types of designs and work with you to shape the details.",
      },
      {
        number: "02",
        statValue: 1,
        statSuffix: "–on–1",
        statLabel: "ARTISAN HANDWORK",
        title: "Crafted with care",
        description:
          "Maggam embroidery and thoughtful finishing make each piece feel personal.",
      },
      {
        number: "03",
        statValue: 4,
        statSuffix: "+",
        statLabel: "CATEGORIES FOR EVERY AGE",
        title: "For all your people",
        description:
          "Sarees, kurta sets, kidswear and bulk orders for your family celebrations.",
      },
    ],
  },

  marqueeBand: [
    "Custom designs",
    "Made for your moments",
    "Your Boutique Akka",
    "Custom designs",
    "Made for your moments",
    "Your Boutique Akka",
  ],

  bulk: {
    eyebrow: "CELEBRATE TOGETHER",
    titleLine1: "Something special",
    titleAccent: "for the whole family.",
    copy: "Planning a wedding, a family celebration, or a group order? We welcome bulk enquiries and are happy to discuss custom designs at reasonable prices.",
    cta: { label: "Ask about a bulk order", href: "#enquire", interest: "Bulk order" },
  },

  enquire: {
    eyebrow: "YOUR NEXT FAVOURITE STARTS HERE",
    titleLine1: "Tell us what",
    titleAccent: "you’re dreaming of.",
    lead: "A quick note is all it takes. Share as much or as little as you like, and we’ll continue the conversation on WhatsApp.",
    formHeadingLeft: "LET’S GET TO KNOW YOUR IDEA",
    formHeadingRight: "ALL FIELDS OPTIONAL",
    submitLabel: "Continue on WhatsApp",
    note: "Your message opens in WhatsApp so you can review and send it. Nothing is submitted or stored on this website.",
    interests: [
      "Custom saree",
      "Lehenga",
      "Dress materials",
      "Maggam / embroidery work",
      "Custom stitching",
      "Kurta set",
      "Kidswear",
      "Bulk order",
      "Something else",
    ],
  },

  visit: {
    eyebrow: "COME SAY HELLO",
    titleLine1: "We’d love to",
    titleAccent: "meet you.",
    copy: "Prefer to talk in person? Find us at our store, or message us first and we’ll help you plan your visit.",
    ctaLabel: "Get directions",
    mapLabel: "OPEN IN GOOGLE MAPS",
  },

  footer: {
    taglineLine1: "Your Boutique Akka.",
    taglineLine2: "Tradition in every thread.",
    copyright: "MAHALAKSHMI ETHNIC WEAR",
  },
} as const;

export type SiteConfig = typeof siteConfig;
