// Placeholder for destination, package, and agency data
export const destinations = [
  {
    id: 'munnar',
    name: 'Munnar',
    region: 'Idukki Highlands',
    tagline: 'Emerald tea carpets & mist-kissed peaks',
    image: '/images/munnar.jpg',
    gallery: ['/images/munnar.jpg', '/images/waterfall.jpg', '/images/adventure.jpg'],
    shortDescription:
      'Rolling emerald tea estates draped in silver mist at 1,600 meters in the Western Ghats.',
    fullDescription:
      'Once the summer sanctuary of the British Raj in South India, Munnar enchants travellers with endless velvety contours of heritage tea gardens, shola forests, and crisp mountain air scented with cardamom and wild eucalyptus.',
    bestTime: 'September – May',
    altitude: '1,600 m above sea level',
    attractions: [
      'Eravikulam National Park',
      'Kolukkumalai Sunrise Point',
      'Mattupetty Dam & Echo Point',
      'Tata Tea Museum & Heritage Estates',
      'Top Station Panoramic Ridge',
    ],
    experienceType: 'Hill Station Escapes',
    packageCount: 14,
  },
  {
    id: 'wayanad',
    name: 'Wayanad',
    region: 'Northern Western Ghats',
    tagline: 'Primeval rainforests & spice-scented valleys',
    image: '/images/wayanad.jpg',
    gallery: ['/images/wayanad.jpg', '/images/waterfall.jpg', '/images/thekkady.jpg'],
    shortDescription:
      'Ancient caves, cascading jungle waterfalls, and cloud-wrapped peaks across tranquil coffee estates.',
    fullDescription:
      'Tucked high along the verdant northern plateau of Kerala, Wayanad blends prehistoric heritage with unspoiled biodiversity. Wake to hornbill calls in luxury treehouse retreats and trek toward heart-shaped glacial lakes.',
    bestTime: 'October – May',
    altitude: '1,100 m – 2,100 m',
    attractions: [
      'Chembra Peak & Heart Lake',
      'Edakkal Prehistoric Caves',
      'Soochipara Three-Tier Waterfalls',
      'Banasura Sagar Reservoir',
      'Kuruva Dweep River Islands',
    ],
    experienceType: 'Adventure Trips',
    packageCount: 10,
  },
  {
    id: 'alleppey',
    name: 'Alleppey',
    region: 'Kuttanad Backwaters',
    tagline: 'Golden-hour houseboats & palm-fringed canals',
    image: '/images/alleppey.jpg',
    gallery: ['/images/alleppey.jpg', '/images/kumarakom.jpg', '/images/hero-kerala.jpg'],
    shortDescription:
      'Glide aboard handcrafted wooden kettuvallams through tranquil lagoons and emerald paddy fields.',
    fullDescription:
      'Celebrated as the Venice of the East, Alappuzha invites you to slow down to the gentle rhythm of oars and lapping backwaters. Savor freshly caught karimeen pollichathu aboard a private luxury houseboat under lantern-lit skies.',
    bestTime: 'November – March',
    altitude: 'Sea level lagoons',
    attractions: [
      'Private Kettuvallam Backwater Cruise',
      'Punnamada Lake & Snake Boat Grounds',
      'Kuttanad Below-Sea-Level Paddy Fields',
      'Marari White-Sand Coastal Village',
      'Alappuzha Heritage Lighthouse',
    ],
    experienceType: 'Backwater Experiences',
    packageCount: 18,
  },
  {
    id: 'thekkady',
    name: 'Thekkady',
    region: 'Periyar Tiger Reserve',
    tagline: 'Wild elephant corridors & aromatic spice gardens',
    image: '/images/thekkady.jpg',
    gallery: ['/images/thekkady.jpg', '/images/wayanad.jpg', '/images/culture.jpg'],
    shortDescription:
      'Misty Periyar lake safaris, primeval bamboo groves, and centuries-old pepper and cardamom trails.',
    fullDescription:
      'Home to the iconic Periyar Wildlife Sanctuary, Thekkady offers rare encounters with Asian elephant herds along shimmering lake shores alongside immersive sensory walks through organic black pepper, vanilla, and cinnamon plantations.',
    bestTime: 'September – April',
    altitude: '900 m – 1,800 m',
    attractions: [
      'Periyar Lake Morning Boat Safari',
      'Bamboo Rafting & Border Hiking',
      'Kumily Organic Spice Plantations',
      'Gavi Eco-Tourism Forest Trail',
      'Kadathanadan Kalari & Kathakali Centre',
    ],
    experienceType: 'Wildlife and Nature',
    packageCount: 9,
  },
  {
    id: 'kochi',
    name: 'Kochi',
    region: 'Malabar Coast',
    tagline: 'Cantilevered fishing nets & colonial heritage',
    image: '/images/kochi.jpg',
    gallery: ['/images/kochi.jpg', '/images/culture.jpg', '/images/alleppey.jpg'],
    shortDescription:
      'Port-city elegance uniting Portuguese courtyards, contemporary art galleries, and sunset harbor breezes.',
    fullDescription:
      'For over six centuries, Kochi has welcomed spice merchants, explorers, and artisans from across the oceans. Stroll cobblestone lanes past Dutch palaces, boutique courtyard cafes, and iconic Chinese fishing nets glowing at dusk.',
    bestTime: 'October – March',
    altitude: 'Coastal harbor',
    attractions: [
      'Fort Kochi Chinese Fishing Nets',
      'Mattancherry Dutch Palace & Jew Town',
      'St. Francis Church & Santa Cruz Basilica',
      'Kerala Kathakali Heritage Theatre',
      'Marine Drive Sunset Promenade',
    ],
    experienceType: 'Cultural Experiences',
    packageCount: 12,
  },
  {
    id: 'varkala',
    name: 'Varkala',
    region: 'Southern Arabian Cliffs',
    tagline: 'Dramatic red laterite cliffs & turquoise surf',
    image: '/images/varkala.jpg',
    gallery: ['/images/varkala.jpg', '/images/kovalam.jpg', '/images/kochi.jpg'],
    shortDescription:
      'Sculpted coastal cliffs lined with oceanfront cafes, mineral springs, and golden sunset sands.',
    fullDescription:
      'Unlike anywhere else on the Indian coastline, Varkala’s towering red laterite cliffs plunge dramatically toward the Arabian Sea. Spend mornings in cliffside yoga pavilions, afternoons riding gentle surf, and evenings dining above the tide.',
    bestTime: 'October – March',
    altitude: 'Coastal cliffside',
    attractions: [
      'Varkala North Cliff Promenade',
      'Papanasam Mineral Spring Beach',
      'Kappil Backwater & Sea Confluence',
      'Jatayu Earth’s Center Sculpture Park',
      'Anjengo Colonial Fort & Lighthouse',
    ],
    experienceType: 'Beach Holidays',
    packageCount: 11,
  },
  {
    id: 'kovalam',
    name: 'Kovalam',
    region: 'Travancore Coast',
    tagline: 'Crescent coves & iconic striped lighthouse',
    image: '/images/kovalam.jpg',
    gallery: ['/images/kovalam.jpg', '/images/varkala.jpg', '/images/hero-kerala.jpg'],
    shortDescription:
      'Three sheltered palm-fringed bays ideal for Ayurvedic wellness retreats and unhurried seaside luxury.',
    fullDescription:
      'A timeless favorite of discerning ocean travelers, Kovalam pairs golden crescent bays with world-renowned Ayurvedic spa sanctuaries and panoramic ocean vistas from the red-and-white Vizhinjam Lighthouse.',
    bestTime: 'October – March',
    altitude: 'Coastal bay',
    attractions: [
      'Lighthouse Beach & Vizhinjam Tower',
      'Hawah & Samudra Crescent Bays',
      'Vizhinjam Marine Rock-Cut Cave',
      'Poovar Golden Estuary Island',
      'Traditional Ayurvedic Wellness Resorts',
    ],
    experienceType: 'Beach Holidays',
    packageCount: 9,
  },
  {
    id: 'kumarakom',
    name: 'Kumarakom',
    region: 'Vembanad Lake',
    tagline: 'Serene lagoon sanctuaries & mangrove islands',
    image: '/images/kumarakom.jpg',
    gallery: ['/images/kumarakom.jpg', '/images/alleppey.jpg', '/images/hero-kerala.jpg'],
    shortDescription:
      'Upscale lakefront villas, migratory bird sanctuaries, and whisper-quiet canoe journeys at dawn.',
    fullDescription:
      'Set along the expansive eastern shores of Vembanad Lake, Kumarakom defines quiet coastal luxury. Stay in heritage wooden pool villas overlooking lotus lagoons and explore narrow village waterways by traditional country canoe.',
    bestTime: 'November – February',
    altitude: 'Lakeside sanctuary',
    attractions: [
      'Kumarakom Bird Sanctuary',
      'Vembanad Lake Sunset Yacht Cruise',
      'Pathiramanal Emerald Island',
      'Aruvikkuzhi Forest Waterfalls',
      'Country Canoe Village Canal Tour',
    ],
    experienceType: 'Backwater Experiences',
    packageCount: 13,
  },
];

