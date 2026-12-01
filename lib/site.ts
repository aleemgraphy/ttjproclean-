export const site = {
  name: "ttj neat pro",
  displayName: "TTJ Neat Pro",
  legalName: "TTJ Neat Pro LLC",
  tagline: "Where cleaning meets care.",
  description:
    "Thoughtful, eco-friendly home and office cleaning in Bellevue, Seattle, and the Eastside. Background-checked cleaners, plant-based products, and a 100% happiness promise.",
  phone: "(425) 247-5341",
  phoneHref: "tel:+14252475341",
  email: "ttjpro26@gmail.com",
  emailHref: "mailto:ttjpro26@gmail.com",
  hours: "Mon–Fri, 8am–5pm",
  hoursExtended: "Saturday visits by request",
  street: "5900 119th Avenue SE",
  city: "Bellevue",
  state: "WA",
  postalCode: "98006",
  address: "5900 119th Avenue SE, Bellevue, WA 98006",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=5900+119th+Avenue+SE+Bellevue+WA+98006",
  serviceArea: "Bellevue, Seattle & the Eastside",
  url: "https://ttjneatpro.com",
  rating: "4.9",
  reviewCount: 186,
  neighborhoods: [
    "Bellevue",
    "Kirkland",
    "Redmond",
    "Mercer Island",
    "Newcastle",
    "Ballard",
    "Fremont",
    "Queen Anne",
    "Magnolia",
    "Capitol Hill",
    "Wallingford",
    "Green Lake",
    "West Seattle",
    "Madison Valley",
    "Madrona",
    "Ravenna",
    "Laurelhurst",
    "Beacon Hill",
  ],
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Green living", href: "/green-living" },
    { label: "Contact", href: "/contact" },
  ],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Facebook", href: "https://www.facebook.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
  ],
};

export type ServiceIcon =
  | "home"
  | "sparkles"
  | "move"
  | "key"
  | "building"
  | "bath";

