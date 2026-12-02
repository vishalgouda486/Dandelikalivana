import { MEDIA_ASSETS } from "./assets";

export const RESORT_INFO = {
  name: "Dandeli Kalivana Resort",
  shortName: "Kalivana",
  tagline: "Where the Wild Kali River Meets Untamed Luxury.",
  location: "Dandeli, Uttara Kannada, Karnataka 581325, India",
  phoneDisplay: "+91 99458 91026",
  phoneRaw: "919945891026",
  phoneHref: "tel:+919945891026",
  mapsUrl: "https://maps.app.goo.gl/c4F4cZhCdRXwqKXZ6",
  // Embedded Google Map centered on Dandeli Kalivana / Kali River forest belt
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Dandeli+Kalivana+Resort,+Dandeli,+Karnataka+581325&t=&z=13&ie=UTF8&iwloc=&output=embed",
  siteUrl: "https://dandelikalivana.com",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${RESORT_INFO.phoneRaw}?text=${encoded}`;
}

export interface Accommodation {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  description: string;
  highlights: string[];
  idealFor: string;
  image: string;
  alt: string;
  whatsappMessage: string;
}

export const ACCOMMODATIONS: Accommodation[] = [
  {
    id: "luxury-cottages",
    name: "Luxury Cottages",
    badge: "Signature Sanctuary",
    subtitle: "AC / Non-AC Private Forest-View Stays",
    description:
      "Handcrafted timber and stone cottages nestled beneath the Western Ghats canopy. Wake up to hornbill calls, private sit-outs, and serene rainforest mist.",
    highlights: [
      "Private Forest Sit-Out",
      "AC & Non-AC Options",
      "En-suite Modern Bath",
      "King Bedding",
    ],
    idealFor: "Couples & Families",
    image: MEDIA_ASSETS.rooms.luxuryCottage,
    alt: "Luxury forest-view cottage at Dandeli Kalivana Resort surrounded by Western Ghats trees",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! I would like to check availability for your Luxury Cottages (AC / Non-AC).",
  },
  {
    id: "commando-tents",
    name: "Commando Tents",
    badge: "Adventure Favorite",
    subtitle: "Rugged Adventure-Style Group & Couple Tents",
    description:
      "Elevated, weather-proof canvas tents built for explorers who want raw jungle immersion without sacrificing comfortable bedding and proximity to the campfire.",
    highlights: [
      "Weather-Proof Canvas",
      "Cozy Cot Bedding",
      "Steps from Campfire",
      "Dedicated Washrooms",
    ],
    idealFor: "Friends & Adventure Couples",
    image: MEDIA_ASSETS.rooms.commandoTent,
    alt: "Rugged commando adventure tents at Dandeli Kalivana Resort",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! I would like to check availability for your Commando Tents.",
  },
  {
    id: "camping-tents",
    name: "Camping Tents",
    badge: "Under the Stars",
    subtitle: "Stargazing Riverside & Jungle Camping Experience",
    description:
      "Fall asleep to the distant roar of the Kali River and crackling embers. Our pitched jungle camping tents bring you face-to-face with Dandeli's pristine night sky.",
    highlights: [
      "Stargazing Clearings",
      "Sleeping Mats & Blankets",
      "24/7 Camp Security",
      "Bonfire Access",
    ],
    idealFor: "Backpackers & Thrill Seekers",
    image: MEDIA_ASSETS.rooms.campingTent,
    alt: "Illuminated jungle camping tents under the night sky at Dandeli Kalivana Resort",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! I would like to check availability for your Camping Tents.",
  },
  {
    id: "standard-deluxe-rooms",
    name: "Standard & Deluxe Rooms",
    badge: "Refined Comfort",
    subtitle: "Family-Friendly Comfort Amidst Nature",
    description:
      "Spacious, thoughtfully appointed rooms featuring warm ambient lighting, crisp linens, and effortless access to the swimming pool and Malnad dining pavilion.",
    highlights: [
      "Spacious Family Layout",
      "24-Hour Hot Water",
      "Poolside Proximity",
      "All-Inclusive Dining",
    ],
    idealFor: "Families & Small Groups",
    image: MEDIA_ASSETS.rooms.deluxeRoom,
    alt: "Standard and Deluxe family rooms at Dandeli Kalivana Resort",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! I would like to check availability for Standard & Deluxe Rooms.",
  },
  {
    id: "group-dormitories",
    name: "Group Dormitories",
    badge: "Squad Headquarters",
    subtitle: "Ideal for College Trips, Corporate Outings & Large Groups",
    description:
      "Expansive, high-energy dormitory halls engineered for camaraderie. Complete with secure lockers, multiple bath bays, and direct access to rain dance and outdoor games.",
    highlights: [
      "Large Group Capacity",
      "Individual Lockers",
      "Dedicated Group Dining",
      "Team Activity Access",
    ],
    idealFor: "College & Corporate Offsites",
    image: MEDIA_ASSETS.rooms.groupDormitory,
    alt: "Spacious group dormitory accommodation at Dandeli Kalivana Resort",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! We are planning a group trip and would like to check availability for Group Dormitories.",
  },
];

export interface Adventure {
  id: string;
  title: string;
  tag: string;
  intensity: string;
  description: string;
  image: string;
  alt: string;
}

export const ADVENTURES: Adventure[] = [
  {
    id: "white-water-rafting",
    title: "Kali River White Water Rafting",
    tag: "Grade II & III Rapids",
    intensity: "High Adrenaline",
    description:
      "Conquer a thrilling 9 km stretch of swirling emerald rapids along the mighty Kali River, guided by certified river-rescue professionals with full safety gear.",
    image: MEDIA_ASSETS.activities.rafting,
    alt: "White water river rafting through Grade II and III rapids on the Kali River in Dandeli",
  },
  {
    id: "kayaking-coracle",
    title: "Kayaking & Coracle Rides",
    tag: "River Exploration",
    intensity: "Moderate",
    description:
      "Paddle solo through misty backwaters in a sleek kayak or drift in a traditional bamboo coracle as kingfishers skim the glassy morning surface.",
    image: MEDIA_ASSETS.activities.kayaking,
    alt: "Kayaking and traditional coracle rides on the calm stretches of Kali River, Dandeli",
  },
  {
    id: "natural-jacuzzi",
    title: "Natural Jacuzzi Bath",
    tag: "Kali River Rapids Massage",
    intensity: "Refreshing",
    description:
      "Step into nature's own hydrotherapy spa where Supa Dam's oxygenated currents cascade over smooth river boulders, delivering an unforgettable full-body massage.",
    image: MEDIA_ASSETS.activities.naturalJacuzzi,
    alt: "Natural jacuzzi bath in the rocky rapids of the Kali River in Dandeli",
  },
  {
    id: "water-zorbing-boating",
    title: "Water Zorbing & River Boating",
    tag: "Family & Group Fun",
    intensity: "Light & Playful",
    description:
      "Walk, tumble, and laugh inside giant inflatable zorbing spheres on calm river waters, or enjoy scenic group boating flanked by dense bamboo groves.",
    image: MEDIA_ASSETS.activities.waterZorbing,
    alt: "Water zorbing and scenic river boating in Dandeli",
  },
  {
    id: "zip-lining",
    title: "Canopy & River Zip-Lining",
    tag: "Aerial Thrill",
    intensity: "High Adrenaline",
    description:
      "Soar high above the Western Ghats treetops and glistening Kali waters on a dual-harness steel zip-line with panoramic jungle vistas.",
    image: MEDIA_ASSETS.activities.zipLining,
    alt: "Zip-lining over the lush forest canopy in Dandeli",
  },
  {
    id: "jungle-safari",
    title: "Kali Tiger Reserve Jungle Safari",
    tag: "Wildlife Expedition",
    intensity: "Expedition",
    description:
      "Venture deep into the Dandeli-Anshi Tiger Reserve in open-top 4x4s in search of elusive black panthers, Malabar giant squirrels, and great Indian hornbills.",
    image: MEDIA_ASSETS.activities.jungleSafari,
    alt: "Jungle safari inside Kali Tiger Reserve in Dandeli, Karnataka",
  },
  {
    id: "bird-watching-trek",
    title: "Bird Watching & Guided Nature Trekking",
    tag: "270+ Avian Species",
    intensity: "Serene",
    description:
      "Follow expert naturalists at dawn along mossy forest trails to spot Malabar pied hornbills, paradise flycatchers, and ancient medicinal flora.",
    image: MEDIA_ASSETS.activities.birdWatching,
    alt: "Guided nature trekking and bird watching trail in Dandeli rainforest",
  },
];

export interface Amenity {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

export const AMENITIES: Amenity[] = [
  {
    id: "swimming-pool",
    title: "Jungle-View Swimming Pool",
    subtitle: "Crystal Waters Under the Canopy",
    description:
      "Unwind after river rafting in our pristine outdoor pool framed by towering palms and sun-drenched loungers.",
    image: MEDIA_ASSETS.amenities.swimmingPool,
    alt: "Outdoor swimming pool surrounded by greenery at Dandeli Kalivana Resort",
  },
  {
    id: "rain-dance",
    title: "Rain Dance with DJ Music",
    subtitle: "High-Energy Twilight Beats",
    description:
      "Let loose under choreographed mist showers with curated DJ playlists—the ultimate group celebration spot.",
    image: MEDIA_ASSETS.amenities.rainDance,
    alt: "Rain dance arena with DJ music and lighting at Dandeli Kalivana Resort",
  },
  {
    id: "campfire",
    title: "Evening Campfire / Bonfire",
    subtitle: "Stories Under Starlit Skies",
    description:
      "Gather around crackling hardwood embers every night for acoustic jams, warm conversations, and stargazing.",
    image: MEDIA_ASSETS.amenities.campfire,
    alt: "Evening bonfire and campfire gathering at Dandeli Kalivana Resort",
  },
  {
    id: "games",
    title: "Indoor & Outdoor Games",
    subtitle: "Archery, Badminton, Carrom & Volleyball",
    description:
      "Challenge your crew to target archery, floodlit volleyball matches, badminton rallies, or classic carrom and chess.",
    image: MEDIA_ASSETS.amenities.games,
    alt: "Outdoor archery, volleyball, and indoor games at Dandeli Kalivana Resort",
  },
  {
    id: "malnad-buffet",
    title: "Authentic Malnad Veg & Non-Veg Buffet",
    subtitle: "Farm-Fresh Coastal & Forest Flavors",
    description:
      "Savor unlimited traditional Malnad delicacies—aromatic bamboo shoot curries, wood-fired rotis, fresh river-style dishes, and soulful vegetarian spreads.",
    image: MEDIA_ASSETS.amenities.malnadBuffet,
    alt: "Authentic Malnad vegetarian and non-vegetarian buffet spread at Dandeli Kalivana Resort",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  spanClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Conquering Kali Rapids",
    category: "Water Adventures",
    image: MEDIA_ASSETS.gallery.moment1,
    alt: "Happy guests white water rafting on the Kali River at Dandeli Kalivana Resort",
    spanClass: "md:col-span-2 md:row-span-2",
  },
  {
    id: "g2",
    title: "Lantern-Lit Jungle Nights",
    category: "Camping Ambience",
    image: MEDIA_ASSETS.gallery.moment2,
    alt: "Evening tent ambience at Dandeli Kalivana Resort",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g3",
    title: "Fireside Camaraderie",
    category: "Bonfire Evenings",
    image: MEDIA_ASSETS.gallery.moment3,
    alt: "Guests gathered around the evening campfire at Dandeli Kalivana Resort",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g4",
    title: "Dawn Kayaking Mist",
    category: "Kali River",
    image: MEDIA_ASSETS.gallery.moment4,
    alt: "Kayaking across calm morning waters in Dandeli",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g5",
    title: "Canopy Hideaway Cottages",
    category: "Luxury Stays",
    image: MEDIA_ASSETS.gallery.moment5,
    alt: "Private wooden luxury cottage at Dandeli Kalivana Resort",
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "g6",
    title: "Western Ghats Trailblazers",
    category: "Group Expeditions",
    image: MEDIA_ASSETS.gallery.moment6,
    alt: "Group of friends trekking through Dandeli forest trails",
    spanClass: "md:col-span-1 md:row-span-1",
  },
];

export interface Attraction {
  id: string;
  name: string;
  distance: string;
  highlight: string;
  description: string;
  image: string;
  alt: string;
}

export const NEARBY_ATTRACTIONS: Attraction[] = [
  {
    id: "syntheri-rocks",
    name: "Syntheri Rocks",
    distance: "~32 km from Resort",
    highlight: "300-ft Monolithic Limestone Gorge",
    description:
      "A dramatic volcanic-limestone monolith carved by the Kaneri River, famed for echoing waterfalls and ancient rock formations.",
    image: MEDIA_ASSETS.attractions.syntheriRocks,
    alt: "Syntheri Rocks monolithic limestone gorge near Dandeli",
  },
  {
    id: "supa-dam",
    name: "Supa Dam",
    distance: "~22 km from Resort",
    highlight: "Iconic Kali River Hydroelectric Reservoir",
    description:
      "The sweeping concrete gravity dam that feeds Dandeli's famous white-water rapids, offering breathtaking valley panoramas.",
    image: MEDIA_ASSETS.attractions.supaDam,
    alt: "Supa Dam reservoir view in Dandeli, Karnataka",
  },
  {
    id: "sykes-point",
    name: "Sykes Point",
    distance: "~28 km from Resort",
    highlight: "Golden Sunset Over Kali Valley",
    description:
      "A cliffside viewpoint overlooking the confluence of the Kali and Nagjhiri rivers—unrivaled for golden-hour photography.",
    image: MEDIA_ASSETS.attractions.sykesPoint,
    alt: "Panoramic sunset valley view from Sykes Point in Dandeli",
  },
  {
    id: "moulangi-eco-park",
    name: "Moulangi Eco Park",
    distance: "~12 km from Resort",
    highlight: "Towering Bamboo Groves & River Rapids",
    description:
      "A tranquil riverside sanctuary lined with giant bamboo clusters, suspension trails, and crystal-clear forest streams.",
    image: MEDIA_ASSETS.attractions.moulangiEcoPark,
    alt: "Lush bamboo forest and riverside at Moulangi Eco Park, Dandeli",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQS: FAQItem[] = [
  {
    question: "What is the best time to visit Dandeli Kalivana Resort?",
    answer:
      "Dandeli is a year-round destination, with October to May offering the finest weather for Kali River white-water rafting, kayaking, and jungle safaris. Monsoon (June to September) transforms the Western Ghats into a lush emerald paradise ideal for nature lovers, bonfire nights, and misty forest stays.",
  },
  {
    question: "Is white-water rafting in Dandeli safe for beginners and non-swimmers?",
    answer:
      "Yes! All rafting expeditions on the Kali River are led by certified, experienced river guides. Every guest is fitted with a high-buoyancy life jacket, helmet, and paddle, and receives a thorough safety briefing before entering the Grade II and III rapids—making it safe and thrilling even for first-timers and non-swimmers.",
  },
  {
    question: "Do you offer custom packages for couples, families, college groups, and corporate teams?",
    answer:
      "Absolutely. Dandeli Kalivana Resort tailors all-inclusive stay, Malnad buffet, and adventure itineraries for romantic couple getaways in Luxury Cottages, family holidays in Deluxe Rooms, and high-energy college or corporate offsites in Commando Tents and Group Dormitories. Message us on WhatsApp for a custom itinerary.",
  },
  {
    question: "How far is Dandeli Kalivana Resort from Goa, Belagavi, and Hubli?",
    answer:
      "Dandeli is remarkably well connected: approximately 115 km (2.5 to 3 hours) from Goa (Dabolim/Mopa), 90 km (2 hours) from Belagavi Airport, and 75 km (1.5 hours) from Hubli Airport & Railway Junction. Overnight buses and trains also run regularly from Bengaluru and Pune.",
  },
  {
    question: "What meals and on-site experiences are included during the stay?",
    answer:
      "Stays include authentic Malnad-style vegetarian and non-vegetarian buffet meals (breakfast, lunch, evening tea/snacks, and dinner), along with access to our swimming pool, rain dance with DJ music, evening campfire, and indoor/outdoor games like archery, badminton, volleyball, and carrom.",
  },
];