export const experiences = [
  {
    id: 'hill-station',
    title: 'Hill Station Escapes',
    subtitle: 'Munnar · Wayanad · Vagamon',
    description:
      'Private tea-estate bungalows, misty ridge sunrises, and cool highland tranquility above the clouds.',
    image: '/images/munnar.jpg',
    filterType: 'Luxury',
    curatedCount: '18 Curated Journeys',
  },
  {
    id: 'backwater',
    title: 'Backwater Experiences',
    subtitle: 'Alleppey · Kumarakom · Ashtamudi',
    description:
      'Handcrafted luxury kettuvallam cruises, sunset lake dining, and intimate dawn canoe explorations.',
    image: '/images/alleppey.jpg',
    filterType: 'Honeymoon',
    curatedCount: '22 Curated Journeys',
  },
  {
    id: 'beach',
    title: 'Beach Holidays',
    subtitle: 'Varkala · Kovalam · Marari',
    description:
      'Cliffside oceanfront villas, Ayurvedic coastal sanctuaries, and uninterrupted Arabian Sea horizons.',
    image: '/images/varkala.jpg',
    filterType: 'Wellness',
    curatedCount: '15 Curated Journeys',
  },
  {
    id: 'wildlife',
    title: 'Wildlife and Nature',
    subtitle: 'Thekkady · Silent Valley · Athirappilly',
    description:
      'Guided Periyar boat safaris, rainforest canopy stays, and cascading jungle waterfalls.',
    image: '/images/thekkady.jpg',
    filterType: 'Family',
    curatedCount: '11 Curated Journeys',
  },
  {
    id: 'adventure',
    title: 'Adventure Trips',
    subtitle: 'Wayanad · Munnar · Kolukkumalai',
    description:
      'Crystal-river kayaking, high-altitude jeep trails, and guided Western Ghats summit treks.',
    image: '/images/adventure.jpg',
    filterType: 'Adventure',
    curatedCount: '14 Curated Journeys',
  },
  {
    id: 'cultural',
    title: 'Cultural Experiences',
    subtitle: 'Fort Kochi · Thrissur · Malabar',
    description:
      'Classical Kathakali performances, heritage spice walks, and centuries-old temple architecture.',
    image: '/images/culture.jpg',
    filterType: 'Cultural',
    curatedCount: '12 Curated Journeys',
  },
];

export const agencies = [
  {
    id: 'malabar-heritage',
    name: 'Malabar Heritage Voyages',
    location: 'Fort Kochi, Ernakulam',
    established: '2012',
    rating: 4.9,
    reviewCount: 342,
    packagesOffered: 16,
    specialty: 'Luxury Heritage & Highland Trails',
    badge: 'Premier Partner',
    description:
      'Boutique curators crafting bespoke luxury itineraries across Munnar tea estates, colonial Kochi, and private backwater yachts.',
    image: '/images/kochi.jpg',
    contactEmail: 'concierge@malabarheritage.in',
    phone: '+91 484 221 4890',
  },
  {
    id: 'backwater-royale',
    name: 'Backwater Royale Expeditions',
    location: 'Punnamada, Alleppey',
    established: '2015',
    rating: 4.8,
    reviewCount: 289,
    packagesOffered: 14,
    specialty: 'Private Houseboats & Lagoon Villas',
    badge: 'Backwater Specialist',
    description:
      'Owned by third-generation houseboat builders, offering ultra-private luxury kettuvallam charters across Alleppey and Kumarakom.',
    image: '/images/alleppey.jpg',
    contactEmail: 'voyages@backwaterroyale.in',
    phone: '+91 477 226 3910',
  },
  {
    id: 'western-ghats-trails',
    name: 'Western Ghats Trails & Retreats',
    location: 'Chinnakanal, Munnar',
    established: '2017',
    rating: 4.9,
    reviewCount: 215,
    packagesOffered: 12,
    specialty: 'Tea Estate Stays & Cloud Treks',
    badge: 'Eco-Luxury Certified',
    description:
      'Highland specialists unlocking private tea planter bungalows, Kolukkumalai dawn safaris, and hidden waterfall retreats.',
    image: '/images/munnar.jpg',
    contactEmail: 'hello@westernghatstrails.in',
    phone: '+91 4865 230 740',
  },
  {
    id: 'travancore-luxury',
    name: 'Travancore Luxury Escapes',
    location: 'Kovalam, Thiruvananthapuram',
    established: '2014',
    rating: 4.7,
    reviewCount: 198,
    packagesOffered: 11,
    specialty: 'Coastal Cliff Resorts & Ayurveda',
    badge: 'Wellness Curator',
    description:
      'Seamless coastal journeys blending Varkala’s dramatic cliffs, Kovalam’s crescent bays, and authentic physician-led Ayurveda.',
    image: '/images/kovalam.jpg',
    contactEmail: 'stays@travancoreluxury.in',
    phone: '+91 471 248 5120',
  },
  {
    id: 'spice-coast-signature',
    name: 'Spice Coast Signature Tours',
    location: 'Kumily, Thekkady',
    established: '2016',
    rating: 4.8,
    reviewCount: 176,
    packagesOffered: 10,
    specialty: 'Wildlife Safaris & Spice Heritage',
    badge: 'Nature & Culture',
    description:
      'Naturalist-led wildlife expeditions in Periyar paired with intimate culinary immersions in Kerala’s historic spice highlands.',
    image: '/images/thekkady.jpg',
    contactEmail: 'explore@spicecoast.in',
    phone: '+91 4869 222 615',
  },
  {
    id: 'wayana-mist',
    name: 'Wayana Mist Eco-Journeys',
    location: 'Kalpetta, Wayanad',
    established: '2019',
    rating: 4.8,
    reviewCount: 144,
    packagesOffered: 9,
    specialty: 'Rainforest Canopy & Adventure',
    badge: 'Boutique Explorer',
    description:
      'Architectural rainforest lodges, river kayaking expeditions, and curated cultural walks through Wayanad’s emerald valleys.',
    image: '/images/wayanad.jpg',
    contactEmail: 'journeys@wayanamist.in',
    phone: '+91 4936 204 880',
  },
];