export type Service = {
  slug: string;
  name: string;
  navName: string;
  eyebrow: string;
  tagline: string;
  description: string;
  longDescription: string;
  startingPrice: string;
  priceNote: string;
  image: string;
  imageAlt: string;
  icon: ServiceIcon;
  tint: "mint" | "ice" | "sky" | "aqua";
  badge?: string;
  bestFor: string;
  cadence: string;
  duration: string;
  includes: string[];
  extras: string[];
  perfectFor: { title: string; description: string }[];
  goodToKnow: string[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: "home-cleaning",
    name: "Home cleaning",
    navName: "Home cleaning",
    eyebrow: "Recurring care",
    tagline: "A fresh, feel-good reset—every week, every other week, or monthly.",
    description:
      "Keep your home consistently clean with a thoughtful maintenance clean built around the way you live.",
    longDescription:
      "Our most-loved service is designed to take “clean the house” off your list for good. We follow a detailed room-by-room checklist, bring everything we need, and learn the little things that make your home feel cared for—from the way you like your pillows to the spots the kids always seem to find.",
    startingPrice: "$139",
    priceNote: "Starting price for a 1 bed / 1 bath home",
    image: "/images/clean-kitchen.jpg",
    imageAlt:
      "A bright, spotless kitchen with white cabinetry and a large island",
    icon: "home",
    tint: "mint",
    badge: "Most booked",
    bestFor: "Busy households, professionals, families, and anyone who would rather spend Saturday elsewhere.",
    cadence: "Weekly, biweekly, or every 4 weeks",
    duration: "2–4 hours per visit",
    includes: [
      "Kitchen wipe-down: counters, cabinet fronts, stovetop, microwave, and exterior of appliances",
      "Bathrooms: toilets, tubs, showers, sinks, mirrors, and fixtures",
      "Dusting of primary surfaces, decor, and accessible shelving",
      "Vacuuming of floors, rugs, and upholstery tops",
      "Mopping of hard floors and spot-cleaning high-traffic edges",
      "Trash removal and fresh liners in kitchens and baths",
      "Making beds and a light tidy of everyday surfaces",
      "Interior glass and mirrors polished to a streak-free finish",
    ],
    extras: [
      "Interior oven",
      "Interior fridge",
      "Interior windows",
      "Laundry & linen changes",
      "Inside cabinets",
      "Balcony or patio refresh",
    ],
    perfectFor: [
      {
        title: "Real life, handled",
        description:
          "Toys, pet hair, crumbs, and the daily trail of a lived-in home are all part of the job.",
      },
      {
        title: "Your rhythm",
        description:
          "Choose a cadence that fits. We keep the same care notes on file so every visit feels familiar.",
      },
      {
        title: "One less thing",
        description:
          "Come home to calm, not a to-do list. We handle the details and leave the evening to you.",
      },
    ],
    goodToKnow: [
      "A one-time deep clean is recommended before starting a recurring plan.",
      "Please remove personal clutter and secure pets before we arrive.",
      "You can skip rooms or add extras at any time—just let us know 48 hours ahead.",
    ],
    faqs: [
      {
        question: "Do I need a deep clean first?",
        answer:
          "For most homes, yes. A deep clean brings everything up to a maintained baseline. After that, your recurring home clean is faster and more consistent. If your home is already professionally maintained, we can start with a standard clean.",
      },
      {
        question: "Can I customize the checklist?",
        answer:
          "Absolutely. Tell us what matters most—or what to skip—and we’ll add it to your home notes. Changes are easiest with at least 48 hours’ notice.",
      },
      {
        question: "Do you use my cleaning products?",
        answer:
          "We bring our own plant-based kit so we can guarantee a consistent, safe clean. If you have a product sensitivity or a surface that needs special care, please tell us before your visit.",
      },
    ],
  },
  {
    slug: "deep-cleaning",
    name: "Deep cleaning",
    navName: "Deep cleaning",
    eyebrow: "The full reset",
    tagline: "A room-by-room reset for the places daily cleaning forgets.",
    description:
      "Our most thorough one-time clean. We get into the corners, edges, and buildup for a true fresh start.",
    longDescription:
      "A TTJ deep clean is a slow, intentional top-to-bottom reset. We go beyond surface cleaning to tackle soap scum, greasy edges, dusty baseboards, grimy grout, and all those small areas that make a room feel less than fresh. It’s the ideal first visit or seasonal refresh.",
    startingPrice: "$249",
    priceNote: "Starting price for a 1 bed / 1 bath home",
    image: "/images/deep-clean.jpg",
    imageAlt:
      "A cleaner in gloves polishing a bathroom mirror with care",
    icon: "sparkles",
    tint: "aqua",
    badge: "Most thorough",
    bestFor: "Spring resets, first-time clients, homes that haven’t been professionally cleaned recently, and seasonal refreshes.",
    cadence: "One-time or seasonal",
    duration: "4–7 hours",
    includes: [
      "Everything in our home cleaning checklist, with extra time and detail",
      "Baseboards, door frames, doors, and light-switch plates hand-wiped",
      "Tile, grout, and soap scum treated and scrubbed",
      "Shower glass, tracks, and shower curtain rods cleaned",
      "Cabinet fronts, range hood exterior, and kitchen edges degreased",
      "High-touch areas and accessible vents dusted",
      "Wall spot-cleaning and careful hand-wiping of ledges",
      "Floors detailed around edges, corners, and under accessible furniture",
    ],
    extras: [
      "Interior oven",
      "Interior fridge",
      "Interior windows",
      "Inside cabinets",
      "Laundry & linen changes",
      "Garage or utility room refresh",
    ],
    perfectFor: [
      {
        title: "A fresh start",
        description:
          "The best first step before recurring care—we build a clean baseline so future visits stay easy.",
      },
      {
        title: "Host-ready",
        description:
          "Pre-holiday, pre-party, or pre-in-laws. We focus on the rooms your guests will notice most.",
      },
      {
        title: "Those forgotten spots",
        description:
          "Vents, baseboards, grout, and ledges get the attention they’ve been missing.",
      },
    ],
    goodToKnow: [
      "Deep cleans are priced on the size and current condition of your home.",
      "Homes that haven’t been cleaned in a year or more may need a second visit.",
      "We don’t clean biohazards, pet waste, or exterior windows.",
    ],
    faqs: [
      {
        question: "How is a deep clean different from a regular clean?",
        answer:
          "A deep clean includes the standard clean plus the slower, detailed work: baseboards, grout, shower tracks, degreasing, wall spot-cleaning, and extra attention around edges. A standard clean maintains an already-clean home.",
      },
      {
        question: "Will one deep clean be enough?",
        answer:
          "For most homes, yes. If your home has significant buildup or hasn’t been professionally cleaned in over a year, we may recommend a second visit to bring it fully to our maintained baseline.",
      },
      {
        question: "Can I book a deep clean before I move in?",
        answer:
          "Yes—and it’s one of our favorite times to clean. Choose our move-in / move-out service instead so we can also clean inside cabinets and the fridge.",
      },
    ],
  },
  {
    slug: "move-in-move-out",
    name: "Move-in / move-out",
    navName: "Move-in / move-out",
    eyebrow: "A clean slate",
    tagline: "Hand over the keys—or settle in—without a speck of old-home dust.",
    description:
      "A detailed, empty-home clean that gets every cabinet, corner, and appliance ready for the next chapter.",
    longDescription:
      "Moving is a lot. Cleaning should not be the thing that keeps your deposit—or your first night—hostage. Our move clean covers everything in a deep clean plus the inside details: cabinets, drawers, fridge, and more. It’s the best way to start fresh in a new space or leave your old one beautifully.",
    startingPrice: "$329",
    priceNote: "Starting price for an empty 1 bed / 1 bath home",
    image: "/images/home-clean.jpg",
    imageAlt:
      "A woman carrying a cleaning caddy and broom up a bright staircase",
    icon: "move",
    tint: "ice",
    badge: "Deposit-friendly",
    bestFor: "Renters, buyers, sellers, and anyone whose moving checklist deserves one less box to tick.",
    cadence: "One-time",
    duration: "4–8 hours",
    includes: [
      "Everything in our deep cleaning checklist",
      "Inside all kitchen cabinets and drawers, wiped clean",
      "Inside all bathroom cabinets and drawers, wiped clean",
      "Interior of the refrigerator cleaned",
      "Closets, ledges, and empty shelving hand-wiped",
      "Baseboards, door frames, doors, and switch plates",
      "Vacuuming and mopping of all accessible floors",
      "Final walk-through to catch anything we missed",
    ],
    extras: [
      "Interior oven",
      "Inside freezer",
      "Interior windows",
      "Light fixtures and vent covers",
      "Balcony or patio",
      "Garage sweep-out",
    ],
    perfectFor: [
      {
        title: "Sellers & landlords",
        description:
          "A clean, fresh-smelling home shows better and makes handover feel effortless.",
      },
      {
        title: "New homeowners",
        description:
          "Start your next chapter on a truly clean slate—not someone else’s dust.",
      },
      {
        title: "Renters",
        description:
          "Leave the place as you found it (or better) and take the stress out of your final walk-through.",
      },
    ],
    goodToKnow: [
      "The home should be empty and utilities on for the best result.",
      "Cabinets and the fridge should be emptied before we arrive.",
      "Defrost the freezer and run the oven’s self-clean cycle beforehand if you’d like those interiors cleaned.",
    ],
    faqs: [
      {
        question: "Do you clean inside cabinets and the fridge?",
        answer:
          "Yes. Our move-in / move-out service includes wiping out kitchen and bathroom cabinets and the interior of the fridge when they’re empty.",
      },
      {
        question: "Does the home need to be empty?",
        answer:
          "Yes—or as close as possible. Empty homes let us clean edges, floors, and interiors safely and thoroughly. The quoted time does not include moving personal items.",
      },
      {
        question: "Can you clean both my old and new home?",
        answer:
          "We’d love to. Book two visits—or, if the timing allows, one move-out clean and one move-in clean on the same day. We’ll coordinate the details with you.",
      },
    ],
  },
  {
    slug: "vacation-rental",
    name: "Vacation rental turns",
    navName: "Vacation rental",
    eyebrow: "Guest-ready",
    tagline: "Five-star turnovers for your five-star reviews.",
    description:
      "Reliable, detail-obsessed cleans between guests—so every arrival feels like the first.",
    longDescription:
      "Guests notice the little things: a perfectly made bed, a clean coffee pot, a bathroom that smells fresh. Our rental turns treat your listing like a home, not a checklist. We can handle linens, restocking, staging, and a quick condition report between stays.",
    startingPrice: "$159",
    priceNote: "Starting price for a studio or one-bedroom rental",
    image: "/images/clean-bedroom.jpg",
    imageAlt:
      "A serene, sunlight-filled bedroom with crisp bedding and warm wood accents",
    icon: "key",
    tint: "sky",
    bestFor: "Airbnb, VRBO, and short-stay hosts who care about review scores and repeat guests.",
    cadence: "Per turnover or recurring",
    duration: "1.5–4 hours",
    includes: [
      "Full kitchen and bathroom clean between guests",
      "Fresh bed linens and bathroom towel setup",
      "Floors vacuumed, swept, and mopped",
      "High-touch points sanitized: remotes, handles, switches, and shared items",
      "Coffee station, paper goods, and guest amenities restocked",
      "Staging reset inspired by your listing photos",
      "Dishwasher run, trash removed, and linens laundered when supplies are on site",
      "Quick condition report for anything broken or running low",
    ],
    extras: [
      "Same-day turnaround",
      "Guest laundry service",
      "Welcome staging",
      "Outdoor patio refresh",
      "Supply inventory management",
      "Deep-clean add-ons between busy seasons",
    ],
    perfectFor: [
      {
        title: "Guest-ready every time",
        description:
          "A consistent reset that follows your listing’s exact setup, from throw pillows to fold patterns.",
      },
      {
        title: "Reviews that shine",
        description:
          "The details guests mention in reviews: freshness, cleanliness, and thoughtful little touches.",
      },
      {
        title: "Less admin",
        description:
          "A reliable turnaround partner for those back-to-back bookings and late checkouts.",
      },
    ],
    goodToKnow: [
      "We can manage linens if a washer and dryer are available on site.",
      "Guest supplies should be stocked or provided with clear restock instructions.",
      "Same-day changes are possible depending on route availability.",
    ],
    faqs: [
      {
        question: "Can you handle back-to-back bookings?",
        answer:
          "Often, yes. Send us your calendar and check-out times and we’ll confirm same-day availability. A little lead time helps us plan the cleanest route.",
      },
      {
        question: "Do you provide linens and supplies?",
        answer:
          "We can launder and stage linens you keep on site. Guest consumables and specialty products are typically owner-supplied; we can restock and inventory them for you.",
      },
      {
        question: "Do you take photos between stays?",
        answer:
          "A quick condition check is included with every turnover. If you’d like photos or a more detailed report, that can be added to your service.",
      },
    ],
  },
  {
    slug: "office-cleaning",
    name: "Office & commercial",
    navName: "Office & commercial",
    eyebrow: "Workplace care",
    tagline: "A thoughtfully clean office changes the whole workday.",
    description:
      "Dependable recurring cleaning for studios, offices, and small commercial spaces—with flexible after-hours scheduling.",
    longDescription:
      "A clean workplace says a lot about how a business cares for its people. TTJ Neat Pro provides recurring cleaning for offices, studios, and boutique commercial spaces. We create a scope around your space, your hours, and the way your team actually works.",
    startingPrice: "Custom",
    priceNote: "Tailored quote after a quick walkthrough",
    image: "/images/clean-office.jpg",
    imageAlt:
      "A modern office with a long collaboration table, soft seating, and greenery",
    icon: "building",
    tint: "mint",
    bestFor: "Creative studios, professional offices, clinics, and small teams that want a reliable clean without the full-time overhead.",
    cadence: "Weekly, biweekly, or custom",
    duration: "Scoped to your space",
    includes: [
      "Workstations, shared desks, and communal tables dusted and wiped",
      "Kitchen and breakroom counters, sinks, and exteriors cleaned",
      "Restrooms cleaned, sanitized, and restocked",
      "Floors vacuumed, swept, and mopped",
      "Trash and recycling emptied with fresh liners",
      "Glass entry points, interior windows, and high-touch surfaces",
      "Reception and meeting-room reset",
      "Custom checklist and after-hours access coordination",
    ],
    extras: [
      "Appliance interiors",
      "Fridge and microwave clean-out",
      "Event or post-event reset",
      "Quarterly deep clean",
      "Window blinds dusting",
      "Day porter services",
    ],
    perfectFor: [
      {
        title: "Small teams",
        description:
          "A clean office without hiring, training, or managing a dedicated in-house cleaner.",
      },
      {
        title: "Your best impression",
        description:
          "Partners and clients notice a fresh lobby, a sparkling breakroom, and spotless restrooms.",
      },
      {
        title: "After hours",
        description:
          "We work around your team’s schedule so cleaning never interrupts the work that pays the bills.",
      },
    ],
    goodToKnow: [
      "Commercial service begins with a short walkthrough so we can build an accurate scope.",
      "We coordinate key or building access with your office manager.",
      "Monthly invoicing and priority scheduling are available for recurring clients.",
    ],
    faqs: [
      {
        question: "Do you clean after business hours?",
        answer:
          "Yes, we can schedule evening cleans and coordinate secure entry with your building manager or office lead. Availability varies by route and location.",
      },
      {
        question: "How is office pricing calculated?",
        answer:
          "After a quick walkthrough, we price based on square footage, the number of restrooms and kitchens, the frequency you need, and any specialty surfaces.",
      },
      {
        question: "Can we start with a one-time clean?",
        answer:
          "Absolutely. Many clients begin with a one-time deep clean and then move to a recurring plan once they see the difference.",
      },
    ],
  },
  {
    slug: "kitchen-bath-detailing",
    name: "Kitchen & bath detailing",
    navName: "Kitchen & bath detail",
    eyebrow: "The specialty clean",
    tagline: "The two hardest-working rooms, treated to a very thorough reset.",
    description:
      "A focused deep clean for the rooms that take the most wear—grease, soap scum, limescale, and all.",
    longDescription:
      "If your kitchen or bathroom needs more than a surface wipe, this is the service. We descaled, degreased, polished, and detail the hardest-working rooms in your home. It’s also a great add-on to any recurring clean or a thoughtful refresh before guests arrive.",
    startingPrice: "$109",
    priceNote: "Starting price for one kitchen or one bathroom",
    image: "/images/clean-bathroom.jpg",
    imageAlt:
      "A serene white bathroom with a freestanding tub and soft natural light",
    icon: "bath",
    tint: "aqua",
    bestFor: "Kitchens with built-up grease, bathrooms with hard-water staining, and anyone who wants the “showroom” feeling back.",
    cadence: "One-time or seasonal",
    duration: "2–4 hours",
    includes: [
      "Countertops, backsplashes, and cabinet fronts degreased",
      "Stovetop, range hood exterior, and splash zone detailed",
      "Sinks, fixtures, and drain areas scrubbed and polished",
      "Tubs, showers, tile, and grout descaled",
      "Toilets, sinks, and vanities cleaned and sanitized",
      "Mirrors, glass, and metal hardware polished",
      "Floor edges, baseboards, and light-switch plates wiped",
      "Final detail pass for a fresh, finished feel",
    ],
    extras: [
      "Inside the oven",
      "Inside the fridge",
      "Shower glass treatment",
      "Dishwasher exterior detail",
      "Cabinet interiors",
      "Laundry room refresh",
    ],
    perfectFor: [
      {
        title: "Hard water, handled",
        description:
          "We target the limescale and soap scum that everyday cleaners leave behind.",
      },
      {
        title: "Grease-free zones",
        description:
          "The kitchen gets the degreasing attention it deserves, from splashbacks to hood exteriors.",
      },
      {
        title: "A finishing touch",
        description:
          "Add it to a standard clean when your kitchen or bath needs a little extra love.",
      },
    ],
    goodToKnow: [
      "Pricing is for one kitchen or one bathroom; additional rooms are quoted separately.",
      "We use plant-based descalers and allow dwell time for tough hard-water spots.",
      "Some older grout or silicone may not return to its original color—we’ll always be honest about what’s achievable.",
    ],
    faqs: [
      {
        question: "Can this be added to my regular clean?",
        answer:
          "Yes. Many clients add kitchen and bath detailing once a season alongside their regular home clean. We’ll adjust the time and quote accordingly.",
      },
      {
        question: "Will hard-water stains come out completely?",
        answer:
          "Often, but not always. Heavy mineral staining or damaged grout may not fully lift. We’ll tell you what we expect before we start and never promise a result we can’t deliver.",
      },
      {
        question: "Do you clean inside the oven and fridge?",
        answer:
          "Those are popular add-ons. Our standard detailing covers the exterior; interiors can be added when your quote is confirmed.",
      },
    ],
  },
];

