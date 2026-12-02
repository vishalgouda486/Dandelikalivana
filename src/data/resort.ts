import { MEDIA_ASSETS } from "./assets";

export const RESORT_INFO = {
  name: "Dandeli Kalivana Resort",
  shortName: "Kalivana",
  tagline: "Where the Wild Kali River Meets Untamed Luxury.",
  location: "Dandeli, Uttara Kannada, Karnataka 581325, India",
  phoneDisplay: "+91 99458 91026",
  phoneRaw: "919945891026",
  phoneHref: "tel:+919945891026",
  mapsUrl: "https://maps.app.goo.gl/MoAfjqxpgyME51fe9?g_st=ac",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d255.26054681718634!2d74.52543081867786!3d15.287415851012758!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf1f0030c1662f%3A0x8ad67d77ac990d38!2sKalivana!5e1!3m2!1sen!2sin!4v1796194430455!5m2!1sen!2sin",
  siteUrl: "https://www.dandelikalivana.com",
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
      "Elevated, A-frame and weather-proof adventure stays built for explorers who want raw jungle immersion without sacrificing comfortable bedding and proximity to the pool and campfire.",
    highlights: [
      "Signature A-Frame Design",
      "Cozy Cot Bedding",
      "Steps from Campfire",
      "Dedicated Washrooms",
    ],
    idealFor: "Friends & Adventure Couples",
    image: MEDIA_ASSETS.rooms.commandoTent,
    alt: "Illuminated A-frame commando adventure tents at Dandeli Kalivana Resort",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! I would like to check availability for your Commando Tents.",
  },
  {
    id: "camping-tents",
    name: "Camping Tents",
    badge: "Under the Stars",
    subtitle: "Stargazing Riverside & Jungle Camping Experience",
    description:
      "Fall asleep to the distant roar of the Kali River and crackling fire-camping embers. Our pitched jungle camping tents bring you face-to-face with Dandeli's pristine night sky.",
    highlights: [
      "Stargazing Clearings",
      "Sleeping Mats & Blankets",
      "24/7 Camp Security",
      "Fire Camping Access",
    ],
    idealFor: "Backpackers & Thrill Seekers",
    image: MEDIA_ASSETS.rooms.campingTent,
    alt: "Row of illuminated camping tents under the night sky at Dandeli Kalivana Resort",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! I would like to check availability for your Camping Tents.",
  },
  {
    id: "standard-deluxe-rooms",
    name: "Standard & Deluxe Rooms",
    badge: "Refined Comfort",
    subtitle: "Poolside & Family-Friendly Comfort Amidst Nature",
    description:
      "Spacious, thoughtfully appointed poolside rooms featuring warm ambient lighting, crisp linens, and effortless access to the swimming pool and Malnad dining pavilion.",
    highlights: [
      "Poolside Balcony Access",
      "24-Hour Hot Water",
      "AC & Non-AC Comfort",
      "All-Inclusive Dining",
    ],
    idealFor: "Families & Small Groups",
    image: MEDIA_ASSETS.rooms.deluxeRoom,
    alt: "Standard and Deluxe poolside family rooms at Dandeli Kalivana Resort",
    whatsappMessage:
      "Hello Dandeli Kalivana Resort! I would like to check availability for Standard & Deluxe Rooms.",
  },
  {
    id: "group-dormitories",
    name: "Group Dormitories",
    badge: "Squad Headquarters",
    subtitle: "Ideal for College Trips, Corporate Outings & Large Groups",
    description:
      "Expansive, high-energy dormitory halls engineered for camaraderie. Complete with bunk and double-bed layouts, secure lockers, and direct access to rain dance and outdoor games.",
    highlights: [
      "Large Group Capacity",
      "Individual Lockers",
      "Dedicated Group Dining",
      "Team Activity Access",
    ],
    idealFor: "College & Corporate Offsites",
    image: MEDIA_ASSETS.rooms.groupDormitory,
    alt: "Spacious bunk-bed group dormitory accommodation at Dandeli Kalivana Resort",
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

export const WATER_SPORTS_ADVENTURES: Adventure[] = [
  {
    id: "white-water-rafting",
    title: "Kali River White Water Rafting",
    tag: "Grade II & III Rapids",
    intensity: "Most Popular",
    description:
      "Conquer a thrilling 9 km stretch of swirling emerald rapids along the mighty Kali River, guided by certified river-rescue professionals with full safety gear.",
    image: MEDIA_ASSETS.activities.rafting,
    alt: "White water river rafting through Grade II and III rapids on the Kali River in Dandeli",
  },
  {
    id: "water-zorbing",
    title: "Water Zorbing",
    tag: "River Surface Thrill",
    intensity: "Playful & Active",
    description:
      "Step inside a giant transparent inflatable sphere and walk, roll, and bounce across the glistening waters of the Kali River with friends cheering from the shore.",
    image: MEDIA_ASSETS.activities.waterZorbing,
    alt: "Water zorbing roller on the Kali River in Dandeli",
  },
  {
    id: "zip-line",
    title: "Canopy & River Zip-Line",
    tag: "Aerial Forest Flight",
    intensity: "High Adrenaline",
    description:
      "Soar high above the Western Ghats treetops and glistening Kali waters on a dual-harness steel zip-line with panoramic rainforest vistas.",
    image: MEDIA_ASSETS.activities.zipLining,
    alt: "Travelers zip-lining across the green forest canopy in Dandeli",
  },
  {
    id: "kayaking",
    title: "Kali River Kayaking",
    tag: "Guided Paddle",
    intensity: "Moderate",
    description:
      "Slice through misty morning backwaters in a sleek sit-on-top kayak as kingfishers and hornbills glide overhead.",
    image: MEDIA_ASSETS.activities.kayaking,
    alt: "Kayaking and coracle rides on the emerald Kali River in Dandeli",
  },
  {
    id: "coracle-rides",
    title: "Traditional Coracle Rides",
    tag: "Heritage Bamboo Boat",
    intensity: "Serene",
    description:
      "Spin gently in an authentic round woven bamboo coracle guided by local river boatmen along tranquil jungle bends.",
    image: MEDIA_ASSETS.activities.kayaking,
    alt: "Traditional bamboo coracle boat ride on the Kali River, Dandeli",
  },
  {
    id: "natural-jacuzzi",
    title: "Natural Jacuzzi Bath",
    tag: "Kali Rapids Massage",
    intensity: "Refreshing",
    description:
      "Sit against smooth river boulders as Supa Dam's oxygenated white-water currents cascade around you for nature's own hydrotherapy spa.",
    image: MEDIA_ASSETS.activities.naturalJacuzzi,
    alt: "Travelers enjoying a natural jacuzzi bath in the rocky rapids of Kali River, Dandeli",
  },
  {
    id: "river-boating-swimming",
    title: "River Boating & Swimming",
    tag: "Family Favorite",
    intensity: "Relaxed",
    description:
      "Take a scenic boat cruise flanked by bamboo groves or enjoy a supervised life-jacket river swim in calm emerald pools.",
    image: MEDIA_ASSETS.activities.raftingGroup,
    alt: "River boating and supervised swimming in the Kali River, Dandeli",
  },
];

export type ExperienceCategoryKey =
  | "all"
  | "water"
  | "resort"
  | "indoor"
  | "safari";

export interface ExperienceItem {
  id: string;
  category: Exclude<ExperienceCategoryKey, "all">;
  categoryLabel: string;
  title: string;
  badge: string;
  description: string;
  image: string;
  alt: string;
}

export const EXPERIENCE_TABS: { key: ExperienceCategoryKey; label: string }[] = [
  { key: "all", label: "All Experiences" },
  { key: "water", label: "Outdoor Water Sports & Thrills" },
  { key: "resort", label: "Resort Highlights & Evening Vibes" },
  { key: "indoor", label: "Indoor Resort Activities & Games" },
  { key: "safari", label: "Jungle Safari & Sightseeing" },
];

export const CATEGORIZED_EXPERIENCES: ExperienceItem[] = [
  // 1. Outdoor Water Sports & Thrills
  {
    id: "exp-rafting",
    category: "water",
    categoryLabel: "Water Sports",
    title: "White Water Rafting",
    badge: "Grade II & III Rapids",
    description:
      "Dandeli's signature 9 km Kali River rafting expedition with certified guides, life jackets, and helmets.",
    image: MEDIA_ASSETS.activities.rafting,
    alt: "Kali River white water rafting in Dandeli",
  },
  {
    id: "exp-zorbing",
    category: "water",
    categoryLabel: "Water Sports",
    title: "Water Zorbing & Boating",
    badge: "Kali River Fun",
    description:
      "Tumble inside giant inflatable spheres on the river or glide along scenic forested banks.",
    image: MEDIA_ASSETS.activities.waterZorbing,
    alt: "Water zorbing on the Kali River at Dandeli",
  },
  {
    id: "exp-zipline",
    category: "water",
    categoryLabel: "Aerial Thrill",
    title: "Forest Canopy Zip-Line",
    badge: "Panoramic Flight",
    description:
      "High-speed dual-harness zip-line suspended over lush Western Ghats treetops and river vistas.",
    image: MEDIA_ASSETS.activities.zipLining,
    alt: "Zip-lining over the rainforest canopy in Dandeli",
  },
  {
    id: "exp-kayak-coracle",
    category: "water",
    categoryLabel: "Water Sports",
    title: "Kayaking, Coracle & Swimming",
    badge: "Calm Backwaters",
    description:
      "Paddle solo in a kayak, spin in a traditional bamboo coracle, or enjoy a safe life-jacket river swim.",
    image: MEDIA_ASSETS.activities.kayaking,
    alt: "Kayaking and coracle rides on the Kali River in Dandeli",
  },
  {
    id: "exp-jacuzzi",
    category: "water",
    categoryLabel: "Water Sports",
    title: "Natural Jacuzzi Bath",
    badge: "River Rapids Spa",
    description:
      "Let cool, rushing Kali River currents massage your shoulders amidst smooth jungle boulders.",
    image: MEDIA_ASSETS.activities.naturalJacuzzi,
    alt: "Natural jacuzzi bath in Kali River rapids",
  },
  // 2. Resort Highlights & Evening Vibes
  {
    id: "exp-campfire",
    category: "resort",
    categoryLabel: "Evening Vibes",
    title: "Fire Camping / Bonfire Nights",
    badge: "Under Starlit Skies",
    description:
      "Gather around crackling hardwood embers every evening for music, stories, and warm camaraderie.",
    image: MEDIA_ASSETS.amenities.campfire,
    alt: "Evening fire camping and bonfire at Dandeli Kalivana Resort",
  },
  {
    id: "exp-pool",
    category: "resort",
    categoryLabel: "Resort Highlight",
    title: "Jungle-View Swimming Pool",
    badge: "Crystal Waters",
    description:
      "Relax on poolside loungers surrounded by palms and forest hills right outside our deluxe rooms.",
    image: MEDIA_ASSETS.amenities.swimmingPool,
    alt: "Outdoor swimming pool at Dandeli Kalivana Resort",
  },
  {
    id: "exp-raindance",
    category: "resort",
    categoryLabel: "Evening Vibes",
    title: "Rain Dance with DJ Music",
    badge: "Twilight Party",
    description:
      "Dance under illuminated mist showers to high-energy DJ beats—a favorite for college and corporate groups.",
    image: MEDIA_ASSETS.amenities.rainDance,
    alt: "Outdoor rain dance with DJ music at Dandeli Kalivana Resort",
  },
  {
    id: "exp-buffet",
    category: "resort",
    categoryLabel: "Malnad Dining",
    title: "Malnad Veg & Non-Veg Buffet",
    badge: "Unlimited Feast",
    description:
      "Authentic coastal and Malnad spreads served fresh in our glass-walled forest dining pavilion.",
    image: MEDIA_ASSETS.amenities.malnadBuffet,
    alt: "Malnad veg and non-veg buffet dining hall at Dandeli Kalivana Resort",
  },
  // 3. Indoor Resort Activities & Games
  {
    id: "exp-archery-tt",
    category: "indoor",
    categoryLabel: "Indoor & Pavilion",
    title: "Archery & Table Tennis (TT)",
    badge: "Precision & Reflex",
    description:
      "Test your aim at our target archery range or challenge friends to fast-paced Table Tennis rallies.",
    image: MEDIA_ASSETS.amenities.games,
    alt: "Archery, table tennis, and carrom at Dandeli Kalivana Resort games lounge",
  },
  {
    id: "exp-carrom-chess",
    category: "indoor",
    categoryLabel: "Indoor Lounge",
    title: "Carrom, Chess & Games Lounge",
    badge: "All-Weather Fun",
    description:
      "Unwind in our breezy timber-and-stone games pavilion with tournament carrom boards, chess, and group board games.",
    image: MEDIA_ASSETS.amenities.games,
    alt: "Carrom, chess, and indoor games lounge at Dandeli Kalivana Resort",
  },
  // 4. Jungle Safari & Bird Watching
  {
    id: "exp-safari",
    category: "safari",
    categoryLabel: "Wildlife Expedition",
    title: "Kali Tiger Reserve Jungle Safari",
    badge: "Open-Jeep 4x4",
    description:
      "Venture deep into the Dandeli-Anshi Tiger Reserve in open 4x4 jeeps to spot black panthers, leopards, and Malabar giant squirrels.",
    image: MEDIA_ASSETS.activities.jungleSafari,
    alt: "Leopard spotted during Kali Tiger Reserve jungle safari in Dandeli",
  },
  {
    id: "exp-birding",
    category: "safari",
    categoryLabel: "Nature & Birding",
    title: "Bird Watching & Nature Trekking",
    badge: "270+ Avian Species",
    description:
      "Guided dawn treks through mossy rainforest trails to photograph Great Indian Hornbills, kingfishers, and paradise flycatchers.",
    image: MEDIA_ASSETS.activities.birdWatching,
    alt: "Great Indian Hornbill in flight during Dandeli bird watching trek",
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
      "Unwind after river rafting in our pristine outdoor pool framed by poolside loungers and towering Western Ghats trees.",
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
    title: "Fire Camping & Evening Bonfire",
    subtitle: "Stories Under Starlit Skies",
    description:
      "Gather around crackling hardwood embers every night for acoustic jams, warm conversations, and stargazing.",
    image: MEDIA_ASSETS.amenities.campfire,
    alt: "Evening bonfire and fire camping gathering at Dandeli Kalivana Resort",
  },
  {
    id: "games",
    title: "Indoor & Outdoor Games Lounge",
    subtitle: "Archery, Table Tennis, Carrom & Chess",
    description:
      "Challenge your crew to target archery, Table Tennis rallies, tournament carrom, chess, and outdoor lawn games.",
    image: MEDIA_ASSETS.amenities.games,
    alt: "Archery, table tennis, carrom, and indoor games lounge at Dandeli Kalivana Resort",
  },
  {
    id: "malnad-buffet",
    title: "Authentic Malnad Veg & Non-Veg Buffet",
    subtitle: "Farm-Fresh Coastal & Forest Flavors",
    description:
      "Savor unlimited traditional Malnad delicacies—aromatic curries, wood-fired rotis, river-style dishes, and soulful vegetarian spreads.",
    image: MEDIA_ASSETS.amenities.malnadBuffet,
    alt: "Authentic Malnad vegetarian and non-vegetarian buffet dining hall at Dandeli Kalivana Resort",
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
    title: "Lantern-Lit A-Frame Stays",
    category: "Camping Ambience",
    image: MEDIA_ASSETS.gallery.moment2,
    alt: "Evening A-frame tent ambience at Dandeli Kalivana Resort",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g3",
    title: "Fireside Acoustic Nights",
    category: "Fire Camping",
    image: MEDIA_ASSETS.gallery.moment3,
    alt: "Friends gathered around the evening bonfire with guitar at Dandeli Kalivana Resort",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g4",
    title: "Kali River Kingfisher",
    category: "Wildlife & Birding",
    image: MEDIA_ASSETS.gallery.moment4,
    alt: "Kingfisher diving over the Kali River in Dandeli",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g5",
    title: "Twilight Poolside Lounge",
    category: "Resort Ambience",
    image: MEDIA_ASSETS.gallery.moment7,
    alt: "Sunset poolside loungers at Dandeli Kalivana Resort",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g6",
    title: "Canopy Balcony Mornings",
    category: "Luxury Stays",
    image: MEDIA_ASSETS.gallery.moment5,
    alt: "Private forest-view balcony sit-out at Dandeli Kalivana Resort",
    spanClass: "md:col-span-2 md:row-span-1",
  },
  {
    id: "g7",
    title: "Poolside Lantern Evenings",
    category: "Nightlife & Dining",
    image: MEDIA_ASSETS.gallery.moment8,
    alt: "Candlelit poolside table outside deluxe rooms at Dandeli Kalivana Resort",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g8",
    title: "Canopy Zip-Line Flight",
    category: "Aerial Thrills",
    image: MEDIA_ASSETS.gallery.moment9,
    alt: "Zip-lining above the Dandeli rainforest canopy",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g9",
    title: "Sunset Cottage Sanctuary",
    category: "Private Cottages",
    image: MEDIA_ASSETS.gallery.moment10,
    alt: "Luxury cottage under a golden-pink Dandeli sunset sky",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g10",
    title: "Misty Morning Kayaking",
    category: "Kali River",
    image: MEDIA_ASSETS.gallery.moment11,
    alt: "Kayaking and coracle rides on the calm Kali River",
    spanClass: "md:col-span-1 md:row-span-1",
  },
  {
    id: "g11",
    title: "Illuminated Dining Pavilion",
    category: "Malnad Hospitality",
    image: MEDIA_ASSETS.gallery.moment6,
    alt: "Illuminated stone walkway to the dining pavilion at Dandeli Kalivana Resort",
    spanClass: "md:col-span-2 md:row-span-1",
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
    alt: "Supa Dam reservoir valley view in Dandeli, Karnataka",
  },
  {
    id: "sykes-point",
    name: "Sykes Point",
    distance: "~28 km from Resort",
    highlight: "Golden Sunset Over Kali Valley",
    description:
      "A cliffside viewpoint overlooking the confluence of the Kali and Nagjhiri rivers—unrivaled for golden-hour photography.",
    image: MEDIA_ASSETS.attractions.sykesPoint,
    alt: "Panoramic sunrise and sunset valley view from Sykes Point in Dandeli",
  },
  {
    id: "moulangi-eco-park",
    name: "Moulangi Eco Park",
    distance: "~12 km from Resort",
    highlight: "Towering Bamboo Groves & River Rapids",
    description:
      "A tranquil riverside sanctuary lined with giant bamboo clusters, forest trails, and crystal-clear streams.",
    image: MEDIA_ASSETS.attractions.moulangiEcoPark,
    alt: "Lush green grounds and forest canopy near Moulangi Eco Park, Dandeli",
  },
  {
    id: "kavala-caves",
    name: "Kavala Caves",
    distance: "~25 km from Resort",
    highlight: "Ancient Limestone Caves & Stalagmites",
    description:
      "Descend 375 steps through dense forest to explore volcanic limestone caverns illuminated by natural sun shafts.",
    image: MEDIA_ASSETS.attractions.kavalaCaves,
    alt: "Kavala Caves limestone stalagmite formations in Dandeli forest",
  },
  {
    id: "crocodile-park",
    name: "Dandeli Crocodile Park",
    distance: "~14 km from Resort",
    highlight: "Wild Mugger Crocodiles on Kali Banks",
    description:
      "Observe wild mugger crocodiles basking along the sunlit banks and calm eddies of the Kali River.",
    image: MEDIA_ASSETS.attractions.crocodilePark,
    alt: "Wild crocodiles along the Kali River banks at Dandeli Crocodile Park",
  },
  {
    id: "ulavi-caves",
    name: "Ulavi Caves",
    distance: "~45 km from Resort",
    highlight: "Sacred Heritage Caves & Rainforest Trek",
    description:
      "Historic spiritual caves tucked deep inside lush monsoon-moss canyons and misty Western Ghats trails.",
    image: MEDIA_ASSETS.attractions.ulaviCaves,
    alt: "Ulavi Caves moss-draped entrance along the Western Ghats forest trail",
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
      "Dandeli is a year-round destination, with October to May offering the finest weather for Kali River white-water rafting, zip-lining, kayaking, and jungle safaris. Monsoon (June to September) transforms the Western Ghats into a lush emerald paradise ideal for nature lovers, fire camping nights, and misty forest stays.",
  },
  {
    question: "Is white-water rafting in Dandeli safe for beginners and non-swimmers?",
    answer:
      "Yes! All rafting expeditions on the Kali River are led by certified, experienced river guides. Every guest is fitted with a high-buoyancy life jacket, helmet, and paddle, and receives a thorough safety briefing before entering the Grade II and III rapids—making it safe and thrilling even for first-timers and non-swimmers.",
  },
  {
    question: "Do you offer custom packages for couples, families, college groups, and corporate teams?",
    answer:
      "Absolutely. Dandeli Kalivana Resort tailors all-inclusive stay, Malnad buffet, and adventure itineraries for romantic couple getaways in Luxury Cottages, family holidays in Deluxe Poolside Rooms, and high-energy college or corporate offsites in Commando Tents and Group Dormitories. Message us on WhatsApp at +91 99458 91026 for a custom itinerary.",
  },
  {
    question: "How far is Dandeli Kalivana Resort from Goa, Belagavi, and Hubli?",
    answer:
      "Dandeli is remarkably well connected: approximately 115 km (2.5 to 3 hours) from Goa (Dabolim/Mopa), 90 km (2 hours) from Belagavi Airport, and 75 km (1.5 hours) from Hubli Airport & Railway Junction. Overnight buses and trains also run regularly from Bengaluru and Pune.",
  },
  {
    question: "What meals and on-site experiences are included during the stay?",
    answer:
      "Stays include authentic Malnad-style vegetarian and non-vegetarian buffet meals (breakfast, lunch, evening tea/snacks, and dinner), along with access to our swimming pool, rain dance with DJ music, evening fire camping/bonfire, and indoor/outdoor games like archery, table tennis, carrom, and chess.",
  },
];