export const packages = [
  {
    id: 'pkg-munnar-mist-royal',
    title: 'Munnar Cloudscape & Planter’s Bungalow Retreat',
    destination: 'Munnar',
    agencyId: 'malabar-heritage',
    agencyName: 'Malabar Heritage Voyages',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 34500,
    travelType: 'Luxury',
    rating: 4.9,
    reviewCount: 84,
    hotelCategory: '5-Star Heritage Tea Bungalow',
    mealsIncluded: 'Breakfast & Private Tea-Estate Dinner',
    transport: 'Chauffeur-driven Toyota Innova Hycross',
    groupSize: 'Private (2–6 Guests)',
    image: '/images/munnar.jpg',
    gallery: ['/images/munnar.jpg', '/images/waterfall.jpg', '/images/hero-kerala.jpg', '/images/adventure.jpg'],
    summary:
      'Wake above a sea of morning clouds in a restored 1920s British planter’s bungalow surrounded by organic high-grown tea gardens, complete with a private sunrise ridge expedition.',
    highlights: [
      'Private sunrise 4x4 ascent to Kolukkumalai Tea Estate',
      'Guided tea-tasting session with master sommelier',
      'Eravikulam National Park Nilgiri Tahr wildlife walk',
      'Candlelight estate dinner overlooking misty valleys',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Scenic Ascent into the Tea Highlands',
        description:
          'Private chauffeur pickup from Cochin Airport. Pause along the lush Cheeyappara and Valara waterfalls before checking into your heritage tea bungalow in Munnar.',
        stay: 'Windermere Heritage Tea Estate, Munnar',
        meals: 'Welcome High Tea & Dinner',
      },
      {
        day: 2,
        title: 'Kolukkumalai Sunrise & Heritage Tea Craft',
        description:
          'Pre-dawn 4x4 journey to the world’s highest organic tea plantation at Kolukkumalai, followed by a private artisan tea tasting and afternoon garden leisure.',
        stay: 'Windermere Heritage Tea Estate, Munnar',
        meals: 'Breakfast & Estate Dinner',
      },
      {
        day: 3,
        title: 'Eravikulam Sanctuary & Top Station Panorama',
        description:
          'Morning walk through rolling shola grasslands inside Eravikulam National Park, scenic lakeside boating at Mattupetty, and sunset views from Top Station.',
        stay: 'Windermere Heritage Tea Estate, Munnar',
        meals: 'Breakfast & Farewell Dinner',
      },
      {
        day: 4,
        title: 'Mist-Laden Morning & Departure',
        description:
          'Leisurely highland breakfast overlooking the valley before a scenic descent back to Kochi or onward connection to the backwaters.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '3 nights accommodation in a Luxury Estate Suite',
      'Private air-conditioned SUV with English-speaking chauffeur',
      'Kolukkumalai 4x4 sunrise jeep charter',
      'Eravikulam National Park priority entry passes',
      'Daily gourmet breakfast & curated estate dinners',
    ],
    excluded: [
      'Airfare or rail tickets to Kochi',
      'Personal spa treatments and laundry',
      'Camera fees at wildlife sanctuaries',
      'Travel insurance',
    ],
    reviews: [
      {
        author: 'Ananya & Vikram Nair',
        location: 'Bengaluru',
        rating: 5,
        date: 'November 2026',
        comment:
          'Waking up to clouds drifting across our bungalow veranda was unforgettable. Malabar Heritage handled every transfer seamlessly.',
      },
      {
        author: 'Elena Rostova',
        location: 'London, UK',
        rating: 5,
        date: 'October 2026',
        comment:
          'The Kolukkumalai sunrise felt like standing on the roof of the world. Worth every rupee for the private tea sommelier session.',
      },
    ],
  },
  {
    id: 'pkg-munnar-ghats-explorer',
    title: 'Munnar Shola Trails & Waterfall Discovery',
    destination: 'Munnar',
    agencyId: 'western-ghats-trails',
    agencyName: 'Western Ghats Trails & Retreats',
    duration: '3 Days / 2 Nights',
    days: 3,
    price: 21800,
    travelType: 'Adventure',
    rating: 4.8,
    reviewCount: 62,
    hotelCategory: '4-Star Boutique Mountain Resort',
    mealsIncluded: 'Daily Breakfast',
    transport: 'Private Sedan / SUV',
    groupSize: '2–8 Guests',
    image: '/images/waterfall.jpg',
    gallery: ['/images/waterfall.jpg', '/images/munnar.jpg', '/images/adventure.jpg'],
    summary:
      'An invigorating highland escape combining guided ridge hikes, hidden forest cascades, and boutique eco-resort comfort in the heart of Munnar.',
    highlights: [
      'Guided Lakshmi Hills ridge trek with local naturalist',
      'Lakkam & Athukkad waterfall viewpoints',
      'Private spice & cardamom plantation walk',
      'Evening bonfire and highland barbecue',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Waterfalls & Boutique Mountain Check-In',
        description:
          'Scenic drive past Athukkad and Valara cascades, arriving at your hillside glass-fronted cottage with panoramic valley views.',
        stay: 'Cloud Canopy Boutique Resort, Munnar',
        meals: 'Welcome Drink & Bonfire',
      },
      {
        day: 2,
        title: 'Lakshmi Hills Ridge Hike & Tea Trails',
        description:
          'Half-day guided trek through emerald tea carpets and shola ridges, followed by a visit to the historic Tea Museum.',
        stay: 'Cloud Canopy Boutique Resort, Munnar',
        meals: 'Breakfast',
      },
      {
        day: 3,
        title: 'Cardamom Forest Walk & Return',
        description:
          'Morning walk through aromatic cardamom trails before your private afternoon transfer back to Kochi.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '2 nights in a Valley-View Boutique Cottage',
      'Certified mountain naturalist for Lakshmi Hills trek',
      'Private AC vehicle for all transfers and sightseeing',
      'Daily breakfast',
    ],
    excluded: [
      'Lunches and personal snacks',
      'Park entry tickets payable locally',
      'Tips and personal expenses',
    ],
    reviews: [
      {
        author: 'Rohan Deshmukh',
        location: 'Mumbai',
        rating: 5,
        date: 'December 2026',
        comment:
          'Fantastic guided trek! Our naturalist knew every bird call and hidden trail away from the tourist crowds.',
      },
    ],
  },
  {
    id: 'pkg-alleppey-royale-cruise',
    title: 'Alleppey Sovereign Luxury Kettuvallam Charter',
    destination: 'Alleppey',
    agencyId: 'backwater-royale',
    agencyName: 'Backwater Royale Expeditions',
    duration: '3 Days / 2 Nights',
    days: 3,
    price: 38900,
    travelType: 'Honeymoon',
    rating: 4.9,
    reviewCount: 112,
    hotelCategory: 'Ultra-Luxury Private Houseboat & Lagoon Villa',
    mealsIncluded: 'All Meals (Private Onboard Chef)',
    transport: 'Luxury AC Sedan + Private Boat Charter',
    groupSize: 'Private Couple / Family',
    image: '/images/alleppey.jpg',
    gallery: ['/images/alleppey.jpg', '/images/kumarakom.jpg', '/images/hero-kerala.jpg'],
    summary:
      'Sail exclusively through secluded Kuttanad waterways aboard a hand-crafted glass-walled luxury houseboat with an onboard personal chef and sunset upper-deck lounge.',
    highlights: [
      '100% private single-suite luxury kettuvallam cruise',
      'Onboard master chef preparing fresh coastal seafood',
      'Sunrise country-canoe ride into narrow village canals',
      '1 night at a boutique Marari coastal pool villa',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Board Your Private Sovereign Houseboat',
        description:
          'Warm tender-coconut welcome at Punnamada Jetty. Glide through palm-fringed canals, stopping at tranquil paddy embankments as sunset paints Vembanad Lake gold.',
        stay: 'Backwater Royale Signature Houseboat',
        meals: 'Traditional Sadya Lunch, High Tea & Candlelight Dinner',
      },
      {
        day: 2,
        title: 'Dawn Canoe Safari & Marari Beach Sanctuary',
        description:
          'Step onto a narrow wooden canoe at sunrise to explore hidden village waterways, then transfer to a serene coastal pool villa along Marari’s quiet sands.',
        stay: 'Marari Palm Sanctuary Villa',
        meals: 'Breakfast & Coastal Dinner',
      },
      {
        day: 3,
        title: 'Ayurvedic Morning & Departure',
        description:
          'Enjoy an unhurried oceanfront breakfast and complimentary 45-minute Ayurvedic foot therapy before departure.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '1 night exclusive private luxury houseboat with full-time crew & chef',
      '1 night beachfront luxury villa in Marari',
      'Dawn village canoe excursion',
      'All onboard gourmet Kerala meals',
      'Private chauffeur transfers from Kochi',
    ],
    excluded: [
      'Flight tickets',
      'Additional Ayurvedic spa therapies',
      'Alcoholic beverages',
    ],
    reviews: [
      {
        author: 'Meera & Siddharth Rao',
        location: 'Hyderabad',
        rating: 5,
        date: 'November 2026',
        comment:
          'Our honeymoon highlight. The houseboat felt like a floating boutique hotel and the chef’s pearl-spot fish curry was extraordinary.',
      },
    ],
  },
  {
    id: 'pkg-alleppey-malabar-breeze',
    title: 'Alleppey & Kumarakom Backwater Duet',
    destination: 'Alleppey',
    agencyId: 'malabar-heritage',
    agencyName: 'Malabar Heritage Voyages',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 42500,
    travelType: 'Luxury',
    rating: 4.8,
    reviewCount: 74,
    hotelCategory: '5-Star Lakeside Resort + Premium Houseboat',
    mealsIncluded: 'Breakfast + Full Board on Houseboat',
    transport: 'Private Luxury MPV',
    groupSize: '2–4 Guests',
    image: '/images/kumarakom.jpg',
    gallery: ['/images/kumarakom.jpg', '/images/alleppey.jpg', '/images/hero-kerala.jpg'],
    summary:
      'Pair an overnight luxury houseboat voyage from Alleppey with two unhurried nights at a five-star Vembanad lakeside sanctuary in Kumarakom.',
    highlights: [
      'Overnight deluxe glass-deck houseboat from Alleppey to Kumarakom',
      '2 nights in a heritage lagoon-front pool villa',
      'Guided morning walk at Kumarakom Bird Sanctuary',
      'Private sunset speedboat cruise across Vembanad Lake',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Alleppey Embarkation & Lagoon Voyage',
        description:
          'Board at noon and cruise the broad expanses of Kuttanad canals, anchoring in a quiet palm cove for dinner beneath the stars.',
        stay: 'Malabar Heritage Premium Houseboat',
        meals: 'Lunch, Evening Fritters & Dinner',
      },
      {
        day: 2,
        title: 'Disembark at Kumarakom Lakeside Sanctuary',
        description:
          'Morning cruise across Vembanad Lake, checking into your heritage waterfront villa with private plunge pool and spa access.',
        stay: 'Vembanad Heritage Lagoon Resort',
        meals: 'Breakfast',
      },
      {
        day: 3,
        title: 'Bird Sanctuary & Sunset Lake Cruise',
        description:
          'Guided morning walk through mangrove bird trails, afternoon leisure, and golden-hour private sunset boat ride.',
        stay: 'Vembanad Heritage Lagoon Resort',
        meals: 'Breakfast & Farewell Lagoon Dinner',
      },
      {
        day: 4,
        title: 'Departure to Kochi',
        description: 'Scenic drive back to Kochi airport or railway station.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '1 night private luxury houseboat with full board',
      '2 nights 5-star Kumarakom resort stay',
      'Guided Kumarakom Bird Sanctuary tour',
      'Private AC Innova transfers',
    ],
    excluded: [
      'Airfare',
      'Optional Ayurvedic therapies',
      'Personal purchases',
    ],
    reviews: [
      {
        author: 'Dr. Arvind Krishnan',
        location: 'Chennai',
        rating: 5,
        date: 'October 2026',
        comment:
          'Effortless coordination between the houseboat crew and the Kumarakom resort. Truly restorative.',
      },
    ],
  },
  {
    id: 'pkg-wayanad-canopy',
    title: 'Wayanad Rainforest Treehouse & Peak Odyssey',
    destination: 'Wayanad',
    agencyId: 'wayana-mist',
    agencyName: 'Wayana Mist Eco-Journeys',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 29400,
    travelType: 'Adventure',
    rating: 4.9,
    reviewCount: 58,
    hotelCategory: 'Luxury Rainforest Canopy Lodge',
    mealsIncluded: 'Breakfast & Rainforest Dinner',
    transport: 'Private 4x4 / SUV',
    groupSize: '2–6 Guests',
    image: '/images/wayanad.jpg',
    gallery: ['/images/wayanad.jpg', '/images/adventure.jpg', '/images/waterfall.jpg'],
    summary:
      'Immerse yourself in Wayanad’s untouched rainforest canopy with luxury treehouse living, Chembra Peak trekking, and river kayaking.',
    highlights: [
      '2 nights in a designer rainforest treehouse villa',
      'Guided trek to Chembra’s heart-shaped mountain lake',
      'Crystal-water river kayaking through Kabini tributaries',
      'Private lantern-lit excursion to Edakkal Caves',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in the Emerald Canopy',
        description:
          'Check into your elevated rainforest sanctuary overlooking misty coffee slopes, followed by an evening dusk wildlife walk.',
        stay: 'Wayana Mist Canopy Villas',
        meals: 'Dinner',
      },
      {
        day: 2,
        title: 'Chembra Peak Summit & Heart Lake',
        description:
          'Guided morning ascent across rolling grasslands to the famed heart-shaped lake, returning for an afternoon herbal steam bath.',
        stay: 'Wayana Mist Canopy Villas',
        meals: 'Breakfast & Dinner',
      },
      {
        day: 3,
        title: 'Edakkal Caves & River Kayaking',
        description:
          'Explore 6,000-year-old Neolithic carvings at Edakkal Caves before an exhilarating guided kayak session along tranquil forest streams.',
        stay: 'Wayana Mist Canopy Villas',
        meals: 'Breakfast & Dinner',
      },
      {
        day: 4,
        title: 'Banasura Reservoir & Departure',
        description:
          'Morning coffee estate walk and quick scenic stop at Banasura Sagar Dam en route to Calicut or Mysuru.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '3 nights luxury rainforest canopy accommodation',
      'Chembra Peak trekking permits & certified guide',
      'River kayaking gear and safety instructor',
      'Private SUV transfers',
    ],
    excluded: [
      'Flights / Train tickets',
      'Lunches during excursions',
      'Personal expenses',
    ],
    reviews: [
      {
        author: 'Nikhil & Tara Menon',
        location: 'Pune',
        rating: 5,
        date: 'December 2026',
        comment:
          'Sleeping among misty treetops and kayaking down a quiet emerald river was pure magic.',
      },
    ],
  },
  {
    id: 'pkg-thekkady-wildlife',
    title: 'Thekkady Periyar Wildlife & Spice Trail',
    destination: 'Thekkady',
    agencyId: 'spice-coast-signature',
    agencyName: 'Spice Coast Signature Tours',
    duration: '3 Days / 2 Nights',
    days: 3,
    price: 24600,
    travelType: 'Family',
    rating: 4.8,
    reviewCount: 67,
    hotelCategory: '4-Star Jungle Spice Resort',
    mealsIncluded: 'Breakfast & Spice-Infused Dinner',
    transport: 'Private AC SUV',
    groupSize: '2–8 Guests',
    image: '/images/thekkady.jpg',
    gallery: ['/images/thekkady.jpg', '/images/culture.jpg', '/images/waterfall.jpg'],
    summary:
      'Spot wild elephant herds along Periyar Lake, walk organic spice estates with local planters, and witness evening Kathakali and Kalaripayattu artistry.',
    highlights: [
      'Priority morning Periyar Lake wildlife boat safari',
      'Guided organic cardamom, vanilla & pepper trail',
      'Evening Kathakali classical dance & Kalaripayattu showcase',
      'Gavi forest corridor full-day scenic excursion option',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Spice Highlands Arrival & Cultural Evening',
        description:
          'Arrive in Kumily amid lush pepper vines. Check into your jungle lodge and enjoy reserved front-row seating at a traditional Kathakali & martial arts performance.',
        stay: 'Spice Garden Courtyard Resort, Thekkady',
        meals: 'Kerala Spice Feast Dinner',
      },
      {
        day: 2,
        title: 'Periyar Lake Safari & Bamboo Forest Walk',
        description:
          'Early morning boat cruise across Periyar Tiger Reserve to observe wild elephants, gaur, and hornbills, followed by an afternoon spice estate sensory tour.',
        stay: 'Spice Garden Courtyard Resort, Thekkady',
        meals: 'Breakfast & Dinner',
      },
      {
        day: 3,
        title: 'Morning Mist & Departure',
        description:
          'Visit a local spice market for fresh highland produce before departing for Munnar, Alleppey, or Kochi.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '2 nights in a Spice-Forest Luxury Cottage',
      'Periyar Lake morning cruise tickets',
      'Private guided spice plantation walk',
      'Kathakali & Kalaripayattu cultural show passes',
      'Private AC vehicle throughout',
    ],
    excluded: [
      'Airfare/Rail',
      'Optional elephant camp activities',
      'Lunches',
    ],
    reviews: [
      {
        author: 'Suresh & Kavita Iyer',
        location: 'Chennai',
        rating: 5,
        date: 'November 2026',
        comment:
          'Our kids loved seeing wild elephants by the lake and learning how black pepper and cardamom grow.',
      },
    ],
  },
  {
    id: 'pkg-varkala-cliff-ayurveda',
    title: 'Varkala Laterite Cliff & Ocean Ayurveda Escape',
    destination: 'Varkala',
    agencyId: 'travancore-luxury',
    agencyName: 'Travancore Luxury Escapes',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 31200,
    travelType: 'Wellness',
    rating: 4.8,
    reviewCount: 79,
    hotelCategory: 'Boutique Cliffside Ocean Resort',
    mealsIncluded: 'Breakfast & Wellness Cuisine',
    transport: 'Private AC Sedan',
    groupSize: '1–4 Guests',
    image: '/images/varkala.jpg',
    gallery: ['/images/varkala.jpg', '/images/kovalam.jpg', '/images/alleppey.jpg'],
    summary:
      'Perched atop Varkala’s crimson cliffs above the Arabian Sea, blend sunrise cliffside yoga, traditional Abhyanga therapies, and serene Kappil backwater kayaking.',
    highlights: [
      'Ocean-facing cliffside boutique villa with balcony',
      '2 physician-curated Ayurvedic rejuvenation sessions',
      'Sunset kayak tour where Kappil backwaters meet the sea',
      'Private cliffside seafood dining under coastal stars',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival on the Red Cliffs',
        description:
          'Transfer from Trivandrum Airport to your oceanfront cliff sanctuary. Watch the Arabian sunset from the cliff promenade.',
        stay: 'Clifftop Horizon Boutique Resort, Varkala',
        meals: 'Herbal Welcome & Dinner',
      },
      {
        day: 2,
        title: 'Sunrise Yoga & Ayurvedic Consultation',
        description:
          'Begin with guided ocean-breeze pranayama followed by a dosha consultation and signature warm-oil Abhyanga therapy.',
        stay: 'Clifftop Horizon Boutique Resort, Varkala',
        meals: 'Wellness Breakfast & Dinner',
      },
      {
        day: 3,
        title: 'Kappil Estuary & Golden Coastline',
        description:
          'Morning visit to the picturesque Kappil beach-and-backwater strip, afternoon Shirodhara therapy, and sunset cliff dining.',
        stay: 'Clifftop Horizon Boutique Resort, Varkala',
        meals: 'Breakfast & Cliffside Farewell Dinner',
      },
      {
        day: 4,
        title: 'Final Dip & Departure',
        description:
          'Relaxed oceanfront breakfast before transfer to Trivandrum Airport.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '3 nights ocean-view cliff boutique stay',
      '2 personalized Ayurvedic spa therapies',
      'Daily morning yoga & meditation session',
      'Kappil estuary excursion',
      'Private airport transfers',
    ],
    excluded: [
      'Flight tickets',
      'Additional surf lessons',
      'Personal expenses',
    ],
    reviews: [
      {
        author: 'Claire Bennett',
        location: 'Melbourne, Australia',
        rating: 5,
        date: 'December 2026',
        comment:
          'Watching the Arabian Sea from the cliff edge while sipping fresh ginger tea after Ayurveda felt like heaven.',
      },
    ],
  },
  {
    id: 'pkg-kovalam-lighthouse-luxury',
    title: 'Kovalam Crescent Cove & Poovar Island Sanctuary',
    destination: 'Kovalam',
    agencyId: 'travancore-luxury',
    agencyName: 'Travancore Luxury Escapes',
    duration: '4 Days / 3 Nights',
    days: 4,
    price: 36000,
    travelType: 'Honeymoon',
    rating: 4.7,
    reviewCount: 53,
    hotelCategory: '5-Star Beachfront Spa Resort',
    mealsIncluded: 'Breakfast & Sunset Coastal Dinner',
    transport: 'Private Luxury Sedan',
    groupSize: '2 Guests (Couple)',
    image: '/images/kovalam.jpg',
    gallery: ['/images/kovalam.jpg', '/images/varkala.jpg', '/images/culture.jpg'],
    summary:
      'Indulge in unhurried seaside elegance overlooking Kovalam’s iconic striped lighthouse, paired with a private golden-sand estuary boat cruise at Poovar Island.',
    highlights: [
      'Sea-facing pavilion suite above Lighthouse Beach',
      'Private mangrove & golden estuary cruise at Poovar',
      'Couples’ Ayurvedic spa ritual overlooking the ocean',
      'Heritage walk through Trivandrum’s royal palaces',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Lighthouse Sunset',
        description:
          'Check into your coastal sanctuary in Kovalam and stroll Lighthouse Beach as waves glow beneath the evening beam.',
        stay: 'Travancore Ocean Pavilion, Kovalam',
        meals: 'Seafood Grill Dinner',
      },
      {
        day: 2,
        title: 'Poovar Golden Estuary Excursion',
        description:
          'Private boat journey through serene mangrove waterways to the secluded golden sandbank of Poovar where river meets sea.',
        stay: 'Travancore Ocean Pavilion, Kovalam',
        meals: 'Breakfast',
      },
      {
        day: 3,
        title: 'Royal Heritage & Couples’ Spa Ritual',
        description:
          'Morning heritage tour of Kuthiramalika Palace followed by an afternoon oceanfront Ayurvedic spa ritual.',
        stay: 'Travancore Ocean Pavilion, Kovalam',
        meals: 'Breakfast & Candlelight Beach Dinner',
      },
      {
        day: 4,
        title: 'Seaside Breakfast & Departure',
        description: 'Transfer to Trivandrum Airport with curated Travancore souvenirs.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '3 nights in a Sea-Facing Pavilion Suite',
      'Private Poovar mangrove boat charter',
      '60-minute couples’ Ayurvedic spa therapy',
      'Private chauffeur vehicle throughout',
    ],
    excluded: [
      'Airfare',
      'Lunches and beverages',
      'Monument entry fees',
    ],
    reviews: [
      {
        author: 'Arjun & Rhea Kapoor',
        location: 'New Delhi',
        rating: 5,
        date: 'November 2026',
        comment:
          'Poovar estuary at golden hour was breathtaking, and the Kovalam resort service was impeccable.',
      },
    ],
  },
  {
    id: 'pkg-kochi-cultural-canvas',
    title: 'Fort Kochi Spice Guilds & Kathakali Heritage Trail',
    destination: 'Kochi',
    agencyId: 'malabar-heritage',
    agencyName: 'Malabar Heritage Voyages',
    duration: '3 Days / 2 Nights',
    days: 3,
    price: 22900,
    travelType: 'Cultural',
    rating: 4.9,
    reviewCount: 91,
    hotelCategory: 'Luxury Colonial Heritage Courtyard Hotel',
    mealsIncluded: 'Breakfast & Malabar Culinary Walk',
    transport: 'Private AC Vehicle + Heritage Harbour Ferry',
    groupSize: '2–6 Guests',
    image: '/images/kochi.jpg',
    gallery: ['/images/kochi.jpg', '/images/culture.jpg', '/images/alleppey.jpg'],
    summary:
      'Step inside 500 years of maritime history across Fort Kochi and Mattancherry with private art historians, spice-warehouse walks, and intimate Kathakali backstage access.',
    highlights: [
      'Stay in a restored 17th-century Dutch merchant mansion',
      'Private sunset walk along the Chinese fishing nets',
      'Backstage Kathakali makeup & classical performance',
      'Curated Malabar coastal tasting menu',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Colonial Courtyards & Harbor Dusk',
        description:
          'Check into your heritage mansion in Fort Kochi. Walk the coastal promenade past cantilevered Chinese fishing nets at sunset.',
        stay: 'Bastion Courtyard Heritage Hotel, Fort Kochi',
        meals: 'Malabar Tasting Dinner',
      },
      {
        day: 2,
        title: 'Jew Town Antiques, Palaces & Kathakali',
        description:
          'Morning guided walk through Mattancherry Palace, spice warehouses, and contemporary art cafes, concluding with backstage Kathakali access.',
        stay: 'Bastion Courtyard Heritage Hotel, Fort Kochi',
        meals: 'Breakfast & High Tea',
      },
      {
        day: 3,
        title: 'Harbor Cruise & Departure',
        description:
          'Morning harbor boat excursion past Willingdon and Bolgatty islands before airport transfer.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '2 nights in a Fort Kochi Heritage Suite',
      'Private historian-guided walking tour',
      'Reserved Kathakali theatre & backstage experience',
      'Private harbor cruise and airport transfers',
    ],
    excluded: [
      'Flights',
      'Personal antique shopping',
      'Lunches',
    ],
    reviews: [
      {
        author: 'Marcus Vance',
        location: 'Zurich',
        rating: 5,
        date: 'December 2026',
        comment:
          'Seeing the Kathakali artists prepare backstage before the oil lamps were lit was one of the finest cultural experiences we have ever had.',
      },
    ],
  },
  {
    id: 'pkg-kumarakom-lagoon-zen',
    title: 'Kumarakom Lagoon Sanctuary & Dawn Canoe',
    destination: 'Kumarakom',
    agencyId: 'backwater-royale',
    agencyName: 'Backwater Royale Expeditions',
    duration: '3 Days / 2 Nights',
    days: 3,
    price: 33400,
    travelType: 'Wellness',
    rating: 4.9,
    reviewCount: 64,
    hotelCategory: '5-Star Heritage Lakefront Villa',
    mealsIncluded: 'Breakfast & Lagoon Dinner',
    transport: 'Private Luxury Sedan',
    groupSize: '2–4 Guests',
    image: '/images/kumarakom.jpg',
    gallery: ['/images/kumarakom.jpg', '/images/alleppey.jpg', '/images/hero-kerala.jpg'],
    summary:
      'Pure tranquility along Vembanad Lake: stay in carved-wood waterfront villas, explore mangrove sanctuaries at dawn, and dine beneath coconut palms by lantern light.',
    highlights: [
      'Private lakefront villa overlooking Vembanad waters',
      'Guided dawn country-canoe ride through quiet canals',
      'Sunset yacht sail to Pathiramanal Island',
      'Complimentary traditional oil wellness massage',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival at Vembanad Sanctuary',
        description:
          'Check into your lakeside villa, enjoy a refreshing coconut sorbet by the infinity pool, and cruise out at dusk.',
        stay: 'Emerald Waters Lake Resort, Kumarakom',
        meals: 'Lakeside Dinner',
      },
      {
        day: 2,
        title: 'Dawn Canoe, Bird Trails & Ayurveda',
        description:
          'Glide silently past lotus ponds in a wooden canoe at sunrise, explore the bird sanctuary, and unwind with an afternoon Ayurvedic massage.',
        stay: 'Emerald Waters Lake Resort, Kumarakom',
        meals: 'Breakfast & Dinner',
      },
      {
        day: 3,
        title: 'Unhurried Morning & Departure',
        description:
          'Savor fresh appam and stew by the lake before your private drive back to Kochi.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '2 nights Lakefront Heritage Villa',
      'Dawn village canoe & sunset lake yacht cruise',
      'One 60-minute Ayurvedic wellness session per guest',
      'Private AC Kochi transfers',
    ],
    excluded: [
      'Airfare',
      'Lunches and extra spa sessions',
      'Personal expenses',
    ],
    reviews: [
      {
        author: 'Priya & Karthik Subramanian',
        location: 'Singapore',
        rating: 5,
        date: 'November 2026',
        comment:
          'Absolute peace. No traffic, just bird songs, coconut palms, and shimmering water right outside our veranda.',
      },
    ],
  },
  {
    id: 'pkg-munnar-budget-bliss',
    title: 'Munnar & Athirappilly Emerald Cascade Escape',
    destination: 'Munnar',
    agencyId: 'spice-coast-signature',
    agencyName: 'Spice Coast Signature Tours',
    duration: '5 Days / 4 Nights',
    days: 5,
    price: 27900,
    travelType: 'Family',
    rating: 4.7,
    reviewCount: 48,
    hotelCategory: '4-Star Forest & Tea Estate Resorts',
    mealsIncluded: 'Daily Breakfast',
    transport: 'Private AC Innova',
    groupSize: '2–8 Guests',
    image: '/images/hero-kerala.jpg',
    gallery: ['/images/waterfall.jpg', '/images/munnar.jpg', '/images/hero-kerala.jpg'],
    summary:
      'Combine the roaring majesty of Athirappilly Waterfalls—the Niagara of India—with three restorative nights amid Munnar’s serene tea hills.',
    highlights: [
      'Private rainforest stay overlooking Athirappilly Falls',
      '3 nights in Munnar amid cardamom & tea slopes',
      'Mattupetty Dam boating & Kundala pine forest walk',
      'Family-friendly private SUV transfers throughout',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Kochi to Athirappilly Cascades',
        description:
          'Drive through lush rubber plantations to Athirappilly Waterfalls. Check into a rainforest lodge echoing with cascading water.',
        stay: 'Rainforest Mist Lodge, Athirappilly',
        meals: 'Evening Tea',
      },
      {
        day: 2,
        title: 'Vazhachal Rapids & Ascent to Munnar',
        description:
          'Morning walk by Vazhachal Falls before ascending the scenic misty curves to Munnar.',
        stay: 'Cardamom Crest Resort, Munnar',
        meals: 'Breakfast',
      },
      {
        day: 3,
        title: 'Munnar Tea Gardens & Echo Point',
        description:
          'Explore Mattupetty Lake, Kundala Valley, and the heritage Tea Museum.',
        stay: 'Cardamom Crest Resort, Munnar',
        meals: 'Breakfast',
      },
      {
        day: 4,
        title: 'Eravikulam National Park & Spice Walk',
        description:
          'Morning wildlife walk inside Eravikulam followed by an interactive family spice garden walk.',
        stay: 'Cardamom Crest Resort, Munnar',
        meals: 'Breakfast',
      },
      {
        day: 5,
        title: 'Return to Kochi',
        description: 'Scenic morning return drive to Kochi airport or station.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '4 nights accommodation across Athirappilly & Munnar',
      'Private AC SUV with experienced mountain driver',
      'Daily breakfast',
      'All tolls, parking, and driver allowances',
    ],
    excluded: [
      'Sanctuary and museum entry tickets',
      'Lunches and dinners',
      'Personal expenses',
    ],
    reviews: [
      {
        author: 'Sandeep Menon',
        location: 'Mumbai',
        rating: 5,
        date: 'October 2026',
        comment:
          'Adding Athirappilly before Munnar was brilliant—the waterfall lodge balcony was unforgettable.',
      },
    ],
  },
  {
    id: 'pkg-grand-kerala-signature',
    title: 'Grand Kerala: Munnar, Thekkady & Alleppey Signature',
    destination: 'Alleppey',
    agencyId: 'western-ghats-trails',
    agencyName: 'Western Ghats Trails & Retreats',
    duration: '6 Days / 5 Nights',
    days: 6,
    price: 52500,
    travelType: 'Luxury',
    rating: 4.9,
    reviewCount: 128,
    hotelCategory: '5-Star Estates + Private Houseboat',
    mealsIncluded: 'Breakfast + Houseboat Full Board',
    transport: 'Chauffeur-driven Luxury MPV',
    groupSize: 'Private (2–6 Guests)',
    image: '/images/alleppey.jpg',
    gallery: ['/images/munnar.jpg', '/images/thekkady.jpg', '/images/alleppey.jpg', '/images/kochi.jpg'],
    summary:
      'Kerala’s quintessential luxury triangle: misty tea hills in Munnar, Periyar wildlife in Thekkady, and a private overnight houseboat cruise through Alleppey’s golden backwaters.',
    highlights: [
      '2 nights luxury tea-estate retreat in Munnar',
      '1 night boutique jungle resort in Thekkady with lake safari',
      '1 night private luxury kettuvallam houseboat in Alleppey',
      '1 night colonial courtyard stay in Fort Kochi',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Kochi to Munnar Highlands',
        description: 'Scenic ascent with waterfall stops into Munnar’s emerald tea estates.',
        stay: 'Munnar Planter’s Luxury Retreat',
        meals: 'Dinner',
      },
      {
        day: 2,
        title: 'Munnar Tea Peaks & Wildlife',
        description: 'Eravikulam National Park, Tea Museum, and Mattupetty panorama.',
        stay: 'Munnar Planter’s Luxury Retreat',
        meals: 'Breakfast',
      },
      {
        day: 3,
        title: 'Thekkady Spice Hills & Kathakali',
        description: 'Drive across cardamom ridges to Thekkady for a spice trail and evening Kathakali show.',
        stay: 'Thekkady Forest Pavilion',
        meals: 'Breakfast',
      },
      {
        day: 4,
        title: 'Periyar Dawn Boat & Alleppey Houseboat',
        description: 'Morning Periyar wildlife safari, then descend to Alleppey to board your private kettuvallam.',
        stay: 'Private Luxury Houseboat, Alleppey',
        meals: 'Breakfast, Lunch & Candlelight Dinner',
      },
      {
        day: 5,
        title: 'Alleppey Dawn to Fort Kochi Heritage',
        description: 'Disembark after breakfast for Fort Kochi’s historic lanes and Chinese fishing nets at sunset.',
        stay: 'Fort Kochi Boutique Heritage Hotel',
        meals: 'Breakfast',
      },
      {
        day: 6,
        title: 'Farewell Kochi',
        description: 'Morning antique shopping in Jew Town before airport transfer.',
        stay: 'Departure',
        meals: 'Breakfast',
      },
    ],
    included: [
      '5 nights across Munnar, Thekkady, Alleppey & Kochi',
      'Private AC luxury MPV throughout',
      'All onboard houseboat meals',
      'Periyar boat safari & Kathakali show passes',
    ],
    excluded: [
      'Flights',
      'Lunches on land days',
      'Personal purchases',
    ],
    reviews: [
      {
        author: 'Jonathan & Maya Sterling',
        location: 'Toronto, Canada',
        rating: 5,
        date: 'December 2026',
        comment:
          'Everything you dream about Kerala in six flawlessly paced days—hills, elephants, backwaters, and Fort Kochi.',
      },
    ],
  },
];