export const planHighlights = [
  {
    name: "Refresh",
    eyebrow: "Best for upkeep",
    price: "$139",
    suffix: "starting / visit",
    description: "A consistent reset for an already-loved home.",
    features: [
      "Kitchens & bathrooms",
      "Dusting + floor care",
      "Beds made & light tidy",
      "Weekly, biweekly, or monthly",
      "Bring-your-own eco kit",
    ],
    popular: false,
    cta: "Start with a refresh",
    href: "/contact?service=home-cleaning#quote",
  },
  {
    name: "Signature deep clean",
    eyebrow: "Most loved",
    price: "$249",
    suffix: "starting / visit",
    description: "Our top-to-bottom reset for everything daily cleaning misses.",
    features: [
      "Everything in Refresh",
      "Baseboards + door frames",
      "Tile, grout + soap scum",
      "Interior glass + mirrors",
      "Extra time for the details",
    ],
    popular: true,
    cta: "Book a deep clean",
    href: "/contact?service=deep-cleaning#quote",
  },
  {
    name: "Move clean",
    eyebrow: "A clean slate",
    price: "$329",
    suffix: "starting / visit",
    description: "The empty-home clean that makes moving feel lighter.",
    features: [
      "Everything in Deep clean",
      "Inside cabinets + drawers",
      "Inside the refrigerator",
      "Closets + empty shelving",
      "Final walk-through",
    ],
    popular: false,
    cta: "Book a move clean",
    href: "/contact?service=move-in-move-out#quote",
  },
];

