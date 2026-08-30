/**
 * SUMMER ESCAPE TRAVEL — Destination data
 * Single source of truth for all 5 destination pages.
 * Content is verbatim from the Stitch design files.
 */

export const destinations = [
  /* ================================================================
     BALI — INDONESIA
     ================================================================ */
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    heroLabel: 'Island of the Gods',
    seoTitle: 'Bali Luxury Travel — Summer Escape Travel',
    seoDescription: 'Discover Bali with luxury beachfront resorts, private temple tours, rice terrace walks and Balinese spa experiences. Bespoke packages from Summer Escape Travel.',
    tags: ['beach', 'culture', 'romance', 'wellness'],
    coordinates: { lat: -8.3405, lng: 115.092 },
    alt: 'Lush green rice terraces in Bali with palm trees and tropical vegetation',
    tagline: 'Temples, rice terraces & turquoise shores',
    hero: '/images/img-0010.jpg',
    rating: 4.9,
    reviewsCount: 2400,
    priceFrom: 899,
    duration: '7 Days / 6 Nights',
    quickInfo: [
      { label: 'Location', value: 'Indonesia' },
      { label: 'Best Time', value: 'April – October' },
      { label: 'Temperature', value: '26 – 31°C' },
      { label: 'Currency', value: 'IDR' },
      { label: 'Language', value: 'Indonesian' },
      { label: 'Visa', value: 'Upon request' },
    ],
    aboutImage: '/images/img-0148.jpg',
    aboutTitle: 'Where paradise meets tradition',
    about: [
      'Bali is a lush volcanic island where ancient temples rise from emerald rice terraces and the ocean meets the sky in shades of turquoise. From the surf breaks of Uluwatu to the artistic heart of Ubud, every corner invites you to slow down and soak in the magic.',
      'Our handpicked resorts place you steps from golden sands, while private guides unlock hidden waterfalls, sacred ceremonies and the warmest hospitality in Southeast Asia. Whether you dream of romance, adventure or pure serenity — Bali delivers it all.',
    ],
    stats: [
      { value: 17000, suffix: '+', label: 'Islands in Indonesia' },
      { value: 20000, suffix: '', label: 'Temples on Bali' },
      { value: 2000, suffix: '+', label: 'Years of culture' },
    ],
    included: [
      { icon: 'flight', label: 'Return International Flights' },
      { icon: 'hotel', label: 'Handpicked 5-Star Resorts' },
      { icon: 'restaurant', label: 'Daily Breakfast & Select Dinners' },
      { icon: 'spa', label: 'Balinese Spa Treatment' },
      { icon: 'directions_car', label: 'Private Airport Transfers' },
      { icon: 'support_agent', label: '24/7 Dedicated Concierge' },
    ],
    packages: [
      {
        name: 'Essential Bali',
        price: 699,
        period: 'per person',
        tag: null,
        features: [
          '4-Star Boutique Hotels',
          'Daily Breakfast',
          'Group Tour to Uluwatu',
          'Shared Shuttle Transfers',
        ],
      },
      {
        name: 'Signature Escape',
        price: 999,
        period: 'per person',
        tag: 'MOST POPULAR',
        features: [
          '5-Star Luxury Resorts',
          'All Breakfasts & 3 Dinners',
          'Private Chauffeur for 3 Days',
          'Balinese Spa Treatment 90 min',
          'VIP Airport Fast-Track',
        ],
      },
      {
        name: 'Royal Haven',
        price: 1499,
        period: 'per person',
        tag: null,
        features: [
          'Private Pool Villas Only',
          'Full Board Gourmet Dining',
          'Helicopter Tour of Mt. Batur',
          'Dedicated 24/7 Travel Concierge',
          'Luxury Yacht Excursion',
        ],
      },
    ],
    hotels: [
      {
        name: 'Apurva Kempinski',
        location: 'Nusa Dua',
        price: 450,
        rating: 5.0,
        image: '/images/img-0150.jpg',
        note: 'Clifftop icon with sweeping ocean views',
      },
      {
        name: 'AYANA Resort',
        location: 'Jimbaran',
        price: 380,
        rating: 4.9,
        image: '/images/img-0004.jpg',
        note: 'Famed for its clifftop pools & sunsets',
      },
      {
        name: 'W Bali Seminyak',
        location: 'Seminyak',
        price: 410,
        rating: 4.8,
        image: '/images/img-0176.jpg',
        note: 'Trendsetting beachfront escape',
      },
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Welcome to Paradise',
        text: 'Land in Bali and transfer to your beachfront resort in Nusa Dua. Unwind with a sunset beach dinner as the Indian Ocean paints the sky gold.',
        image: '/images/img-0008.jpg',
      },
      {
        day: 'Day 2',
        title: 'Coastal Wonders',
        text: 'Explore the clifftop temple of Uluwatu, watch the mesmerising Kecak Fire Dance at sunset, and enjoy a legendary seafood BBQ on Jimbaran Beach.',
        image: '/images/img-0035.jpg',
      },
      {
        day: 'Days 3 – 6',
        title: 'Ubud Spirit & Islands',
        text: 'Trek emerald rice terraces, meet the monkeys of the Sacred Forest, and take a day boat trip to the paradise isle of Nusa Penida for crystal bays and dramatic cliffs.',
        image: '/images/img-0026.jpg',
      },
      {
        day: 'Day 7',
        title: 'Farewell Bali',
        text: 'Browse the Ubud art market for treasures, enjoy one final spa ritual, and depart with a heart full of island memories.',
        image: '/images/img-0027.jpg',
      },
    ],
    experiences: [
      {
        title: 'Uluwatu Sunset Temple',
        icon: 'temple_hindu',
        text: 'Perched on a 70-metre cliff, watch the Kecak fire dance as the sun melts into the ocean.',
      },
      {
        title: 'Ubud Rice Terraces',
        icon: 'landscape',
        text: 'Walk the emerald-green Tegallalang terraces with a local guide and meet the farmers.',
      },
      {
        title: 'Nusa Penida Boat Trip',
        icon: 'sailing',
        text: 'Speed across turquoise waters to Kelingking Beach and snorkel with tropical fish.',
      },
      {
        title: 'Balinese Spa Ritual',
        icon: 'spa',
        text: 'Surrender to a 90-minute massage with frangipani oils in a jungle pavilion.',
      },
    ],
    food: [
      { name: 'Nasi Goreng', desc: 'Fragrant fried rice with satay & egg', icon: 'rice_bowl' },
      { name: 'Babi Guling', desc: 'Spit-roast pork with turmeric rice', icon: 'skillet' },
      { name: 'Sate Lilit', desc: 'Minced seafood satay on lemongrass', icon: 'kebab_dining' },
      { name: 'Dadar Gulung', desc: 'Green coconut pandan pancakes', icon: 'cake' },
    ],
    gallery: [
      '/images/img-0010.jpg',
      '/images/img-0148.jpg',
      '/images/img-0027.jpg',
      '/images/img-0035.jpg',
      '/images/img-0004.jpg',
      '/images/img-0176.jpg',
    ],
    reviews: [
      {
        name: 'Sophia Rossi',
        country: 'Italy',
        text: 'Bali exceeded every expectation. The private villa, the spa, the rice terraces at dawn — pure magic from start to finish.',
        rating: 5,
      },
      {
        name: 'Daniel Kim',
        country: 'South Korea',
        text: 'Our honeymoon was flawless. Every detail was handled, and the VIP airport fast-track made arrival effortless.',
        rating: 5,
      },
      {
        name: 'Amelie Laurent',
        country: 'France',
        text: 'The Ubud trek and Nusa Penida day trip were the highlights. Summer Escape truly knows Bali.',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'When is the best time to visit Bali?',
        a: 'April to October offers the driest, sunniest weather — perfect for beaches, temples and island hopping. We can tailor your dates around your preferences.',
      },
      {
        q: 'Is Bali suitable for families and honeymoons?',
        a: 'Absolutely. We curate private pool villas for honeymooners and family-friendly resorts with kids\' clubs and shallow lagoons.',
      },
      {
        q: 'Can I customise my Bali itinerary?',
        a: 'Of course. Every package is fully bespoke — swap days, add destinations like the Gili Islands, or extend your stay at any point.',
      },
    ],
  },

  /* ================================================================
     DUBAI — UAE
     ================================================================ */
  {
    id: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    heroLabel: 'City of Superlatives',
    seoTitle: 'Dubai Luxury Travel — Summer Escape Travel',
    seoDescription: 'Experience Dubai with 5-star hotels, desert safaris, yacht cruises and Burj Khalifa views. Bespoke luxury packages from Summer Escape Travel.',
    tags: ['luxury', 'adventure', 'shopping', 'family'],
    coordinates: { lat: 25.2048, lng: 55.2708 },
    alt: 'Dubai skyline at sunset with Burj Khalifa towering over the city',
    tagline: 'Where the future meets desert luxury',
    hero: '/images/img-0074.jpg',
    rating: 4.9,
    reviewsCount: 1800,
    priceFrom: 999,
    duration: '6 Days / 5 Nights',
    quickInfo: [
      { label: 'Location', value: 'United Arab Emirates' },
      { label: 'Best Time', value: 'November – March' },
      { label: 'Temperature', value: '20 – 35°C' },
      { label: 'Currency', value: 'AED' },
      { label: 'Language', value: 'Arabic & English' },
      { label: 'Visa', value: 'Assistance available' },
    ],
    aboutImage: '/images/img-0077.jpg',
    aboutTitle: "A skyline that touches the clouds",
    about: [
      "Dubai is a city of superlatives — the world's tallest tower, most luxurious hotels and most extravagant malls, all rising from the golden desert. By day, explore futuristic museums and vibrant souks; by night, sail the marina beneath glittering skyscrapers.",
      "Our curated stays range from iconic beachfront resorts to seven-star legends, with private desert safaris, fine dining and yacht cruises arranged around your rhythm. Dubai is not a stop — it's an experience that rewires your idea of luxury.",
    ],
    stats: [
      { value: 828, suffix: "m", label: 'Burj Khalifa height' },
      { value: 200, suffix: '+', label: 'Nationalities call it home' },
      { value: 365, suffix: '', label: 'Days of sunshine' },
    ],
    included: [
      { icon: 'flight', label: 'Return International Flights' },
      { icon: 'hotel', label: 'Iconic 5-Star Hotels' },
      { icon: 'castle', label: 'Burj Khalifa Observation Deck' },
      { icon: 'local_fire_department', label: 'Private Desert Safari' },
      { icon: 'sailing', label: 'Marina Yacht Cruise' },
      { icon: 'support_agent', label: '24/7 Dedicated Concierge' },
    ],
    packages: [
      {
        name: 'City Explorer',
        price: 999,
        period: 'per person',
        tag: 'ESSENTIAL',
        features: [
          '4-Star Boutique Hotel',
          'Daily City Tour',
          'Desert Safari Experience',
          'Marina Evening Stroll',
        ],
      },
      {
        name: 'Luxury Dubai',
        price: 1499,
        period: 'per person',
        tag: 'MOST POPULAR',
        features: [
          '5-Star Address Hotel',
          'Burj Khalifa Top Entry',
          'Private Desert Safari',
          'Shared Yacht Sunset Cruise',
        ],
      },
      {
        name: 'VIP Experience',
        price: 2499,
        period: 'per person',
        tag: 'ELITE',
        features: [
          'Burj Al Arab Stay',
          'Helicopter City Tour',
          'Private Yacht Charter',
          'Personal Butler Service',
        ],
      },
    ],
    hotels: [
      {
        name: 'Atlantis The Palm',
        location: 'The Palm Jumeirah',
        price: 520,
        rating: 4.9,
        image: '/images/img-0002.jpg',
        note: 'Ocean-front mythical luxury — Premium Partner',
      },
      {
        name: 'Burj Al Arab',
        location: 'Jumeirah Beach',
        price: 1200,
        rating: 5.0,
        image: '/images/img-0055.jpg',
        note: 'Ultra-luxury 7-star suites — Elite Partner',
      },
      {
        name: 'Address Beach Resort',
        location: 'JBR',
        price: 480,
        rating: 4.8,
        image: '/images/img-0065.jpg',
        note: 'Infinity views & modern design — Top Rated',
      },
    ],
    itinerary: [
      {
        day: 'Day 01',
        title: 'Arrival & Marina Glow',
        text: 'Check into your sky-high suite, then board a dinner cruise along Dubai Marina as the city lights blaze to life.',
        image: '/images/img-0072.jpg',
      },
      {
        day: 'Day 02',
        title: 'Burj Khalifa & The Mall',
        text: 'Ascend to the 148th floor of the Burj Khalifa, explore the Dubai Mall, and catch the dancing fountains at sunset.',
        image: '/images/img-0056.jpg',
      },
      {
        day: 'Day 03',
        title: 'Desert Safari',
        text: 'Race over golden dunes, ride camels, and feast on a Bedouin dinner beneath a canopy of stars.',
        image: '/images/img-0063.jpg',
      },
    ],
    experiences: [
      {
        title: 'Museum of the Future',
        icon: "auto_awesome",
        text: "Step into 2071 — an immersive gallery of tomorrow's technology and imagination.",
      },
      {
        title: "Global Village",
        icon: 'public',
        text: 'Wander pavilions of 90 countries with live shows, crafts and street food.',
      },
      {
        title: 'Burj Khalifa View',
        icon: 'location_city',
        text: 'Sky-high observation decks with the city unfurled 828 metres below.',
      },
      {
        title: 'Marina Yachting',
        icon: 'sailing',
        text: 'Charter a private yacht and cruise the marina past the Palm and Ain Dubai.',
      },
    ],
    food: [
      { name: 'Traditional Shawarma', desc: 'Spiced grilled meat wrapped in warm bread', icon: 'kebab_dining' },
      { name: 'Fragrant Machboos', desc: 'Emirati spiced rice with slow-cooked meat', icon: 'rice_bowl' },
      { name: 'Arabic Coffee & Dates', desc: 'Cardamom coffee served the Bedouin way', icon: 'local_cafe' },
      { name: 'Fresh Seafood Grill', desc: 'Daily catch from the Arabian Gulf', icon: 'set_meal' },
    ],
    gallery: [
      '/images/img-0074.jpg',
      '/images/img-0077.jpg',
      '/images/img-0072.jpg',
      '/images/img-0002.jpg',
      '/images/img-0055.jpg',
      '/images/img-0065.jpg',
    ],
    reviews: [
      {
        name: 'James Wilson',
        country: 'UK',
        text: 'The VIP experience was unreal — butler service, private yacht, helicopter over the Palm. Worth every penny.',
        rating: 5,
      },
      {
        name: 'Layla Hassan',
        country: 'Egypt',
        text: 'Desert safari at sunset then dinner under the stars. My family still talks about it.',
        rating: 5,
      },
      {
        name: 'Marco Bianchi',
        country: 'Italy',
        text: 'Flawless organisation from airport pickup to Burj Khalifa tickets. Highly recommended.',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'When is the best time to visit Dubai?',
        a: 'November to March brings balmy 20–35°C days — ideal for desert safaris, beach clubs and rooftop dining.',
      },
      {
        q: "Is Dubai family-friendly?",
        a: "Extremely. Theme parks, aquariums, beaches and malls make it one of the world's safest family destinations.",
      },
      {
        q: "Do I need a visa for Dubai?",
        a: 'Many nationalities receive visa-on-arrival or free e-visas. Our team handles the paperwork for you.',
      },
    ],
  },

  /* ================================================================
     SPAIN
     ================================================================ */
  {
    id: 'spain',
    name: 'Spain',
    country: 'Spain',
    heroLabel: 'Land of Passion',
    seoTitle: 'Spain Luxury Travel — Summer Escape Travel',
    seoDescription: 'Explore Barcelona, Madrid and the Balearic Islands with private tours, wine tastings and sunset sailing. Bespoke Spain packages from Summer Escape Travel.',
    tags: ['culture', 'beach', 'food', 'romance'],
    coordinates: { lat: 40.4168, lng: -3.7038 },
    alt: 'Colorful buildings along the Mediterranean coast of Spain',
    tagline: 'Gaudí, golden beaches & the art of living',
    hero: '/images/img-0120.jpg',
    rating: 4.9,
    reviewsCount: 2100,
    priceFrom: 949,
    duration: '7 Days / 6 Nights',
    quickInfo: [
      { label: 'Location', value: 'Spain' },
      { label: 'Best Time', value: 'May – September' },
      { label: 'Temperature', value: '22 – 32°C' },
      { label: 'Currency', value: 'Euro (€)' },
      { label: 'Language', value: 'Spanish' },
      { label: 'Visa', value: 'Schengen' },
    ],
    aboutImage: '/images/img-0132.jpg',
    aboutTitle: 'Eight thousand kilometres of coastline',
    about: [
      "Spain seduces at every turn — the surreal spires of Gaudí in Barcelona, the golden coves of the Costa Brava, the royal grandeur of Madrid, and the island idyll of Mallorca. Tapas bars hum late into the night and flamenco echoes through ancient streets.",
      "From beachfront resorts to cliffside fortresses, we craft journeys through Spain's highlights with private guides, wine tastings and yacht days woven in. Viva España — slowly, luxuriously, memorably.",
    ],
    stats: [
      { value: 8000, suffix: "+", label: 'km of coastline' },
      { value: 48, suffix: '', label: 'UNESCO World Heritage Sites' },
      { value: 3000, suffix: '', label: 'Sunshine hours a year' },
    ],
    included: [
      { icon: 'flight', label: 'Return International Flights' },
      { icon: 'hotel', label: '5-Star Accommodation' },
      { icon: 'museum', label: 'Skipped-Line Museum Entry' },
      { icon: 'train', label: 'High-Speed Rail Between Cities' },
      { icon: 'wine_bar', label: 'Wine Tasting Experience' },
      { icon: 'support_agent', label: '24/7 Dedicated Concierge' },
    ],
    packages: [
      {
        name: 'Mediterranean Escape',
        price: 949,
        period: 'per person',
        tag: '4 DAYS / 3 NIGHTS',
        features: [
          '4-Star Boutique Hotel',
          'Selected City Tours',
          'Barcelona Highlights',
          'Standard Transfers',
        ],
      },
      {
        name: 'Spanish Discovery',
        price: 1499,
        period: 'per person',
        tag: 'RECOMMENDED',
        features: [
          '7 Days / 6 Nights',
          '5-Star Accommodations',
          'Barcelona & Madrid Tours',
          'Internal Travel Included',
        ],
      },
      {
        name: 'Luxury Spain Experience',
        price: 2499,
        period: 'per person',
        tag: '10 DAYS / 9 NIGHTS',
        features: [
          'Luxury Cliffside Resorts',
          'Private Chauffeur & Guide',
          'Private Yacht Sunset Cruise',
          'Gourmet Dining Experiences',
        ],
      },
    ],
    hotels: [
      {
        name: 'W Barcelona',
        location: 'Barcelona',
        price: 460,
        rating: 4.8,
        image: '/images/img-0179.jpg',
        note: 'The iconic sail-shaped landmark on Barceloneta beach',
      },
      {
        name: 'Four Seasons Madrid',
        location: 'Madrid',
        price: 620,
        rating: 4.9,
        image: '/images/img-0089.jpg',
        note: 'A historic masterpiece in the heart of the capital',
      },
      {
        name: 'Cap Rocat Mallorca',
        location: 'Mallorca',
        price: 540,
        rating: 4.9,
        image: '/images/img-0099.jpg',
        note: 'A 19th-century fortress reborn as a cliffside oasis',
      },
    ],
    itinerary: [
      {
        day: 'Days 1 – 2',
        title: 'Barcelona Immersion',
        text: 'Marvel at the Sagrada Família and Park Güell, then dive into a tapas crawl through the Gothic Quarter.',
        image: '/images/img-0118.jpg',
      },
      {
        day: 'Days 3 – 4',
        title: 'Costa Brava Coastline',
        text: 'Retreat to a luxury villa, cruise hidden calas by private boat and dine on fresh seafood above the sea.',
        image: '/images/img-0133.jpg',
      },
      {
        day: 'Days 5 – 7',
        title: 'Madrid & Mallorca',
        text: 'Tour the Royal Palace and Prado Museum, then fly to Mallorca for island relaxation and vineyard wine tasting.',
        image: '/images/img-0100.jpg',
      },
    ],
    experiences: [
      {
        title: 'Authentic Flavors',
        icon: 'ramen_dining',
        text: 'Join a paella workshop and tapas tours led by local chefs through hidden gems.',
      },
      {
        title: 'Flamenco Night',
        icon: 'music_note',
        text: 'Private VIP seating for an electrifying flamenco performance in Seville.',
      },
      {
        title: 'Yacht Sailing',
        icon: "sailing",
        text: "A sunset cruise around Mallorca's coast with champagne in hand.",
      },
      {
        title: "Gaudí Tour",
        icon: "architecture",
        text: "Skip-the-line private access to Barcelona's most surreal masterpieces.",
      },
    ],
    food: [
      { name: "Paella Valenciana", desc: 'Saffron rice with seafood & rabbit', icon: 'rice_bowl' },
      { name: 'Jamón Ibérico', desc: 'Acorn-fed cured ham, paper-thin', icon: 'lunch_dining' },
      { name: 'Gambas al Ajillo', desc: 'Garlic sizzled prawns in olive oil', icon: 'set_meal' },
      { name: 'Crema Catalana', desc: 'Caramelised custard with citrus zest', icon: 'cake' },
    ],
    gallery: [
      '/images/img-0120.jpg',
      '/images/img-0132.jpg',
      '/images/img-0118.jpg',
      '/images/img-0133.jpg',
      '/images/img-0179.jpg',
      '/images/img-0089.jpg',
    ],
    reviews: [
      {
        name: 'Markus Schmidt',
        country: 'Germany',
        text: 'From Sagrada Família to a Mallorca sunset on the yacht — the perfect balance of culture and coast.',
        rating: 5,
      },
      {
        name: 'Charlotte Dubois',
        country: 'France',
        text: 'The paella workshop was a highlight. Every hotel was exceptional, and the trains were seamless.',
        rating: 5,
      },
      {
        name: 'Oliver Bennett',
        country: 'Australia',
        text: 'Spain felt effortless with Summer Escape. Private guides, zero queues, unforgettable evenings.',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'What is the best way to travel between cities?',
        a: 'We arrange high-speed AVE trains and internal flights — air-conditioned, punctual and first class all the way.',
      },
      {
        q: 'Do I need a visa for Spain?',
        a: 'Spain is part of the Schengen Area; most visitors need a short-stay visa, which our team helps you secure.',
      },
      {
        q: 'Is the itinerary customisable?',
        a: 'Fully. Add Ibiza, Seville or the Pyrenees — or linger longer over tapas in Barcelona.',
      },
    ],
  },

  /* ================================================================
     TUNISIA
     ================================================================ */
  {
    id: 'tunisia',
    name: 'Tunisia',
    country: 'Tunisia',
    heroLabel: 'Gateway to the Sahara',
    seoTitle: 'Tunisia Luxury Travel — Summer Escape Travel',
    seoDescription: 'Discover Tunisia with Sahara desert safaris, Mediterranean beaches, ancient Carthage and Berber village tours. Bespoke packages from Summer Escape Travel.',
    tags: ['beach', 'adventure', 'culture', 'budget'],
    coordinates: { lat: 36.8065, lng: 10.1815 },
    alt: 'Golden sand dunes of the Sahara Desert stretching to the horizon',
    tagline: 'Mediterranean charm & desert wonders',
    hero: '/images/img-0129.jpg',
    rating: 4.8,
    reviewsCount: 1500,
    priceFrom: 799,
    duration: '7 Days / 6 Nights',
    quickInfo: [
      { label: 'Location', value: 'North Africa' },
      { label: 'Best Time', value: 'April – October' },
      { label: 'Temperature', value: '22 – 34°C' },
      { label: 'Currency', value: 'TND' },
      { label: 'Language', value: 'Arabic & French' },
      { label: 'Visa', value: 'Required' },
    ],
    aboutImage: '/images/img-0170.jpg',
    aboutTitle: 'Three thousand years of history',
    about: [
      'Tunisia is where the Mediterranean meets the Sahara — whitewashed villages tumbling to turquoise bays, ancient Carthage whispering of empires, and golden dunes stretching to the horizon. Star Wars fans will recognise the otherworldly landscapes of the south.',
      'We blend beachfront luxury in Hammamet and Tunis with camel treks, 4x4 desert safaris and Berber dinners under a billion stars. A compact country, a vast adventure.',
    ],
    stats: [
      { value: 3000, suffix: '+', label: 'Years of history' },
      { value: 1148, suffix: '', label: 'km of coastline' },
      { value: 9, suffix: '', label: 'UNESCO World Heritage Sites' },
    ],
    included: [
      { icon: 'flight', label: 'Return International Flights' },
      { icon: 'hotel', label: 'Beachfront & City Hotels' },
      { icon: 'terrain', label: 'Sahara Desert Safari' },
      { icon: 'museum', label: 'Carthage & Bardo Museum Pass' },
      { icon: 'kebab_dining', label: 'Authentic Tunisian Dining' },
      { icon: 'support_agent', label: '24/7 Dedicated Concierge' },
    ],
    packages: [
      {
        name: 'Mediterranean Escape',
        price: 799,
        period: 'per person',
        tag: '5 DAYS',
        features: [
          '5-Day Beach Stay',
          'Sidi Bou Said Tour',
          'Standard Transfers',
          'Breakfast Included',
        ],
      },
      {
        name: 'Tunisia Discovery',
        price: 1199,
        period: 'per person',
        tag: 'RECOMMENDED',
        features: [
          '7-Day Multi-City',
          'Sahara Desert Overnight',
          'Carthage & Museum Pass',
          'All Private Transfers',
        ],
      },
      {
        name: 'Luxury Experience',
        price: 1799,
        period: 'per person',
        tag: '10 DAYS',
        features: [
          '10-Day 5-Star Resorts',
          'Private Guided Yacht Trip',
          'Luxury Desert Glamping',
          'First Class Flights',
        ],
      },
    ],
    hotels: [
      {
        name: 'Four Seasons Tunis',
        location: 'Gammarth',
        price: 400,
        rating: 4.9,
        image: '/images/img-0082.jpg',
        note: 'Luxury waterfront sanctuary overlooking the bay',
      },
      {
        name: 'La Badira',
        location: 'Hammamet',
        price: 340,
        rating: 4.8,
        image: '/images/img-0091.jpg',
        note: 'Adults-only boutique beachfront design hotel',
      },
      {
        name: 'Mövenpick Resort',
        location: 'Sousse',
        price: 260,
        rating: 4.7,
        image: '/images/img-0165.jpg',
        note: 'Marine spa focus on golden Sousse sands',
      },
      {
        name: 'Hasdrubal Prestige',
        location: 'Djerba',
        price: 290,
        rating: 4.8,
        image: '/images/img-0166.jpg',
        note: 'Premier thalasso spa on the island of dreams',
      },
      {
        name: 'The Residence Tunis',
        location: 'Gammarth',
        price: 450,
        rating: 4.9,
        image: '/images/img-0152.jpg',
        note: 'Palatial elegance with private beach',
      },
      {
        name: 'Iberostar Selection',
        location: 'Port El Kantaoui',
        price: 240,
        rating: 4.7,
        image: '/images/img-0167.jpg',
        note: 'Beachside bliss in the marina resort town',
      },
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival & Sidi Bou Said',
        text: 'Land in Tunis and drive to the blue-and-white village of Sidi Bou Said for mint tea overlooking the bay.',
        image: '/images/img-0130.jpg',
      },
      {
        day: 'Day 2',
        title: "Carthage & Bardo Museum",
        text: "Walk the ruins of ancient Carthage, then marvel at the world's finest Roman mosaics in the Bardo.",
        image: "/images/img-0057.jpg",
      },
      {
        day: 'Day 3',
        title: "Southward to Kairouan",
        text: "Visit the Great Mosque of Kairouan and the carpet souks of Tunisia's holy city.",
        image: "/images/img-0058.jpg",
      },
      {
        day: 'Day 4',
        title: 'Sahara Gateway — Tozeur',
        text: 'Ride a 4x4 through the palm oasis to Star Wars film locations amid golden dunes.',
        image: '/images/img-0171.jpg',
      },
      {
        day: 'Day 5',
        title: 'Dune Sunset',
        text: 'Trek by camel to a desert camp, feast on a Berber dinner and sleep beneath the Milky Way.',
        image: '/images/img-0172.jpg',
      },
      {
        day: 'Day 6',
        title: 'Hammamet Relaxation',
        text: 'Recover with a spa day at a beachfront resort and a stroll through the medina.',
        image: '/images/img-0165.jpg',
      },
      {
        day: 'Day 7',
        title: 'Farewell Tunis',
        text: 'Shop the souks of the capital for ceramics and spices, then depart with stories to tell.',
        image: '/images/img-0131.jpg',
      },
    ],
    experiences: [
      {
        title: 'Sidi Bou Said',
        icon: 'holiday_village',
        text: 'The postcard village of cobalt doors and bougainvillea, perched above the Gulf of Tunis.',
      },
      {
        title: 'Carthage & El Jem',
        icon: 'temple_buddhist',
        text: 'Ruins of a fallen empire and the colossal amphitheatre of El Jem.',
      },
      {
        title: 'Medina Souks',
        icon: 'storefront',
        text: 'Labyrinthine lanes of ceramics, carpets and spices in Tunis and Hammamet.',
      },
      {
        title: 'Sahara Trekking',
        icon: 'landscape',
        text: 'Camel caravans and 4x4s across the golden dunes of the Grand Erg Oriental.',
      },
    ],
    food: [
      { name: 'Couscous Royale', desc: 'Steamed semolina with lamb & vegetables', icon: 'rice_bowl' },
      { name: 'Crispy Brik', desc: 'Golden pastry with egg & tuna', icon: 'bakery_dining' },
      { name: 'Spicy Ojja', desc: 'Harissa-spiked tomato & egg skillet', icon: 'skillet' },
      { name: 'Seafood Platter', desc: 'Fresh catch from the Mediterranean', icon: 'set_meal' },
    ],
    gallery: [
      '/images/img-0129.jpg',
      '/images/img-0057.jpg',
      '/images/img-0170.jpg',
      '/images/img-0171.jpg',
      '/images/img-0165.jpg',
      '/images/img-0082.jpg',
    ],
    reviews: [
      {
        name: 'Sarah Jenkins',
        country: 'UK',
        text: 'The blend of Mediterranean luxury and Sahara adventure was life-changing. The desert camp was unforgettable.',
        rating: 5,
      },
      {
        name: 'Marc Dubois',
        country: "France",
        text: "Sidi Bou Said felt like a dream. Our guide's knowledge of Carthage brought history to life.",
        rating: 5,
      },
      {
        name: "Yasmin Al-Farsi",
        country: 'UAE',
        text: 'From the medinas to the dunes — every day was a new wonder. Impeccably organised.',
        rating: 4,
      },
    ],
    faqs: [
      {
        q: 'Is Tunisia safe for tourists?',
        a: 'Yes. Tourist areas are well protected and welcoming. Our on-ground team accompanies you throughout.',
      },
      {
        q: 'Do I need a visa for Tunisia?',
        a: 'Many Western nationalities enjoy visa-free entry for up to 90 days. We confirm requirements for your passport.',
      },
      {
        q: 'Can I customise my itinerary?',
        a: 'Absolutely — add a Djerba island extension, luxury desert glamping, or more beach time in Hammamet.',
      },
    ],
  },

  /* ================================================================
     TANZANIA
     ================================================================ */
  {
    id: 'tanzania',
    name: 'Tanzania',
    country: 'Tanzania',
    heroLabel: 'Heart of the Wild',
    seoTitle: 'Tanzania Safari & Zanzibar — Summer Escape Travel',
    seoDescription: 'Experience the Serengeti, Ngorongoro Crater and Zanzibar beaches with private safari lodges and expert guides. Bespoke Tanzania packages from Summer Escape Travel.',
    tags: ['safari', 'adventure', 'beach', 'romance'],
    coordinates: { lat: -6.3690, lng: 34.8888 },
    alt: 'African safari landscape with acacia trees and wildlife on the savanna',
    tagline: 'The Great Migration & island paradise',
    hero: '/images/img-0124.jpg',
    rating: 4.9,
    reviewsCount: 1200,
    priceFrom: 1199,
    duration: '8 Days / 7 Nights',
    quickInfo: [
      { label: 'Location', value: 'East Africa' },
      { label: 'Best Time', value: 'June – October' },
      { label: 'Temperature', value: '25 – 30°C' },
      { label: 'Currency', value: 'TZS / USD' },
      { label: 'Language', value: 'Swahili & English' },
      { label: 'Visa', value: 'E-Visa' },
    ],
    aboutImage: '/images/img-0128.jpg',
    aboutTitle: 'Where the wild roams free',
    about: [
      'Tanzania is Africa at its most majestic — a million wildebeest thundering across the Serengeti, lions lounging in golden grass, and the vast Ngorongoro Crater teeming with life. Then, paradise shifts: powder-white beaches and turquoise lagoons await on Zanzibar.',
      'Our safari lodges and private guides place you at the heart of the action, from hot-air balloon rides at dawn to bush dinners beneath the stars. This is the trip of a lifetime, crafted to perfection.',
    ],
    stats: [
      { value: 2, suffix: 'M+', label: 'Wildebeest on migration' },
      { value: 25000, suffix: '', label: 'Animals in Ngorongoro Crater' },
      { value: 5, suffix: '', label: 'Of the Big Five, guaranteed' },
    ],
    included: [
      { icon: 'flight', label: 'Return International Flights' },
      { icon: 'lodge', label: 'Premium Safari Lodges' },
      { icon: 'pets', label: 'Daily Game Drives' },
      { icon: 'ballot', label: 'Hot Air Balloon Safari' },
      { icon: 'beach_access', label: 'Zanzibar Beach Extension' },
      { icon: 'support_agent', label: '24/7 Dedicated Concierge' },
    ],
    packages: [
      {
        name: 'Safari Explorer',
        price: 1199,
        period: 'per person',
        tag: '4 DAYS',
        features: [
          '4 Days in Serengeti',
          'Standard Luxury Tents',
          'Group Safaris',
          'Meals & Park Fees Included',
        ],
      },
      {
        name: 'Tanzania Adventure',
        price: 1850,
        period: 'per person',
        tag: 'RECOMMENDED',
        features: [
          '5 Days Serengeti & Ngorongoro',
          'Premium Eco-Lodges',
          '3 Days Zanzibar Beach',
          'Hot Air Balloon Safari',
        ],
      },
      {
        name: 'Ultimate Tanzania',
        price: 3400,
        period: 'per person',
        tag: '8 DAYS',
        features: [
          '8 Days Private Safari',
          'Ultra-Luxury Lodges',
          'Private Chef & Guide',
          'Kilimanjaro Helicopter Tour',
        ],
      },
    ],
    hotels: [
      {
        name: 'Four Seasons Serengeti',
        location: 'Serengeti',
        price: 1100,
        rating: 4.9,
        image: '/images/img-0080.jpg',
        note: '5★ — infinity pool overlooking the savannah',
      },
      {
        name: 'Melia Zanzibar',
        location: 'Zanzibar',
        price: 450,
        rating: 4.8,
        image: '/images/img-0191.jpg',
        note: '5★ — white-sand luxury on the spice island',
      },
      {
        name: 'Singita Grumeti',
        location: 'Grumeti',
        price: 1900,
        rating: 5.0,
        image: '/images/img-0105.jpg',
        note: '5★ — ultra-luxury safari camp on the migration route',
      },
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Arrival in Arusha',
        text: 'Touch down at the foot of Kilimanjaro and enjoy a welcome dinner with your safari guide.',
        image: '/images/img-0111.jpg',
      },
      {
        day: 'Days 2 – 4',
        title: 'Serengeti Safari & Great Migration',
        text: 'Chase the greatest wildlife spectacle on earth — Big Five sightings, hot-air balloon rides at dawn and bush breakfasts.',
        image: '/images/img-0126.jpg',
      },
      {
        day: 'Day 5',
        title: "Ngorongoro Crater",
        text: "Descend into the world's largest intact caldera — home to 25,000+ animals including the black rhino.",
        image: "/images/img-0114.jpg",
      },
      {
        day: 'Days 6 – 7',
        title: "Zanzibar Island Paradise",
        text: "Fly to the spice island: wander Stone Town's alleys, snorkel coral gardens and unwind on powder-white beaches.",
        image: "/images/img-0189.jpg",
      },
      {
        day: 'Day 8',
        title: 'Departure',
        text: 'A final sunrise swim before your flight home, carrying memories of a lifetime.',
        image: '/images/img-0186.jpg',
      },
    ],
    experiences: [
      {
        title: 'Balloon Safari',
        icon: 'airplane_ticket',
        text: 'Drift silently over the Serengeti at sunrise, champagne breakfast included.',
      },
      {
        title: 'Maasai Village',
        icon: "groups",
        text: "Meet the Maasai and learn the traditions of East Africa's iconic warriors.",
      },
      {
        title: "Track the Big Five",
        icon: 'pets',
        text: 'Lion, leopard, elephant, rhino and buffalo — with expert guides and binoculars ready.',
      },
      {
        title: 'Spice & Snorkelling',
        icon: "waves",
        text: "Tour Zanzibar's spice farms, then snorkel the coral reefs of Mnemba Atoll.",
      },
    ],
    food: [
      { name: "Nyama Choma", desc: 'Grilled meat with kachumbari salad', icon: 'lunch_dining' },
      { name: 'Ugali & Sukuma', desc: 'Cornmeal staple with greens', icon: 'rice_bowl' },
      { name: 'Zanzibar Pizza', desc: 'Stuffed street-food parcels, spiced & fried', icon: 'bakery_dining' },
      { name: 'Seafood & Coconut', desc: 'Indian-Ocean catch with coconut curry', icon: 'set_meal' },
    ],
    gallery: [
      '/images/img-0124.jpg',
      '/images/img-0128.jpg',
      '/images/img-0126.jpg',
      '/images/img-0114.jpg',
      '/images/img-0080.jpg',
      '/images/img-0191.jpg',
    ],
    reviews: [
      {
        name: 'James Harrison',
        country: 'USA',
        text: 'The balloon ride over the Serengeti at dawn — I have no words. Summer Escape crafted perfection.',
        rating: 5,
      },
      {
        name: 'Elena Petrova',
        country: 'Russia',
        text: "Ngorongoro Crater felt like another planet. Our guide found us a leopard within an hour.",
        rating: 5,
      },
      {
        name: "Tom O'Brien",
        country: "Ireland",
        text: 'Safari then Zanzibar beaches — the perfect two-in-one. Flawless logistics throughout.',
        rating: 5,
      },
    ],
    faqs: [
      {
        q: 'When is the best time for the Great Migration?',
        a: 'June to October offers the famous river crossings. We time your safari for the most dramatic wildlife action.',
      },
      {
        q: 'Is a safari suitable for families?',
        a: 'Yes — many lodges welcome children with specialised guides and activities. Ask about our family safaris.',
      },
      {
        q: 'What should I pack for a safari?',
        a: 'Neutral-coloured clothing, a light jacket for dawn drives, sun protection and binoculars. We send a full packing list.',
      },
    ],
  },
];

export const getDestination = (id) => destinations.find((d) => d.id === id);

export const relatedDestinations = (id) => {
  const current = destinations.find((d) => d.id === id);
  if (!current) return destinations.filter((d) => d.id !== id).slice(0, 3);
  const others = destinations.filter((d) => d.id !== id);
  // Score by shared tags, then by similar price range
  const scored = others.map((d) => {
    const sharedTags = (current.tags || []).filter((t) => (d.tags || []).includes(t)).length;
    const priceDiff = Math.abs((current.priceFrom || 0) - (d.priceFrom || 0));
    return { d, score: sharedTags * 10 - priceDiff / 100 };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((s) => s.d);
};