export const whyTravelEase = [
  {
    id: 'multi-agency',
    title: 'Curated Kerala Agencies',
    description:
      'Discover vetted local specialists across Kochi, Munnar, Alleppey, and Trivandrum—each bringing deep regional expertise and authentic hospitality.',
  },
  {
    id: 'easy-compare',
    title: 'Effortless Package Comparison',
    description:
      'Evaluate multiple agencies offering journeys to the same destination side by side—comparing stays, duration, inclusions, and transparent pricing.',
  },
  {
    id: 'discovery',
    title: 'Rich Destination Discovery',
    description:
      'Explore mist-draped tea estates, quiet lagoon sanctuaries, crimson cliffs, and wildlife corridors through curated editorial storytelling.',
  },
  {
    id: 'planning',
    title: 'Seamless Travel Planning',
    description:
      'From transparent day-wise itineraries and inclusion breakdowns to unified traveler dashboards, every detail stays effortlessly clear.',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Ananya & Vikram Nair',
    location: 'Bengaluru, India',
    trip: 'Munnar & Alleppey Luxury Circuit',
    rating: 5,
    quote:
      'Comparing two different local agencies for Alleppey and Munnar side-by-side made choosing so clear. Our private kettuvallam houseboat felt like floating inside a painting.',
  },
  {
    id: 2,
    name: 'Elena Rostova',
    location: 'London, United Kingdom',
    trip: 'Munnar Cloudscape Retreat',
    rating: 5,
    quote:
      'TravelEase felt like reading a luxury travel journal rather than a cluttered booking site. Every itinerary detail—from tea tastings to sunrise jeeps—was crystal clear.',
  },
  {
    id: 3,
    name: 'Jonathan & Maya Sterling',
    location: 'Toronto, Canada',
    trip: 'Grand Kerala 6-Day Signature',
    rating: 5,
    quote:
      'Having vetted Kerala boutique agencies in one place gave us confidence from day one. Kochi’s sunset fishing nets and Kumarakom’s quiet mornings stole our hearts.',
  },
  {
    id: 4,
    name: 'Dr. Arvind Krishnan',
    location: 'Chennai, India',
    trip: 'Varkala & Kumarakom Wellness',
    rating: 5,
    quote:
      'The transparent comparison between wellness resorts and coastal packages saved us hours of research. Truly refined presentation from start to finish.',
  },
];