export const plans = [
  {
    name: "Home cleaning",
    cadence: "Ongoing care",
    price: "$139",
    priceNote: "starting price",
    description:
      "A reliable reset for the whole home. Perfect for weekly, biweekly, or monthly upkeep.",
    features: [
      "Kitchen and bathroom cleaning",
      "Dusting and surface wipe-downs",
      "Vacuuming and mopping",
      "Trash and liner refresh",
      "Eco-friendly supplies included",
      "Custom care notes on file",
    ],
    cta: "Choose home cleaning",
    href: "/contact?service=home-cleaning#quote",
    highlight: false,
    note: "Save time with a recurring plan",
  },
  {
    name: "Deep cleaning",
    cadence: "The full reset",
    price: "$249",
    priceNote: "starting price",
    description:
      "A slower, more detailed clean that brings every corner back to its best.",
    features: [
      "Everything in home cleaning",
      "Baseboards and door frames",
      "Tile, grout, and soap scum treatment",
      "Cabinet fronts and kitchen edges",
      "Shower tracks and glass",
      "Detailed final walk-through",
    ],
    cta: "Choose a deep clean",
    href: "/contact?service=deep-cleaning#quote",
    highlight: true,
    note: "Recommended as your first visit",
  },
  {
    name: "Move-in / out",
    cadence: "A clean slate",
    price: "$329",
    priceNote: "starting price",
    description:
      "Leave a home spotless or start fresh in a new one. Every empty-space detail covered.",
    features: [
      "Everything in deep cleaning",
      "Inside cabinets and drawers",
      "Inside the refrigerator",
      "Closets and empty shelving",
      "Baseboards, frames, and doors",
      "Final walk-through included",
    ],
    cta: "Choose a move clean",
    href: "/contact?service=move-in-move-out#quote",
    highlight: false,
    note: "Homes should be empty",
  },
];

