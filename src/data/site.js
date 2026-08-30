/**
 * SUMMER ESCAPE TRAVEL — Site-wide content
 * Nav, footer, homepage, packages page, about page & contact page data.
 * Content is verbatim from the Stitch design files.
 */

export const site = {
  name: 'Summer Escape Travel',
  shortName: 'Summer Escape',
  logo: '/images/img-0059.jpg',
  phone: '+213 (0) 550 123 456',
  phoneWhatsApp: '+213 (0) 550 123 456',
  email: 'hello@summerescape.com',
  emailAlt: 'support@summerescape.com',
  address: '123 Rue de la Liberté, Algiers, Algeria',
  hours: [
    { days: 'Sunday – Thursday', time: '09:00 – 18:00' },
    { days: 'Saturday', time: '10:00 – 15:00' },
  ],
  social: [
    { name: 'Instagram', handle: '@summerescape', icon: 'photo_camera', url: 'https://instagram.com/summerescape' },
    { name: 'Facebook', handle: 'Summer Escape', icon: 'thumb_up', url: 'https://facebook.com/summerescape' },
    { name: 'TikTok', handle: '@escapetravel', icon: 'music_video', url: 'https://tiktok.com/@escapetravel' },
  ],
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Destinations', to: '/destinations' },
  { label: 'Packages', to: '/packages' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export const footerLinks = {
  explore: [
    { label: 'Bali, Indonesia', to: '/destinations/bali' },
    { label: 'Dubai, UAE', to: '/destinations/dubai' },
    { label: 'Spain', to: '/destinations/spain' },
    { label: 'Tunisia', to: '/destinations/tunisia' },
    { label: 'Tanzania', to: '/destinations/tanzania' },
  ],
  company: [
    { label: 'About Us', to: '/about' },
    { label: 'Packages', to: '/packages' },
    { label: 'Contact', to: '/contact' },
    { label: 'Careers', to: '/about' },
  ],
  resources: [
    { label: 'Visa & Passport Assistance', to: '/contact' },
    { label: 'Travel Protection Plan', to: '/packages' },
    { label: 'Travel Tips', to: '/destinations' },
    { label: 'FAQ', to: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Terms & Conditions', to: '/terms' },
    { label: 'Cookie Policy', to: '/cookies' },
  ],
};

/* Aggregate ratings & trust strip (Ritz Tours style review bar). */
export const ratings = {
  average: 4.8,
  total: '1,200+',
  recommend: '98%',
  support: '24/7',
};

/* ---------------- Home page ---------------- */

export const home = {
  hero: {
    image: '/images/img-0060.jpg',
    eyebrow: 'Luxury Travel Experts',
    title: 'Your Dream Summer Starts Here',
    subtitle:
      'From the temples of Bali to the savannahs of Tanzania, we craft bespoke escapes that feel like a dream — and run like clockwork.',
    ctaPrimary: { label: 'Explore Destinations', to: '/destinations' },
    ctaSecondary: { label: 'View Packages', to: '/packages' },
    stats: [
      { value: 15, suffix: '+', label: 'Years of Excellence' },
      { value: 10, suffix: 'K+', label: 'Happy Travelers' },
      { value: 5, suffix: '★', label: 'Rated Experience' },
      { value: 98, suffix: '%', label: 'Would Recommend' },
    ],
    booking: {
      title: 'Plan Your Escape',
      destinations: ['Bali, Indonesia', 'Dubai, UAE', 'Spain', 'Tunisia', 'Tanzania'],
      budgets: ['$5,000 – $10,000', '$10,000 – $25,000', '$25,000+'],
    },
  },
  whyUs: {
    eyebrow: 'Why Choose Us',
    title: 'Travel Made Extraordinary',
    items: [
      {
        icon: 'workspace_premium',
        title: 'Certified Experts',
        text: 'Award-winning travel designers with 15+ years crafting luxury journeys.',
      },
      {
        icon: 'headset_mic',
        title: '24/7 Support',
        text: 'A dedicated concierge by your side, anywhere in the world, any hour.',
      },
      {
        icon: 'savings',
        title: 'Best Price Promise',
        text: 'Handpicked partners and insider rates — luxury without the markup.',
      },
      {
        icon: 'favorite',
        title: 'Tailor-Made Trips',
        text: 'Every itinerary is built around you, from private villas to balloon safaris.',
      },
    ],
  },
  popular: {
    eyebrow: 'Popular Destinations',
    title: 'Where Will You Escape To?',
    cards: [
      {
        name: 'Uluwatu, Bali',
        image: '/images/img-0035.jpg',
        price: 2499,
        duration: '7 Days',
        rating: 4.9,
        to: '/destinations/bali',
      },
      {
        name: 'Serengeti, Tanzania',
        image: '/images/img-0123.jpg',
        price: 4200,
        duration: '10 Days',
        rating: 4.8,
        to: '/destinations/tanzania',
      },
      {
        name: 'Sidi Bou Said, Tunisia',
        image: '/images/img-0129.jpg',
        price: 1850,
        duration: '6 Days',
        rating: 4.7,
        to: '/destinations/tunisia',
      },
      {
        name: 'Modernism, Dubai',
        image: '/images/img-0074.jpg',
        price: 3500,
        duration: '5 Days',
        rating: 5.0,
        to: '/destinations/dubai',
      },
      {
        name: 'Costa Brava, Spain',
        image: '/images/img-0133.jpg',
        price: 2900,
        duration: '8 Days',
        rating: 4.9,
        to: '/destinations/spain',
      },
    ],
  },
  about: {
    eyebrow: 'About Us',
    title: 'Travel Made Easy',
    image: '/images/img-0107.jpg',
    text: 'For over 15 years, Summer Escape Travel has been turning wanderlust into reality. From our offices in Algiers, we design journeys across five extraordinary destinations — pairing every traveler with the perfect resort, the perfect guide and the perfect moment.',
    bullets: [
      'Bespoke itineraries for every traveler',
      'Handpicked 5-star hotels & villas',
      'Private guides, chefs & chauffeurs',
      'Seamless, stress-free logistics',
    ],
    cta: { label: 'Discover Our Story', to: '/about' },
    signature: 'The Summer Escape Team',
  },
  featured: {
    eyebrow: 'Featured Package',
    title: 'Spanish Coastal Luxury',
    image: '/images/img-0099.jpg',
    oldPrice: 8500,
    price: 6999,
    duration: '10 Days / 9 Nights',
    description:
      'A luxury coastal journey through Barcelona, Valencia and the Balearic Islands — private wine tastings, sunset sailing, and world-class dining on the Spanish Mediterranean.',
    includes: [
      '5-star beachfront resorts',
      'Private wine & tapas tours',
      'Sunset sailing excursion',
      'Dedicated concierge 24/7',
    ],
    cta: { label: 'Book This Trip', to: '/contact' },
  },
  offers: {
    eyebrow: 'Limited-Time Offers',
    title: 'Early-Bird Deals, Live Now',
    items: [
      {
        id: 'bali',
        name: 'Bali Paradise Escape',
        image: '/images/img-0013.jpg',
        save: '$400 per couple',
        from: 999,
        duration: '7 Days',
        tag: 'Honeymoon & Beach',
        to: '/destinations/bali',
      },
      {
        id: 'tanzania',
        name: 'Serengeti & Zanzibar',
        image: '/images/img-0123.jpg',
        save: '$600 per couple',
        from: 1850,
        duration: '8 Days',
        tag: 'Adventure Safari',
        to: '/destinations/tanzania',
      },
      {
        id: 'dubai',
        name: 'Dubai Luxury Escape',
        image: '/images/img-0002.jpg',
        save: '$300 per couple',
        from: 1499,
        duration: '5 Days',
        tag: 'City & Desert',
        to: '/destinations/dubai',
      },
      {
        id: 'spain',
        name: 'Mediterranean Spain',
        image: '/images/img-0133.jpg',
        save: '$500 per couple',
        from: 1499,
        duration: '10 Days',
        tag: 'Coast & Culture',
        to: '/destinations/spain',
      },
    ],
  },
  howItWorks: {
    eyebrow: 'How It Works',
    title: 'Effortless Planning, Unforgettable Travel',
    steps: [
      { icon: 'explore', title: 'Select Your Destination', text: 'Bali, Dubai, Spain, Tunisia or Tanzania — or let our experts suggest the perfect match.' },
      { icon: 'card_travel', title: 'Pick a Package', text: 'Choose from curated escapes or build a fully bespoke itinerary with our designers.' },
      { icon: 'lock', title: 'Book Securely', text: 'Reserve in minutes with transparent pricing, flexible dates and zero hidden fees.' },
      { icon: 'flight_takeoff', title: 'Fly & Enjoy', text: 'Relax — our 24/7 concierge handles every detail from touchdown to takeoff.' },
    ],
  },
  privateTour: {
    eyebrow: 'Private & Bespoke',
    title: 'Create Your Own Private Tour',
    text: 'Dreaming of something fully tailor-made? Tell us what you imagine — one of our travel consultants designs a private itinerary around you.',
    image: '/images/img-0110.jpg',
    steps: [
      { icon: 'edit_note', title: 'Share Your Dream Trip', text: 'Submit a tailor-made tour request in minutes — no obligation.' },
      { icon: 'forum', title: 'Get a Personal Quote', text: 'A travel consultant contacts you with pricing within 24 hours.' },
      { icon: 'map', title: 'Travel Your Way', text: 'We craft a private itinerary perfectly suited to your style and budget.' },
    ],
    cta: { label: 'Start Creating', to: '/contact' },
  },
  testimonials: {
    eyebrow: 'Testimonials',
    title: 'Stories From Our Travelers',
    items: [
      {
        name: 'James Harrison',
        origin: 'Tanzania Safari',
        text: 'The balloon ride over the Serengeti at dawn is something I will never forget. Every detail was flawless.',
        rating: 5,
        avatar: '/images/img-0085.jpg',
      },
      {
        name: 'Sophia Rossi',
        origin: 'Bali Honeymoon',
        text: 'From the private villa to the sunset dinners, Summer Escape made our honeymoon absolutely perfect.',
        rating: 5,
        avatar: '/images/img-0086.jpg',
      },
      {
        name: 'Markus Schmidt',
        origin: 'Spain Adventure',
        text: 'Seamless from start to finish. The yacht day in Mallorca was the highlight of our lives.',
        rating: 5,
        avatar: '/images/img-0087.jpg',
      },
    ],
  },
  gallery: {
    eyebrow: 'Gallery',
    title: 'Moments From Our Journeys',
    images: [
      { src: '/images/img-0032.jpg', alt: 'Ancient temple gate in Bali', caption: 'Uluwatu Temple, Bali' },
      { src: '/images/img-0134.jpg', alt: 'Golden beach in Spain', caption: 'Costa Brava, Spain' },
      { src: '/images/img-0125.jpg', alt: 'Golden savannah at dusk', caption: 'Serengeti, Tanzania' },
      { src: '/images/img-0078.jpg', alt: 'Dubai skyline at dusk', caption: 'Dubai, UAE' },
      { src: '/images/img-0130.jpg', alt: 'Sidi Bou Said village', caption: 'Sidi Bou Said, Tunisia' },
      { src: '/images/img-0148.jpg', alt: 'Bali rice terraces', caption: 'Ubud, Bali' },
    ],
  },
  faqs: [
    {
      q: 'Can I customise my itinerary?',
      a: 'Absolutely — every trip is bespoke. Swap hotels, add days, or combine destinations; our designers tailor everything to you.',
    },
    {
      q: 'Are flights included in the packages?',
      a: 'Yes, return international flights are included in most packages. We can also arrange premium economy or business class upgrades.',
    },
    {
      q: 'What is your cancellation policy?',
      a: 'We offer flexible cancellation up to 30 days before departure for a full refund, and work with you to reschedule at any time.',
    },
    {
      q: 'Do you offer family and group travel?',
      a: 'We do — family-friendly resorts, multi-generational villas and private group itineraries are our specialty.',
    },
  ],
  newsletter: {
    title: 'Join Our Travel Circle',
    text: 'Get exclusive offers, hidden gems and early access to new packages — straight to your inbox.',
    placeholder: 'Your email address',
    button: 'Subscribe',
  },
};

/* ---------------- Packages page ---------------- */

export const packageFilters = {
  destinations: ['All Destinations', 'Asia & Pacific', 'Middle East', 'Europe', 'Africa'],
  types: ['Any Type', 'Beach Escapes', 'Adventure', 'Honeymoon', 'Family Fun'],
  priceRange: { min: 500, max: 5000 },
};

export const packageCategories = [
  { label: 'Beach Escapes', icon: 'beach_access', active: true },
  { label: 'Adventure', icon: 'hiking' },
  { label: 'Honeymoon', icon: 'favorite' },
  { label: 'Family Fun', icon: 'family_restroom' },
  { label: 'Wellness', icon: 'spa' },
];

export const packagesPage = {
  hero: {
    eyebrow: 'Luxury Travel Packages',
    title: "Unforgettable Journeys",
    subtitle:
      "All-inclusive escapes to the world's most breathtaking destinations — expertly designed, perfectly priced.",
    bento: [
      { name: "Bali", image: '/images/img-0037.jpg', to: '/destinations/bali', span: 'tall' },
      { name: 'Dubai', image: '/images/img-0074.jpg', to: '/destinations/dubai', span: 'half' },
      { name: 'Spain', image: '/images/img-0132.jpg', to: '/destinations/spain', span: 'half' },
      { name: 'Tunisia', image: '/images/img-0129.jpg', to: '/destinations/tunisia', span: 'half' },
      { name: 'Tanzania', image: '/images/img-0124.jpg', to: '/destinations/tanzania', span: 'half' },
    ],
  },
  featuredCards: [
    {
      id: 'bali-paradise',
      name: 'Bali Paradise Escape',
      image: '/images/img-0010.jpg',
      price: 999,
      duration: '7 Days',
      destination: 'Bali, Indonesia',
      rating: 4.9,
      tag: 'Beach Escapes',
      text: 'Temples, rice terraces and turquoise shores in handpicked 5-star resorts.',
      to: '/destinations/bali',
    },
    {
      id: 'dubai-luxury',
      name: 'Dubai Luxury Experience',
      image: '/images/img-0077.jpg',
      price: 1499,
      duration: '5 Days',
      destination: 'Dubai, UAE',
      rating: 4.9,
      tag: 'Luxury',
      text: 'Burj Khalifa, private desert safari and a yacht sunset on the marina.',
      to: '/destinations/dubai',
    },
    {
      id: 'mediterranean-spain',
      name: 'Mediterranean Spain',
      image: '/images/img-0136.jpg',
      price: 1499,
      duration: '10 Days',
      destination: 'Spain',
      rating: 4.9,
      tag: 'Honeymoon',
      text: 'Gaudí, golden coves and a Mallorca sunset cruise in cliffside luxury.',
      to: '/destinations/spain',
    },
  ],
  flashSale: {
    title: 'Summer Flash Sale',
    text: 'Get up to 30% off on all September bookings',
    note: 'Limited-time offer · Ends soon',
  },
  comparison: {
    title: 'Compare Our Tiers',
    columns: [
      { name: 'Starter', price: 999, badge: null, features: { accommodation: '4-Star Resorts', flights: 'Economy', tours: 'Group 15+', extras: 'Breakfast Included' } },
      { name: 'Premium', price: 1499, badge: 'BEST VALUE', features: { accommodation: 'Boutique 5-Star', flights: 'Premium Economy', tours: 'Small Group Max 6', extras: 'Half-Board & Spa' } },
      { name: 'Luxury VIP', price: 2499, badge: null, features: { accommodation: 'Private Villas', flights: 'Business Class', tours: 'Private Guide', extras: 'All-Inclusive & Butler' } },
    ],
    rows: [
      { label: 'Accommodation', key: 'accommodation' },
      { label: 'Flights', key: 'flights' },
      { label: 'Tours', key: 'tours' },
      { label: 'Extras', key: 'extras' },
    ],
  },
  included: [
    { icon: 'flight', title: 'Round Flights', text: 'International flights included on every package' },
    { icon: 'hotel', title: 'Handpicked Hotels', text: 'Verified 5-star stays, personally inspected' },
    { icon: 'verified_user', title: 'Full Insurance', text: 'Complete travel protection on every booking' },
    { icon: 'support_agent', title: '24/7 Support', text: 'Real humans, any time zone, any question' },
  ],
  whyBook: [
    { icon: 'workspace_premium', title: 'Award-Winning Service', text: 'Recognised for excellence in luxury travel design.' },
    { icon: 'savings', title: 'Best Price Guarantee', text: 'Found it cheaper? We match it and add a bonus.' },
    { icon: 'schedule', title: 'Flexible Booking', text: 'Free date changes up to 30 days before departure.' },
    { icon: 'shield', title: 'Secure Payments', text: 'Bank-grade encryption and zero hidden fees.' },
  ],
  reviews: [
    {
      name: 'Sarah & Mark',
      origin: 'Bali Paradise Escape',
      text: 'Our honeymoon in Bali was flawless — private villa, spa days and the kindest staff. Worth every moment.',
      rating: 5,
      avatar: '/images/img-0088.jpg',
    },
    {
      name: 'James Wilson',
      origin: 'Dubai Luxury Experience',
      text: 'The VIP treatment in Dubai blew us away. Butler service and a helicopter tour — truly unforgettable.',
      rating: 5,
      avatar: '/images/img-0181.jpg',
    },
    {
      name: 'Elena Petrova',
      origin: 'Tanzania Adventure',
      text: 'Safari, balloon ride, Zanzibar beaches. Perfectly paced and perfectly organised.',
      rating: 5,
      avatar: '/images/img-0182.jpg',
    },
  ],
  faqs: [
    { q: "Are the packages all-inclusive?", a: "Most include flights, hotels, key tours and meals. We clearly list what's included on each package card." },
    { q: "Can I combine two destinations?", a: 'Yes — our designers love multi-country journeys, like Bali + Dubai or Spain + Tunisia.' },
    { q: 'How do payments work?', a: 'A 30% deposit secures your dates, with the balance due 45 days before departure. No hidden fees.' },
    { q: 'Do you handle visas?', a: 'We provide full visa assistance for every destination in our portfolio.' },
  ],
};

/* ---------------- About page ---------------- */

export const aboutPage = {
  hero: {
    image: '/images/img-0093.jpg',
    eyebrow: 'About Us',
    title: 'Crafting Journeys Since 2012',
    subtitle:
      'A team of passionate travel designers on a mission to make luxury travel effortless, personal and unforgettable.',
  },
  story: {
    image: '/images/img-0108.jpg',
    title: 'Our Story',
    paragraphs: [
      'Summer Escape Travel began in 2012 with a simple belief: travel should feel effortless. What started as a two-person studio in Algiers is now a full-service luxury travel house, designing journeys across five extraordinary destinations.',
      'Every trip we craft is a collaboration — between our designers, our on-ground partners, and you. We obsess over the details others overlook, so all you have to do is show up and be amazed.',
    ],
    signature: 'Julian Vane, Founder & CEO',
  },
  mission: {
    icon: 'flag',
    title: 'Our Mission',
    text: 'To turn every journey into a story worth telling — combining world-class luxury with genuine, human warmth.',
  },
  vision: {
    icon: 'visibility',
    title: 'Our Vision',
    text: 'A world where travel is not a checklist, but a transformation — where every traveler returns home changed.',
  },
  values: [
    { icon: 'volunteer_activism', title: 'Heartfelt Hospitality', text: 'We treat every traveler like family, from first call to final farewell.' },
    { icon: 'verified', title: 'Uncompromising Quality', text: 'We personally inspect every hotel, guide and experience we recommend.' },
    { icon: 'public', title: 'Responsible Travel', text: 'We champion local communities, conservation and sustainable tourism.' },
    { icon: 'lightbulb', title: 'Boundless Creativity', text: 'No request is too wild. If you can dream it, we can design it.' },
    { icon: 'handshake', title: 'Radical Transparency', text: 'Clear pricing, honest advice and zero surprises — ever.' },
    { icon: 'auto_awesome', title: 'Attention to Detail', text: 'The little things — welcome notes, favourite snacks, perfect timing.' },
  ],
  whyChoose: {
    title: 'Why Travelers Choose Us',
    items: [
      { icon: 'workspace_premium', title: '15+ Years of Excellence', text: 'Over a decade of award-winning journey design.' },
      { icon: 'groups', title: '10,000+ Happy Travelers', text: 'Travelers from 40+ countries have trusted us.' },
      { icon: 'star', title: '5-Star Rated', text: 'Consistently rated 5 stars across all platforms.' },
      { icon: 'thumb_up', title: '98% Recommend Us', text: 'Our travelers send their friends — the highest compliment.' },
    ],
  },
  destinations: {
    eyebrow: 'Our Destinations',
    title: 'Five Worlds, One Journey',
    items: [
      { name: 'Bali', image: '/images/img-0006.jpg', to: '/destinations/bali', span: 'tall' },
      { name: 'Dubai', image: '/images/img-0069.jpg', to: '/destinations/dubai', span: 'half' },
      { name: 'Spain', image: '/images/img-0136.jpg', to: '/destinations/spain', span: 'half' },
      { name: 'Tunisia', image: '/images/img-0165.jpg', to: '/destinations/tunisia', span: 'half' },
      { name: 'Tanzania', image: '/images/img-0125.jpg', to: '/destinations/tanzania', span: 'half' },
    ],
  },
  process: [
    { icon: 'forum', title: 'Discover', text: 'We listen — your dreams, budget and style.' },
    { icon: 'design_services', title: 'Design', text: 'Our experts craft your perfect itinerary.' },
    { icon: 'task_alt', title: 'Refine', text: 'We fine-tune every detail together.' },
    { icon: 'lock', title: 'Confirm', text: 'Seamless booking with transparent pricing.' },
    { icon: 'celebration', title: 'Travel', text: 'You fly — we handle everything else.' },
  ],
  stats: [
    { value: 15, suffix: '+', label: 'Years of Excellence' },
    { value: 10000, suffix: '+', label: 'Happy Travelers' },
    { value: 5, suffix: '', label: 'World-Class Destinations' },
    { value: 98, suffix: '%', label: 'Recommendation Rate' },
  ],
  team: [
    { name: 'Julian Vane', role: 'CEO & Founder', image: '/images/img-0154.jpg' },
    { name: 'Elena Thorne', role: 'Senior Consultant', image: '/images/img-0155.jpg' },
    { name: 'Marcus Chen', role: 'Destination Specialist', image: '/images/img-0156.jpg' },
    { name: 'Sarah Jenkins', role: 'Success Manager', image: '/images/img-0157.jpg' },
  ],
  gallery: [
    { src: '/images/img-0158.jpg', alt: 'Travel moment captured in Bali' },
    { src: '/images/img-0072.jpg', alt: 'Travel moment captured in Dubai' },
    { src: '/images/img-0118.jpg', alt: 'Travel moment captured in Spain' },
    { src: '/images/img-0130.jpg', alt: 'Travel moment captured in Tunisia' },
    { src: '/images/img-0128.jpg', alt: 'Travel moment captured in Tanzania' },
    { src: '/images/img-0001.jpg', alt: 'Travel moment captured on safari' },
  ],
  testimonials: [
    {
      name: 'Olivia Martin',
      origin: 'Bali, 2024',
      text: 'They anticipated everything — even the birthday cake. This is what true luxury travel feels like.',
      rating: 5,
      avatar: '/images/img-0183.jpg',
    },
    {
      name: 'David Chen',
      origin: "Dubai, 2023",
      text: "The most professional travel team I've ever worked with. Seamless from quote to return flight.",
      rating: 5,
      avatar: "/images/img-0184.jpg",
    },
    {
      name: 'Anna Kowalski',
      origin: 'Tanzania, 2024',
      text: 'Our safari was beyond words. Their on-ground team in the Serengeti was extraordinary.',
      rating: 5,
      avatar: '/images/img-0185.jpg',
    },
  ],
  faqs: [
    { q: 'How long does it take to plan a trip?', a: 'Most bespoke journeys are designed within 48 hours of your first consultation.' },
    { q: 'Do you only plan luxury travel?', a: 'We specialise in premium experiences, but every budget gets the same obsessive attention to detail.' },
    { q: 'Which destinations do you cover?', a: 'Our core destinations are Bali, Dubai, Spain, Tunisia and Tanzania — with multi-country journeys on request.' },
    { q: "Can you help with special occasions?", a: "Honeymoons, proposals, milestone birthdays — tell us the occasion and we'll make it unforgettable." },
  ],
};

/* ---------------- Contact page ---------------- */

export const contactPage = {
  hero: {
    image: "/images/img-0109.jpg",
    eyebrow: "Contact Us",
    title: "Let's Plan Your Dream Vacation",
    subtitle: "Our luxury travel experts are ready to design your perfect escape.",
  },
  cards: [
    { icon: 'location_on', title: 'Visit Us', lines: ['Algeria Office', '123 Rue de la Liberté', 'Algiers, Algeria'] },
    { icon: 'call', title: 'Call & WhatsApp', lines: ['+213 (0) 550 123 456', 'Available 24/7'] },
    { icon: 'mail', title: 'Email Us', lines: ['hello@summerescape.com', 'support@summerescape.com'] },
    { icon: 'schedule', title: 'Business Hours', lines: ['Sun – Thu: 09:00 – 18:00', 'Saturday: 10:00 – 15:00'] },
  ],
  form: {
    destinations: [
      { value: 'bali', label: 'Bali, Indonesia' },
      { value: 'dubai', label: 'Dubai, UAE' },
      { value: 'spain', label: 'Barcelona, Spain' },
      { value: 'tunisia', label: 'Djerba, Tunisia' },
      { value: 'tanzania', label: 'Zanzibar, Tanzania' },
    ],
  },
  advantages: [
    { icon: 'design_services', title: 'Personalized Planning', text: 'Every itinerary is designed around you — never a template.' },
    { icon: 'hotel', title: "Handpicked Hotels", text: "We've personally visited and verified every property we recommend." },
    { icon: "support_agent", title: '24/7 Support', text: 'Real human support, wherever you are, whenever you need us.' },
    { icon: 'verified_user', title: 'Best Price Guarantee', text: 'Insider rates and transparent pricing — guaranteed.' },
  ],
  office: {
    title: 'Visit Our Flagship Office',
    text: 'Step into our Algiers flagship for a complimentary consultation, a coffee, and a first look at your next adventure.',
    image: '/images/img-0110.jpg',
    perks: [
      { icon: 'local_parking', label: 'Private Parking' },
      { icon: 'accessible', label: 'Wheelchair Access' },
      { icon: 'coffee', label: 'Free Consultation' },
      { icon: 'bakery_dining', label: 'Premium Refreshments' },
    ],
    status: "Office Open Now",
  },
  cta: {
    title: "Let's Plan Your Dream Vacation Together",
    text: "Book a free consultation with a travel designer — or message us on WhatsApp for a same-day reply.",
  },
  faqs: [
    { q: 'How quickly will I receive a quote?', a: 'Most detailed quotes arrive within 24–48 hours, often faster.' },
    { q: 'Can I fully customise my trip?', a: 'Yes — every element is customisable, from hotels to activities to flight class.' },
    { q: 'Do you provide visa assistance?', a: 'We handle visa guidance and paperwork support for every destination.' },
    { q: 'Is travel insurance included?', a: 'Comprehensive travel insurance is included with every package booking.' },
    { q: 'What payment methods do you accept?', a: 'Bank transfer, major credit cards and flexible instalment plans.' },
    { q: 'Do you plan group and corporate travel?', a: 'Absolutely — retreats, incentives and group journeys are our specialty.' },
  ],
};