export const addOns = [
  { name: "Interior oven", price: "$35", note: "A little extra shine where it counts." },
  { name: "Interior refrigerator", price: "$35", note: "Because clean shelves make everything feel new." },
  { name: "Interior windows", price: "From $8", note: "Per pane, streak-free and bright." },
  { name: "Laundry & folding", price: "$25", note: "Per load, wash and dry on site." },
  { name: "Linen change", price: "$20", note: "Per bed; fresh linens ready to go." },
  { name: "Inside cabinets", price: "From $45", note: "Empty cabinets only, please." },
  { name: "Balcony or patio", price: "From $45", note: "A sweep, wipe, and fresh-air finish." },
  { name: "Pet-hair detail", price: "From $30", note: "Extra time for the furry roommates." },
];

export const cleanConditions = [
  {
    level: "01",
    name: "Spotless",
    description:
      "Minimal use, already professionally maintained, and nothing needs deep scrubbing. Vacation homes and guest suites often live here.",
  },
  {
    level: "02",
    name: "Professionally maintained",
    description:
      "Cleaned at least twice a month. Baseboards, cabinets, and floors only need light attention or spot-cleaning.",
  },
  {
    level: "03",
    name: "Maintained",
    description:
      "Deep-cleaned at least monthly. Very mild buildup, light soap scum, some pet hair, and everyday dust.",
  },
  {
    level: "04",
    name: "Kept up but lived in",
    description:
      "A busy, high-use home with areas that need extra scrubbing. This is about 60% of the homes we care for.",
  },
  {
    level: "05",
    name: "Well used",
    description:
      "No professional clean in the last year. Visible buildup across multiple areas and extra time needed to reset.",
  },
  {
    level: "06",
    name: "Needs special love",
    description:
      "A year or longer since a thorough clean. We may recommend a second visit to bring everything to a maintained baseline.",
  },
];

export const testimonials = [
  {
    quote:
      "TTJ Neat Pro did an amazing job. My home has never felt this clean—or this calm. The little details, like the folded towels and the fresh-smelling kitchen, made me feel genuinely cared for.",
    name: "Sarah J.",
    detail: "Queen Anne · Deep clean",
    initials: "SJ",
    tone: "mint",
  },
  {
    quote:
      "I booked a move-out clean in a panic and they were the calmest part of the whole week. The place looked better than when I moved in, and my landlord noticed.",
    name: "Daniel K.",
    detail: "Ballard · Move-in / move-out",
    initials: "DK",
    tone: "ice",
  },
  {
    quote:
      "Our Airbnb has been fully booked since we started working with TTJ. Guests keep mentioning how fresh everything feels. Having a cleaning team I don’t have to think about is priceless.",
    name: "Priya S.",
    detail: "Capitol Hill · Vacation rental",
    initials: "PS",
    tone: "sky",
  },
  {
    quote:
      "I have a dog, a toddler, and a deadline. The every-other-week clean is the one act of self-care I never cancel. Worth every penny.",
    name: "Maya R.",
    detail: "West Seattle · Biweekly home clean",
    initials: "MR",
    tone: "aqua",
  },
];

export const stats = [
  { value: "500+", label: "Homes made lighter" },
  { value: "4.9/5", label: "Average client rating" },
  { value: "100%", label: "Happiness promise" },
  { value: "100%", label: "Plant-based products" },
];

export const trustMarkers = [
  "Eco-friendly products",
  "Background-checked cleaners",
  "Fully insured",
  "100% happiness promise",
  "Local & independent",
];

export const faqs = [
  {
    question: "What’s included in a standard clean?",
    answer:
      "A standard clean covers the kitchen, bathrooms, living areas, dusting, vacuuming, mopping, mirrors, and a light tidy. We bring our own plant-based products and equipment. For the first visit, we usually recommend a deep clean so we can start from a fresh, maintained baseline.",
  },
  {
    question: "How do you price a clean?",
    answer:
      "Pricing is based on the size of your home, its current condition, the service you choose, and how often you’d like us to visit. Our online quote form gives you a helpful starting range, then a real person confirms the details before anything is booked.",
  },
  {
    question: "Do I need to be home during my clean?",
    answer:
      "Not at all. Many clients share a secure entry method—a lockbox, keypad, or building concierge. We’ll confirm your preferred entry instructions before the first visit and keep those details private on your account.",
  },
  {
    question: "What cleaning products do you use?",
    answer:
      "We use 100% biodegradable, plant-based products with essential oils—never chlorine bleach, synthetic dyes, or artificial fragrances. Our kit is safe around children and pets when used as directed, and we’re happy to make adjustments for sensitivities.",
  },
  {
    question: "Are you insured and background checked?",
    answer:
      "Yes. TTJ Neat Pro is a licensed, bonded, and insured local business. Our small team is carefully vetted, background-checked, trained, and regularly reviewed so you can feel comfortable welcoming us into your home.",
  },
  {
    question: "Can I reschedule or cancel?",
    answer:
      "Plans change—we get it. Let us know at least 48 hours before your arrival window and there’s no rescheduling fee. Cancellations within 24–48 hours may incur a $50 fee; same-day cancellations are charged the full service cost because your cleaning team has reserved that time.",
  },
  {
    question: "Do you bring all the supplies?",
    answer:
      "Yes. We arrive with our own eco-friendly cleaning products, microfibre cloths, mops, and equipment. If you have a specialty product or surface you want us to use, just let us know in advance so we can confirm it’s a good fit.",
  },
  {
    question: "What if I’m not happy with my clean?",
    answer:
      "Tell us within 24 hours and we’ll come back to make it right at no cost. Our 100% happiness promise is simple: if something was missed, we want the chance to fix it. We only consider a clean complete when you’re happy.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Tell us about your home",
    description:
      "Share a few details in our 60-second quote form. We’ll come back with a clear, human quote—usually the same business day.",
    icon: "chat" as const,
  },
  {
    number: "02",
    title: "Pick your kind of clean",
    description:
      "Choose a one-time reset or ongoing care. We’ll match you with the right checklist, timing, and crew.",
    icon: "calendar" as const,
  },
  {
    number: "03",
    title: "Come home to lighter",
    description:
      "We arrive with everything we need, care for your space, and leave the details just so. All you have to do is exhale.",
    icon: "home" as const,
  },
];

export const greenClaims = [
  {
    title: "Plant-based, always",
    description:
      "100% biodegradable formulas with 100% essential oils—no chlorine bleach, synthetic colors, or artificial fragrance.",
    icon: "leaf" as const,
  },
  {
    title: "Refill over landfill",
    description:
      "Concentrates and refillable bottles cut plastic waste and keep our kit light on the planet.",
    icon: "recycle" as const,
  },
  {
    title: "Microfibre, not more",
    description:
      "Washable color-coded microfibre cloths replace single-use paper and reduce water and chemical use.",
    icon: "droplets" as const,
  },
  {
    title: "People over polish",
    description:
      "Our team is made up of employees, not gig workers. Fair pay, paid training, and respectful schedules are part of the clean.",
    icon: "heart" as const,
  },
];

export const pageFaqs = {
  home: faqs.slice(0, 5),
  services: faqs.slice(0, 6),
  pricing: [faqs[1], faqs[2], faqs[3], faqs[5], faqs[7]],
};
