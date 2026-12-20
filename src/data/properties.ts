export interface GalleryItem {
  src: string;
  alt: string;
}

export interface VideoItem {
  src: string;
  poster: string;
  label: string;
}

export interface ShowcaseVideo {
  id: string;
  propId: string;
  projectLoc: string;
  src: string;
  poster: string;
  thumbTitle: string;
  thumbSub: string;
  tag: string;
  title: string;
  desc: string;
  bullets: string[];
}

export interface PropertyItem {
  id: string;
  slug: string;
  url: string;
  title: string;
  badge: string;
  approvalTag: string;
  type: string;
  location: string;
  corridor: 'noida' | 'noida73' | 'haridwar';
  address: string;
  bhk: string;
  area: string;
  price: string;
  downPayment: string;
  furnishing: string;
  floorPlanUrl?: string;
  pdfUrl?: string;
  pdfLabel?: string;
  categories: string[];
  cardImage: string;
  gallery: GalleryItem[];
  videos: VideoItem[];
  shortDesc: string;
  description: string;
  pricingRows: [string, string][];
  features: string[];
  nearby: string[];
  loanNote: string;
}

export interface CategoryOption {
  id: string;
  label: string;
}

export interface LocationOption {
  id: 'all' | 'noida' | 'noida73' | 'haridwar';
  label: string;
  subtitle: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  city: string;
  project: string;
  rating: number;
  dateLabel: string;
  quote: string;
}

export interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  body: string[];
  ctaHref: string;
  ctaLabel: string;
}

export const SITE_INFO = {
  brandName: 'CHAUDHARY DEVELOPERS',
  tagline: 'WE MAKE HOMES',
  phoneDisplay: '+91 83840 17569',
  phoneTel: 'tel:+918384017569',
  waBase: 'https://wa.me/918384017569?text=',
  googleBusinessUrl: 'https://share.google/GkpNKxyzF9D0V36cF',
  logoUrl: '/assets/aistudio/Chaudhary_Developers_Logo_26e8f692.png',
  noidaSiteAddress: 'Sector 110, Noida, Uttar Pradesh',
  haridwarSiteAddress: 'Riverside City, Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar, Uttarakhand 247665',
  corporateOffice: 'A20, Global Business Park, Block A, Sector-63, Noida 201309',
  reraNumber: 'UKREP06260000743',
};

export const DIRECTOR_INFO = {
  name: 'Vipin Singh',
  role: 'Founder & Director — Chaudhary Developers',
  experienceYears: '7+ Years',
  flatsDelivered: '250+ Flats',
  housesDelivered: '100+ Houses',
  plotsDelivered: '1,000+ Plots',
  phoneDisplay: '+91 99539 03512',
  phoneTel: 'tel:+919953903512',
  waBase: 'https://wa.me/919953903512?text=',
  photoUrl: '/assets/aistudio/image_2ab365b8.png',
  bio: 'I am Vipin Singh, owner of Chaudhary Developers, working for the last 7 years in real estate — delivering more than 250 flats, more than 100 independent houses, and successfully delivering 1,000 residential plots.',
  highlights: [
    '7+ years of hands-on real estate development across residential apartments, independent houses, and plotted townships.',
    'More than 250 ready & delivered flats built with practical family layouts and clear registry documentation.',
    'More than 100 independent houses completed with transparent construction quality.',
    '1,000 residential plots successfully delivered with proper road, utility, and gated community planning.',
  ],
};

export const PROPERTIES: PropertyItem[] = [
  {
    id: 'noida-3bhk-110',
    slug: 'noida-3bhk-110',
    url: '/projects/noida-3bhk-110',
    title: '3 BHK Ready-to-Move Apartment',
    badge: 'Ready to Move',
    approvalTag: "Registry Open • Noida Sector 110 • 40' × 45' Plot Floor Plan",
    type: '3 BHK Residential Flat (Noida Sector 110)',
    location: 'Noida Sector 110 • Near Yatharth Hospital',
    corridor: 'noida',
    address: 'Sector 110, Noida, Uttar Pradesh (Front / Road-Side Facing)',
    bhk: '3 BHK',
    area: '1,400 Sq. Ft.',
    price: '₹62 Lakh',
    downPayment: '₹10 Lakh Down Payment',
    furnishing: 'Semi-Furnished',
    pdfUrl: '/assets/aistudio/40_X_45-Model_746bdd2d.pdf',
    pdfLabel: 'Download 3 BHK 40×45 Layout (PDF)',
    categories: ['all', '3-bhk', 'residential', 'ready-to-move', 'premium'],
    cardImage: '/assets/extracted/noida_living.jpg',
    gallery: [
      { src: '/assets/extracted/noida_living.jpg', alt: 'Finished Living & Drawing Room with Cove Lighting' },
      { src: '/assets/extracted/noida_kitchen.jpg', alt: 'Teal & White Modular Kitchen with Soft-Close Drawers' },
      { src: '/assets/extracted/noida_tvpanel.jpg', alt: 'Backlit Marble-Look TV Panel & Wood Slats' },
      { src: '/assets/extracted/noida3bhk_wardrobe.jpg', alt: 'Bedroom Wardrobe & Wood Trim Finishing' },
      { src: '/assets/extracted/noida3bhk_kitchen.jpg', alt: 'Modular Kitchen Storage Cabinets' },
      { src: '/assets/extracted/noida3bhk_balcony.jpg', alt: 'Front Road-Facing Balcony View' },
      { src: '/assets/extracted/noida_smartlock.jpg', alt: 'Sample Unit Smart Main Door Lock' },
      { src: '/assets/extracted/noida3bhk_plan_40x45.jpg', alt: "3 BHK 40' × 45' Typical Floor Plan (40 X 45-Model.pdf)" },
    ],
    videos: [
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.39.21_PM__2__354316a8.mp4',
        poster: '/assets/extracted/noida3bhk_wardrobe.jpg',
        label: '3 BHK Walkthrough (Noida Sec 110)',
      },
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.39.21_PM__1__68fe66d2.mp4',
        poster: '/assets/extracted/noida_living.jpg',
        label: 'Sample Finished Tour & Amenities',
      },
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.39.21_PM_f98a8c06.mp4',
        poster: '/assets/extracted/noida_kitchen.jpg',
        label: 'Sample Interior Finishes Tour',
      },
    ],
    shortDesc:
      "1,400 sq. ft. front road-facing 3 BHK flat on a 40' × 45' floor layout near Yatharth Hospital & NSEZ/Sec-101 metro.",
    description:
      "This ready-to-move 1,400 sq. ft. 3 BHK apartment in Noida Sector 110 follows a spacious 40' × 45' Typical Floor Plan (2 units per floor with central 5' × 5' lift). Each residence includes a Drawing Room (16'-4.5\" × 10'), dedicated Dining Area (13' × 10'-1.5\"), Kitchen (9'-9\" × 6'-6\"), 3 Bedrooms, 2 Toilets, and a 4' front road-facing balcony, plus semi-furnished interiors and registry open status.",
    pricingRows: [
      ['Asking Price', '₹62 Lakh'],
      ['Unit Area', '1,400 Sq. Ft. (3 BHK)'],
      ['Floor Plan Layout', "40' × 45' Plot (2 Units / Floor + Lift)"],
      ['Estimated Down Payment', '₹10 Lakh'],
      ['Balance / Financing', '80% – 90% Home Loan*'],
      ['Registry Status & Facing', 'Open • Front / Road-Side Facing'],
    ],
    features: [
      "40' × 45' layout: 3 Bedrooms (12'-10.5\"×9'-6\", 12'×9'-6\", 10'-6\"×10'-10.5\"), Drawing Room (16'-4.5\"×10') & Dining Area",
      "Central 5' × 5' passenger lift & wide staircase access per floor",
      "Modular kitchen (9'-9\" × 6'-6\") with soft-close cabinetry (RO & chimney in sample showcase)",
      'Semi-furnished false ceiling, LED cove lighting, ceiling fans, TV panel & full-height wardrobes',
      "4' Front road-facing balcony & 2 toilets (7'-6\"×4'-6\" & 6'-6\"×4'-6\") + digital smart lock (sample)",
    ],
    nearby: [
      'NSEZ & Sector 101 Metro Stations: within ~2 – 3 km',
      'Yatharth Multi-Speciality Hospital: within ~1 – 2 km',
      'Schools, neighbourhood parks & shopping malls: within ~3 km',
    ],
    loanNote:
      '80% to 90% bank loan available with ₹10 Lakh down payment (subject to lender eligibility and document verification).',
  },
  {
    id: 'sky-homes-2bhk',
    slug: 'sky-homes-2bhk',
    url: '/projects/sky-homes-2bhk',
    title: 'Sky Homes — 2 BHK Residence',
    badge: 'Ready to Move',
    approvalTag: "Registry Open • Noida Sector 110 • 30' × 45' Plot Floor Plan",
    type: '2 BHK Residential Flat (Noida Sector 110)',
    location: 'Noida Sector 110',
    corridor: 'noida',
    address: 'Sky Homes, Sector 110, Noida, Uttar Pradesh',
    bhk: '2 BHK',
    area: '1,010 Sq. Ft.',
    price: '₹46 Lakh',
    downPayment: '₹6 Lakh Down Payment',
    furnishing: 'Semi-Furnished',
    categories: ['all', '2-bhk', 'residential', 'ready-to-move'],
    cardImage: '/assets/extracted/sky2bhk_tv_unit.jpg',
    gallery: [
      { src: '/assets/extracted/sky2bhk_tv_unit.jpg', alt: 'Living Room TV Console with Wood & Marble Panel' },
      { src: '/assets/extracted/sky2bhk_kitchen.jpg', alt: 'L-Shaped Modular Kitchen with Overhead Storage' },
      { src: '/assets/extracted/sky2bhk_ceiling.jpg', alt: 'Bedroom Geometric LED False Ceiling' },
      { src: '/assets/extracted/sky2bhk_wardrobe.jpg', alt: 'Sliding Marble-Finish Bedroom Almirah' },
      { src: '/assets/extracted/sky2bhk_living.jpg', alt: 'Spacious Drawing Room Wall Moulding & Marble Flooring' },
      { src: '/assets/extracted/noida_plan_30x45.jpg', alt: "Sky Homes 2 BHK — 30' × 45' Typical Floor Plan" },
    ],
    videos: [
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.53.34_PM_710684c7.mp4',
        poster: '/assets/extracted/sky2bhk_tv_unit.jpg',
        label: 'Sky Homes 2 BHK Walkthrough (1,010 Sq. Ft.)',
      },
    ],
    shortDesc:
      "Well-planned 1,010 sq. ft. 2 BHK flat (30' × 45' plan) with false ceilings, wooden almirah, modular kitchen, and 24-hour CCTV.",
    description:
      "Sky Homes in Noida Sector 110 delivers a thoughtfully finished 1,010 sq. ft. 2 BHK apartment (30' × 45' Typical Floor Plan) tailored for nuclear families and working professionals. Every living space features plastic paint, multi-tier LED false ceilings, ceiling fans, a marble-finish sliding wooden almirah, TV panel, and L-shaped modular kitchen—backed by 24-hour CCTV surveillance and walkable access to schools and parks.",
    pricingRows: [
      ['Asking Price', '₹46 Lakh'],
      ['Unit Area', '1,010 Sq. Ft. (2 BHK)'],
      ['Floor Plan Layout', "30' × 45' Plot (Dual Units + Lift)"],
      ['Estimated Down Payment', '₹6 Lakh'],
      ['Balance / Financing', '~80% Home Loan*'],
      ['Registry Status', 'Open'],
    ],
    features: [
      'L-shaped Modular Kitchen with gloss overhead & lower drawers',
      'False ceiling with LED lights in all bedrooms & drawing room',
      'Sliding wooden almirah with vanity shelf, plastic paint & ceiling fans',
      'Custom TV panel & marble-look flooring throughout',
      '24-Hour CCTV surveillance around building premises',
    ],
    nearby: [
      'Metro Station (NSEZ / Sec-101 corridor): ~1.5 – 2 km',
      '4 – 5 Schools: ~500 – 600 m | Green Park: ~500 m',
      'Multi-Speciality Hospital: ~1 – 2 km | 2 – 3 Malls: within ~2 km',
    ],
    loanNote:
      'Approx. 80% loan facility available with ₹6 Lakh down payment (subject to lender eligibility and property verification).',
  },
  {
    id: 'sidh-apartment-4bhk',
    slug: 'sidh-apartment-4bhk',
    url: '/projects/sidh-apartment-4bhk',
    title: 'Sidh Apartment — 4 BHK',
    badge: '4 BHK',
    approvalTag: 'Noida Sector 73 • Near Sector 51 & 52 Metro',
    type: '4 BHK Apartment',
    location: 'Noida Sector 73 • Near Sector 51 & 52 Metro',
    corridor: 'noida73',
    address: 'Sidh Apartment, Sector 73, Noida, Uttar Pradesh',
    bhk: '4 BHK',
    area: '1,600 / 1,700 Sq. Ft.',
    price: '₹72 / ₹75 Lakh',
    downPayment: 'On enquiry',
    furnishing: 'Modular kitchen & almirah',
    categories: ['all', '4-bhk', 'residential'],
    cardImage: '/assets/sidh73/1.jpg',
    gallery: [
      { src: '/assets/sidh73/1.jpg', alt: 'Bedroom with fitted almirah and TV panel' },
      { src: '/assets/sidh73/2.jpg', alt: 'Modular kitchen with under-cabinet lights' },
      { src: '/assets/sidh73/3.jpg', alt: 'Living area with chandelier' },
      { src: '/assets/sidh73/4.jpg', alt: 'Built-in wardrobe and shelving' },
      { src: '/assets/sidh73/5.jpg', alt: 'Bedroom with recessed ceiling lights' },
      { src: '/assets/sidh73/6.jpg', alt: 'Wood-finish bedroom floor' },
      { src: '/assets/sidh73/7.jpg', alt: 'Bedroom window and ceiling fan' },
      { src: '/assets/sidh73/8.jpg', alt: 'View from bedroom into hallway' },
      { src: '/assets/sidh73/9.jpg', alt: 'Window and doorway from the hall' },
    ],
    videos: [{ src: '/assets/sidh73/tour.mp4', poster: '/assets/sidh73/3.jpg', label: 'Sidh Apartment • 4 BHK walkthrough' }],
    shortDesc: '1,600 sq. ft. for ₹72 lakh or 1,700 sq. ft. for ₹75 lakh. Includes a modular kitchen, almirah, lights and fans.',
    description: 'Sidh Apartment offers two 4 BHK sizes in Noida Sector 73, near the Sector 51 and Sector 52 metro stations. The park is 200 m away and the local market is 300 m away.',
    pricingRows: [['1,600 sq. ft. • 4 BHK', '₹72 lakh'], ['1,700 sq. ft. • 4 BHK', '₹75 lakh']],
    features: ['Lift', 'Parking', 'Security guard', 'Almirah', 'Lights and ceiling fans', 'Modular kitchen'],
    nearby: ['Metro • 2.5 km (Sector 51 / 52)', 'Park • 200 m', 'Market • 300 m', 'School • 500 m', 'SRS Hospital • 500 m'],
    loanNote: 'Please confirm availability and payment terms for your preferred size.',
  },
  {
    id: 'shoolin-home-3bhk', slug: 'shoolin-home-3bhk', url: '/projects/shoolin-home-3bhk',
    title: 'Shoolin Home — 3 BHK', badge: '3 BHK',
    approvalTag: 'Noida Sector 73 • Metro 2 km away',
    type: 'Semi-furnished 3 BHK Apartment',
    location: 'Noida Sector 73 • Metro 2 km away', corridor: 'noida73',
    address: 'Shoolin Home, Sector 73, Noida, Uttar Pradesh',
    bhk: '3 BHK', area: '1,300 / 1,350 sq. ft.', price: '₹50–51 lakh',
    furnishing: 'Semi-furnished', downPayment: 'On enquiry',
    pdfUrl: '/assets/shoolin/brochure.pdf', pdfLabel: 'Download Shoolin Home brochure & floor plan (PDF)',
    categories: ['all', '3-bhk', 'residential'],
    cardImage: '/assets/shoolin/living.jpg',
    gallery: [
      {src: '/assets/shoolin/living.jpg', alt: 'Living area with chandelier and modular kitchen'},
      {src: '/assets/shoolin/building.jpg', alt: 'Shoolin Homes-1 exterior illustration from the brochure'},
      {src: '/assets/shoolin/room.jpg', alt: 'Bedroom with ceiling fan and recessed lighting'},
      {src: '/assets/shoolin/wall.jpg', alt: 'Wood-finish feature wall'},
      {src: '/assets/shoolin/hall.jpg', alt: 'Hall with patterned wallpaper'},
      {src: '/assets/shoolin/plan.jpg', alt: 'Floor layouts from the Shoolin Home brochure'},
    ],
    videos: [{src: '/assets/shoolin/tour.mp4', poster: '/assets/shoolin/living.jpg', label: 'Shoolin Home • 3 BHK walkthrough'}],
    shortDesc: '1,300 sq. ft. for ₹50 lakh or 1,350 sq. ft. for ₹51 lakh. Both sizes include a modular kitchen and wooden wardrobes.',
    description: 'Shoolin Home offers semi-furnished 3 BHK flats in Sector 73. The 1,300 sq. ft. flat is listed at ₹50 lakh and the 1,350 sq. ft. flat at ₹51 lakh. An international school and a children’s play area are each 500 m away.',
    pricingRows: [['3 BHK • 1,300 sq. ft.', '₹50 lakh'], ['3 BHK • 1,350 sq. ft.', '₹51 lakh'], ['Electricity meter (brochure)', '₹70,000 extra'], ['Registration', 'Extra as applicable']],
    features: ['Modular kitchen', 'Ceiling fans and LED lights', 'Wooden wardrobes', 'Plastic paint and wallpaper', 'False ceiling', '24/7 security guard and CCTV surveillance'],
    nearby: ['Metro station • 2 km', 'International school • 500 m', 'Multi-speciality hospital • 1 km', 'Shopping malls • 2 km', 'Children’s play area • 500 m', 'Sports stadium • 500 m'],
    loanNote: 'Please confirm the total charges and payment schedule before booking.',
  },
  {
    id: 'grah-pravesh', slug: 'grah-pravesh', url: '/projects/grah-pravesh',
    title: 'Grah Pravesh — 3 & 4 BHK', badge: '3 & 4 BHK',
    approvalTag: 'Near Sector 51 & 52 Metro • Noida Sector 73',
    type: '3 & 4 BHK Apartments', corridor: 'noida73',
    location: 'Noida Sector 73 • Near Sector 51 & 52 Metro',
    address: 'Grah Pravesh, Sector 73, Noida, Uttar Pradesh',
    bhk: '3 & 4 BHK', area: '1,400 / 1,500 / 1,700 sq. ft.', price: '₹64–75 lakh',
    furnishing: 'Modular kitchen & almirah', downPayment: 'On enquiry',
    categories: ['all', '3-bhk', '4-bhk', 'residential'],
    cardImage: '/assets/grah-pravesh/living.jpg',
    gallery: [
      {src: '/assets/grah-pravesh/living.jpg', alt: 'Living area and entrance to the modular kitchen'},
      {src: '/assets/grah-pravesh/kitchen.jpg', alt: 'Kitchen cabinets and worktop'},
      {src: '/assets/grah-pravesh/hall.jpg', alt: 'Hall with recessed lighting'},
      {src: '/assets/grah-pravesh/room.jpg', alt: 'Room overlooking the balcony'},
      {src: '/assets/grah-pravesh/balcony.jpg', alt: 'Balcony railing and tiled floor'},
      {src: '/assets/grah-pravesh/wardrobe.jpg', alt: 'Fitted almirah with open shelves'},
    ],
    videos: [{src: '/assets/grah-pravesh/tour.mp4', poster: '/assets/grah-pravesh/living.jpg', label: 'Grah Pravesh • Apartment walkthrough'}],
    shortDesc: '3 BHK flats cost ₹64 lakh for 1,400 sq. ft. or ₹65 lakh for 1,500 sq. ft. The 1,700 sq. ft. 4 BHK is ₹75 lakh.',
    description: 'Grah Pravesh offers two 3 BHK layouts and a 1,700 sq. ft. 4 BHK in Noida Sector 73. Each flat includes a modular kitchen, an almirah, lights and fans. The market is 600 m away and the school is 650 m away.',
    pricingRows: [['3 BHK • 1,400 sq. ft.', '₹64 lakh'], ['3 BHK • 1,500 sq. ft.', '₹65 lakh'], ['4 BHK • 1,700 sq. ft.', '₹75 lakh']],
    features: ['Lift', 'Parking', 'Security guard', 'Almirah', 'Lights and fans', 'Modular kitchen'],
    nearby: ['Metro • 2.5 km (Sector 51 / 52)', 'Market • 600 m', 'School • 650 m', 'Park • 700 m', 'Hospital • 800 m'],
    loanNote: 'Please confirm availability and payment terms for your preferred size.',
  },
  {
    id: 'ashirwad-apartment-4bhk', slug: 'ashirwad-apartment-4bhk', url: '/projects/ashirwad-apartment-4bhk',
    title: 'Ashirwad Apartment — 4 BHK', badge: '4 BHK',
    approvalTag: 'Noida Sector 73 • Near Sector 51 & 52 Metro',
    type: '4 BHK Apartment', corridor: 'noida73',
    location: 'Noida Sector 73 • Near Sector 51 & 52 Metro',
    address: 'Ashirwad Apartment, Sector 73, Noida, Uttar Pradesh',
    bhk: '4 BHK', area: '1,600 sq. ft.', price: '₹60 lakh',
    furnishing: 'Modular kitchen & almirah', downPayment: 'On enquiry',
    categories: ['all', '4-bhk', 'residential'],
    cardImage: '/assets/ashirwad/room.jpg',
    gallery: [{src: '/assets/ashirwad/room.jpg', alt: 'Ashirwad Apartment room with an almirah, ceiling fan and recessed lighting'}],
    videos: [],
    shortDesc: '1,600 sq. ft. flat with a modular kitchen and almirah. The market is 500 m away and Authority Park is 600 m away.',
    description: 'This 1,600 sq. ft. 4 BHK at Ashirwad Apartment is listed at ₹60 lakh. The flat includes a modular kitchen, almirah, lights and fans. The building has a lift, parking and a security guard.',
    pricingRows: [['4 BHK • 1,600 sq. ft.', '₹60 lakh']],
    features: ['Lift', 'Parking', 'Security guard', 'Almirah', 'Lights and fans', 'Modular kitchen'],
    nearby: ['Metro • 2.5 km (Sector 51 / 52)', 'Market • 500 m', 'Authority Park • 600 m', 'School • 650 m', 'SRS Hospital • 750 m'],
    loanNote: 'Please confirm availability and payment terms before booking.',
  },
  {
    id: 'ambika-apartment', slug: 'ambika-apartment', url: '/projects/ambika-apartment',
    title: 'Ambika Apartment — 1 & 3 BHK', badge: '1 & 3 BHK',
    approvalTag: 'Noida Sector 73 • Metro 1.5–2 km away',
    type: 'Semi-finished apartments', corridor: 'noida73',
    location: 'Noida Sector 73 • Metro 1.5–2 km away',
    address: 'Ambika Apartment, Sector 73, Noida, Uttar Pradesh',
    bhk: '1 & 3 BHK', area: '600 / 1,400 sq. ft.', price: '₹30 / ₹65 lakh',
    furnishing: 'Semi-finished', downPayment: 'On enquiry',
    categories: ['all', '1-bhk', '3-bhk', 'residential'],
    cardImage: '/assets/ambika/floor-plan.png',
    gallery: [{src: '/assets/ambika/floor-plan.png', alt: 'Ambika Apartment floor plan with a central 1 BHK and 3 BHK flats on either side'}],
    floorPlanUrl: '/assets/ambika/floor-plan.png',
    videos: [],
    shortDesc: 'The 600 sq. ft. 1 BHK is ₹30 lakh and the 1,400 sq. ft. 3 BHK is ₹65 lakh. Both include a modular kitchen and wooden almirah.',
    description: 'Ambika Apartment offers two semi-finished layouts in Noida Sector 73. The 600 sq. ft. 1 BHK is listed at ₹30 lakh and the 1,400 sq. ft. 3 BHK at ₹65 lakh. Both have false ceilings in every bedroom and the drawing room.',
    pricingRows: [['1 BHK • 600 sq. ft.', '₹30 lakh'], ['3 BHK • 1,400 sq. ft.', '₹65 lakh']],
    features: ['Modular kitchen', 'False ceilings in all bedrooms and the drawing room', 'Wooden almirah', 'LED lights and ceiling fans', 'Plastic paint', 'TV panel', '24-hour CCTV surveillance'],
    nearby: ['Metro station • 1.5–2 km', 'Park • within 500 m', '4–5 schools • 500 m to 1 km, including DPS, Raghav Global School, Global Public School and Yadu Public School', 'Multi-speciality hospital • 1 km', '2–3 shopping malls • within 2 km'],
    loanNote: 'Please confirm availability and payment terms for your preferred layout.',
  },
  {
    id: 'riverside-4bhk',
    slug: 'riverside-4bhk',
    url: '/projects/riverside-4bhk',
    title: 'Riverside City — 4 BHK + S Apartments',
    badge: 'Township Residence',
    approvalTag: 'HRDA Approved • Project RERA: UKREP06260000743 • Golden Avenue Developers',
    type: '4 BHK + Servant Luxury Flat (Haridwar)',
    location: 'Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar',
    corridor: 'haridwar',
    address: 'Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar, Uttarakhand 247665',
    bhk: '4 BHK + Servant',
    area: '2,700 Sq. Ft. (Only Size)',
    price: 'BSP ₹5,500 / Sq. Ft.',
    downPayment: '30:70 & 50:50 Plans',
    furnishing: '2-Ton Godrej Inverter AC in Living Room',
    pdfUrl: '/assets/aistudio/Broucher__1__1b245292.pdf',
    pdfLabel: 'Download Riverside City Brochure (PDF)',
    categories: ['all', '4-bhk', 'residential', 'premium', 'investment'],
    cardImage: '/assets/extracted/rc_clubhouse.jpg',
    gallery: [
      { src: '/assets/extracted/rc_clubhouse.jpg', alt: 'Glass-Fronted Clubhouse, Pool & Landscaped Lawns' },
      { src: '/assets/extracted/rc_gateway.jpg', alt: 'Twin-Arch Signature Entrance Gateway' },
      { src: '/assets/extracted/rc_plan_4bhk.jpg', alt: '2,700 Sq. Ft. 4 BHK + S Architectural Floor Plan' },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_9.43.26_PM_496c16b7.jpeg',
        alt: 'Official 4 BHK + S (2,700 Sq. Ft.) Pricing & Payment Plan',
      },
      { src: '/assets/extracted/rc_brochure_p02.jpg', alt: 'Trusted Brand Partners — Godrej, Somany, Jaquar, Legrand, Johnson' },
      { src: '/assets/extracted/rc_brochure_p01.jpg', alt: 'Close to Home — Key Distances Along NH-334' },
    ],
    videos: [
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.24_PM_c5462f16.mp4',
        poster: '/assets/extracted/rc_vid_walkthrough.jpg',
        label: 'Riverside City Haridwar — Township & 4 BHK Walkthrough',
      },
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.23_PM_ca8554d9.mp4',
        poster: '/assets/extracted/rc_vid_clubhouse.jpg',
        label: 'Riverside City Clubhouse, Gateway & Gardens',
      },
    ],
    shortDesc:
      'Single exclusive 2,700 sq. ft. 4 BHK + Servant flats in HRDA & RERA approved NH-334 Haridwar township with 30:70 & 50:50 plans.',
    description:
      'Riverside City (by Golden Avenue Developers • HRDA Approved • Project RERA Reg. No. UKREP06260000743) offers 4 BHK + Servant luxury apartments exclusively in the expansive 2,700 sq. ft. single size along Haridwar’s Near Patanjali, Delhi–Haridwar Highway (NH-334). Homes feature 100% Vastu-compliant planning, dedicated living-room temple area, servant room, 1 covered + 1 open parking allocation, and a Godrej 2-ton inverter AC in the living room. Corporate Office: A20, Global Business Park, Block A, Sector-63, Noida 201309.',
    pricingRows: [
      ['Exclusive Unit Size', '2,700 Sq. Ft. Only (4 BHK + Servant)'],
      ['Basic Sale Price (BSP)', '₹5,500 / sq. ft.'],
      ['GST', '5%'],
      ['Car Parking (1 Covered + 1 Open)', '₹3,00,000'],
      ['Power Backup (4 KVA)', '₹1,40,000'],
      ['Electricity Infra Charges', '₹1,00,000'],
      ['Club Charges', '₹5,00,000'],
      ['Add-on Terrace Right (4th Floor Only)', '+ ₹15,00,000'],
      ['Payment Plans', '30:70 Plan & 50:50 Plan'],
      ['Cheque / Draft in Favour of', 'Paras Jain Productions Private Limited'],
    ],
    features: [
      "Exclusive 2,700 sq. ft. layout: Drawing Room (18'-4\"×14'-2\"), Dining, Kitchen, Servant Room & 2 Balconies",
      '100% Vastu-compliant design with dedicated temple space in living room & Godrej 2-ton inverter AC',
      'Trusted Brands: Somany, Halonix, CenturyPly, Asian Paints, JK Lakshmi, Jindal Steel, Crompton, Johnson Lifts, Jaquar, Kent, Legrand',
      'Glass-fronted Clubhouse with Swimming Pool & Gym, 3 Landscaped Parks & 24×7 CCTV Security',
      'Project RERA: UKREP06260000743 • HRDA Approved • Corporate Office: A20 Global Business Park, Sec-63 Noida',
    ],
    nearby: [
      'COER University (1 min) • Montfort School Roorkee (2 min) • Hyatt Place (3 min)',
      'Patanjali Yogpeeth, Crystal World Water Park & IIT Roorkee (5 min)',
      'SIDCUL Haridwar & The Pentagon Mall (7 min) • Har Ki Pauri (15 min) • Noida Office (180 km)',
    ],
    loanNote:
      '30:70 & 50:50 payment schedules offered per official pricing sheet; cheques/drafts payable to Paras Jain Productions Private Limited.',
  },
  {
    id: 'riverside-plots',
    slug: 'riverside-plots',
    url: '/projects/riverside-plots',
    title: 'Riverside City — 2,700 Sq. Ft. Plots',
    badge: 'Township Plots',
    approvalTag: 'HRDA Approved • Project RERA: UKREP06260000743 • 300 Sq. Yd.* (2,700 Sq. Ft. Only Size)',
    type: 'Residential Plots (Haridwar)',
    location: 'Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar',
    corridor: 'haridwar',
    address: 'Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar, Uttarakhand 247665',
    bhk: 'Residential Plot',
    area: '300 Sq. Yd.* (2,700 Sq. Ft.)',
    price: 'BSP ₹58,500 / Sq. Yd.',
    downPayment: '10% Booking (DP / Flexi)',
    furnishing: 'HRDA Approved Gated Infrastructure',
    pdfUrl: '/assets/aistudio/Broucher__1__1b245292.pdf',
    pdfLabel: 'Download Riverside City Brochure (PDF)',
    categories: ['all', 'residential', 'investment'],
    cardImage: '/assets/extracted/rc_parks.jpg',
    gallery: [
      { src: '/assets/extracted/rc_parks.jpg', alt: 'Palm-Lined Avenues & Landscaped Township Plots' },
      { src: '/assets/extracted/rc_gateway.jpg', alt: 'Twin-Arch Signature Gateway' },
      { src: '/assets/extracted/rc_brochure_p03.jpg', alt: 'Master Township Aerial Perspective' },
      { src: '/assets/extracted/rc_brochure_p04.jpg', alt: 'HRDA Approved Service Layout Plan (15m/12m/9m Roads, Parks, STP)' },
      {
        src: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_9.43.25_PM_b476efd2.jpeg',
        alt: 'Official Plot Launch Pricing & Payment Plan Sheet',
      },
      { src: '/assets/extracted/rc_location_map.jpg', alt: 'Haridwar Connectivity & Distance Map' },
    ],
    videos: [
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.22_PM_911b6c1a.mp4',
        poster: '/assets/extracted/rc_vid_masterplan.jpg',
        label: 'Golden Avenue Developers — Township Master Plan & Plots',
      },
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.24_PM_c5462f16.mp4',
        poster: '/assets/extracted/rc_vid_walkthrough.jpg',
        label: 'Riverside City Haridwar — Aerial Plots & Township Reel',
      },
    ],
    shortDesc:
      'Single exclusive 300 sq. yd.* (2,700 sq. ft.) plot size along NH-334 with DP (₹1,800/sq.yd. discount) & Flexi 90-day plans.',
    description:
      'Build your bespoke residence inside HRDA & Project RERA approved Riverside City (UKREP06260000743, Golden Avenue Developers). Offered exclusively in the 300 sq. yd.* (2,700 sq. ft.) single plot size, parcels sit along landscaped avenues and 15m/12m/9m wide internal roads with twin-arch gated security, underground electricity infrastructure, 65 KLD STP, rainwater harvesting, DP (30-day) & Flexi (90-day) payment plans.',
    pricingRows: [
      ['Exclusive Plot Size', '300 Sq. Yd.* (2,700 Sq. Ft. Only Size)'],
      ['Launch BSP', '₹58,500 / sq. yd.'],
      ['Club Charges', '₹5,00,000'],
      ['Electricity Infra Charges', '₹1,00,000'],
      ['PLC (15m Road / Park / Corner)', '5%*'],
      ['DP Plan (10% → 90% in 30 Days)', '₹1,800 / sq. yd. Extra Discount'],
      ['Flexi Plan', '10% at Booking → 90% in 90 Days'],
      ['Cheque / Draft in Favour of', 'Paras Jain Productions Private Limited'],
    ],
    features: [
      'Exclusive 300 sq. yd.* (2,700 sq. ft.) residential plot size inside gated campus',
      'DP Plan includes ₹1,800 / sq. yd. additional discount on 30-day balance payment',
      'PLC (5%*) applicable on 15-metre-wide road-facing, park-facing & corner plots',
      'HRDA approved layout with 3 landscaped parks, temple/havan space, STP & water softener infrastructure',
      'Full Clubhouse, Swimming Pool & Gym privileges + 24×7 CCTV security',
    ],
    nearby: [
      'NH-334 Highway Frontage • COER University (1 min) • Montfort School (2 min)',
      'Patanjali Yogpeeth, Crystal World & IIT Roorkee (5 min) • SIDCUL / Pentagon Mall (7 min)',
      'Har Ki Pauri (15 – 20 min) • Corporate Office: A20 Global Business Park, Sec-63 Noida',
    ],
    loanNote:
      'Cheque / Draft to be drawn in favour of Paras Jain Productions Private Limited; DP / Flexi plans subject to developer terms.',
  },
  {
    id: 'riverside-villas',
    slug: 'riverside-villas',
    url: '/projects/riverside-villas',
    title: 'Riverside City — 3 & 5 BHK Gated Villas',
    badge: 'Township Villas',
    approvalTag: 'HRDA Approved • Project RERA: UKREP06260000743 • Golden Avenue Developers',
    type: '3 BHK & 5 BHK G+1 Villas (Haridwar)',
    location: 'Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar',
    corridor: 'haridwar',
    address: 'Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar, Uttarakhand 247665',
    bhk: '3 & 5 BHK Villas',
    area: "32'-8\" Frontage • Plunge Pool & Porch",
    price: 'Price on Enquiry',
    downPayment: 'Schedule Advisory Call',
    furnishing: 'Gated G+1 Architectural Plan',
    pdfUrl: '/assets/aistudio/Broucher__1__1b245292.pdf',
    pdfLabel: 'Download Riverside City Brochure (PDF)',
    categories: ['all', 'residential', 'premium', 'investment'],
    cardImage: '/assets/extracted/rc_family.jpg',
    gallery: [
      { src: '/assets/extracted/rc_family.jpg', alt: 'Riverside City Family Lawns & Villa Avenues' },
      { src: '/assets/extracted/rc_security.jpg', alt: '24x7 Gated & Secure Residential Streets' },
      { src: '/assets/extracted/rc_plan_3bhk_villa.jpg', alt: '3 BHK Villa Ground & First Floor Plan' },
      { src: '/assets/extracted/rc_plan_5bhk_villa.jpg', alt: '5 BHK Villa Ground & First Floor Plan' },
      { src: '/assets/extracted/rc_clubhouse.jpg', alt: 'Clubhouse, Swimming Pool & Gymnasium' },
      { src: '/assets/extracted/rc_brochure_p02.jpg', alt: 'Trusted Brand Partners — Somany, Jaquar, CenturyPly, Legrand' },
    ],
    videos: [
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.23_PM_ca8554d9.mp4',
        poster: '/assets/extracted/rc_vid_clubhouse.jpg',
        label: 'Riverside City — Villas, Clubhouse & Fountain Gardens',
      },
      {
        src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.24_PM_c5462f16.mp4',
        poster: '/assets/extracted/rc_vid_walkthrough.jpg',
        label: 'Riverside City Haridwar — Township Walkthrough',
      },
    ],
    shortDesc:
      'Two-level 3 BHK & 5 BHK independent villas with front plunge pool, 2-car porch, open terrace, and clubhouse privileges.',
    description:
      "Crafted within the HRDA & Project RERA approved Riverside City township in Haridwar (UKREP06260000743), the 3 BHK and 5 BHK Ground + First Floor villas combine privacy with full township resort amenities. Plans feature a 32'-8\" frontage, 2-car porch, front open garden with an 8'-0\" × 10'-0\" pool, expansive 28'-0\" × 15'-0\" dining lobby, rear open courtyard, and upper terrace.",
    pricingRows: [
      ['Villa Configurations', '3 BHK & 5 BHK (G + 1 Floor)'],
      ['Plot Frontage (per Plan)', "32'-8\" with 2-Car Porch"],
      ['Private Pool Space', "8'-0\" × 10'-0\" Front Court Pool"],
      ['Approvals', 'HRDA Approved • RERA UKREP06260000743'],
      ['Pricing & Availability', 'Available on Enquiry'],
    ],
    features: [
      'Available in both 3 BHK and 5 BHK Ground + 1st Floor layouts',
      "Private 2-car porch, front green with 8'×10' plunge pool & rear open courtyard",
      "Expansive 28'-0\" × 15'-0\" dining lobby, dress rooms & open upper terraces",
      'Full access to Clubhouse, Pool, Gym, Parks, Play Lawns & Temple / Havan Space',
      'Trusted quality partner specifications & 24×7 CCTV gated entrance along NH-334',
    ],
    nearby: [
      'Near Patanjali, Delhi–Haridwar Highway (NH-334) • COER (1 min) • Patanjali & IIT Roorkee (5 min)',
      'Montfort School (2 min) • Hyatt Place (3 min) • Pentagon Mall & SIDCUL (7 min)',
      'Har Ki Pauri Ganga Ghats (~15 – 20 min)',
    ],
    loanNote:
      'Pricing sheet for villa inventory is shared directly on request — call +91 83840 17569 for current villa quotes and bank loan guidance.',
  },
];

export const SHOWCASE_VIDEOS: ShowcaseVideo[] = [
  {
    id: 'vid-rc-walkthrough',
    propId: 'riverside-4bhk',
    projectLoc: 'Haridwar • NH-334',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.24_PM_c5462f16.mp4',
    poster: '/assets/extracted/rc_vid_walkthrough.jpg',
    thumbTitle: 'Riverside City Haridwar',
    thumbSub: 'Plots • 3 & 5 BHK Villas • 4 BHK',
    tag: 'Haridwar • Riverside City',
    title: 'Riverside City Haridwar — Township & Residence Tour',
    desc: 'Experience Haridwar’s NH-334 residential address by Golden Avenue Developers—showcasing the twin-arch entrance gateway, 2,700 sq. ft. (300 sq. yd.*) plots, 3 & 5 BHK gated villas, and 2,700 sq. ft. 4 BHK luxury apartments.',
    bullets: [
      'HRDA Approved • RERA: UKREP06260000743',
      '4 BHK + S Flats: 2,700 Sq. Ft. Only Size',
      'Residential Plots: 300 Sq. Yd.* (2,700 Sq. Ft.)',
      'Near Patanjali, Delhi–Haridwar Highway (NH-334), Haridwar',
    ],
  },
  {
    id: 'vid-rc-clubhouse',
    propId: 'riverside-villas',
    projectLoc: 'Haridwar • NH-334',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.23_PM_ca8554d9.mp4',
    poster: '/assets/extracted/rc_vid_clubhouse.jpg',
    thumbTitle: 'Clubhouse & Gardens',
    thumbSub: 'Haridwar Township Amenities',
    tag: 'Haridwar • Clubhouse & Parks',
    title: 'Riverside City — Glass Clubhouse & Fountain Lawns',
    desc: 'Preview the multi-level glass-fronted Clubhouse, illuminated fountain parklands, palm-lined avenues, and signature Riverside City gateway designed for peaceful family living in Haridwar.',
    bullets: [
      'Glass-Fronted Clubhouse with Pool & Gym',
      '3 Landscaped Parks & Fountain Gardens',
      'Twin-Arch Gated Security & Palm Avenues',
      '15 Mins to Har Ki Pauri • 5 Mins to Patanjali',
    ],
  },
  {
    id: 'vid-rc-masterplan',
    propId: 'riverside-plots',
    projectLoc: 'Haridwar • Golden Avenue',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-10_at_10.04.22_PM_911b6c1a.mp4',
    poster: '/assets/extracted/rc_vid_masterplan.jpg',
    thumbTitle: 'Golden Avenue Master Plan',
    thumbSub: 'Plots 300 Sq.Yd. (2,700 Sq.Ft.)',
    tag: 'Golden Avenue • Master Vision',
    title: 'Golden Avenue Developers — Master Plan & Township Vision',
    desc: 'Explore the master-planned avenues, gated villa clusters, residential plots, and clubhouse courts built under Golden Avenue Developers’ ethos: Building Today, Enriching Tomorrow.',
    bullets: [
      'Plot BSP ₹58,500/sq.yd. • DP & Flexi Plans',
      '15m / 12m / 9m Wide Internal Roads',
      '24×7 CCTV, STP & Rainwater Harvesting',
      'Download Official Brochure PDF in Details',
    ],
  },
  {
    id: 'vid-sky2bhk',
    propId: 'sky-homes-2bhk',
    projectLoc: 'Noida Sec 110 • 2 BHK',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.53.34_PM_710684c7.mp4',
    poster: '/assets/extracted/sky2bhk_tv_unit.jpg',
    thumbTitle: 'Sky Homes 2 BHK',
    thumbSub: '₹46L • 1,010 Sq. Ft.',
    tag: 'Noida Sec 110 • 2 BHK • ₹46 Lakh',
    title: 'Sky Homes — 2 BHK Ready Apartment Walkthrough',
    desc: "Complete tour of the 1,010 sq. ft. 2 BHK apartment in Noida Sector 110 (30' × 45' floor plan) showing the living room TV console, L-shaped modular kitchen, geometric false ceilings, and sliding bedroom wardrobe.",
    bullets: [
      'Asking Price: ₹46 Lakh (₹6L Down Payment)',
      "30' × 45' Typical Plan • 1,010 Sq. Ft.",
      'LED False Ceiling in Bedrooms & Drawing',
      '24-Hour CCTV & Near Schools/Park (~500m)',
    ],
  },
  {
    id: 'vid-shoolin', propId: 'shoolin-home-3bhk', projectLoc: 'Noida Sector 73',
    src: '/assets/shoolin/tour.mp4', poster: '/assets/shoolin/living.jpg',
    thumbTitle: 'Shoolin Home • 3 BHK', thumbSub: '₹50–51 lakh • Sector 73',
    tag: 'Noida Sector 73', title: 'Shoolin Home — 3 BHK walkthrough',
    desc: 'See the living area, modular kitchen and bedrooms at Shoolin Home.',
    bullets: ['1,300 sq. ft. • ₹50 lakh', '1,350 sq. ft. • ₹51 lakh', '24/7 security and CCTV', 'Metro station • 2 km'],
  },
  {
    id: 'vid-grah-pravesh', propId: 'grah-pravesh', projectLoc: 'Noida Sector 73',
    src: '/assets/grah-pravesh/tour.mp4', poster: '/assets/grah-pravesh/living.jpg',
    thumbTitle: 'Grah Pravesh • 3 & 4 BHK', thumbSub: '₹64–75 lakh • Sector 73',
    tag: 'Noida Sector 73', title: 'Grah Pravesh — Apartment walkthrough',
    desc: 'Explore the living area, modular kitchen and rooms at Grah Pravesh near Sector 51 and 52 Metro.',
    bullets: ['3 BHK • 1,400 sq. ft. • ₹64 lakh', '3 BHK • 1,500 sq. ft. • ₹65 lakh', '4 BHK • 1,700 sq. ft. • ₹75 lakh'],
  },
  {
    id: 'vid-sidh73', propId: 'sidh-apartment-4bhk',
    projectLoc: 'Noida Sector 73', src: '/assets/sidh73/tour.mp4',
    poster: '/assets/sidh73/3.jpg', thumbTitle: 'Sidh Apartment • 4 BHK',
    thumbSub: '1,600 / 1,700 sq. ft.', tag: 'Noida Sector 73',
    title: 'Sidh Apartment — 4 BHK walkthrough',
    desc: 'Explore the living area, bedrooms and modular kitchen near Sector 51 and Sector 52 metro stations.',
    bullets: ['1,600 sq. ft. • ₹72 lakh', '1,700 sq. ft. • ₹75 lakh', 'Lift, parking and security guard', 'Metro • 2.5 km'],
  },
  {
    id: 'vid-noida3bhk',
    propId: 'noida-3bhk-110',
    projectLoc: 'Noida Sec 110 • 3 BHK',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.39.21_PM__2__354316a8.mp4',
    poster: '/assets/extracted/noida3bhk_wardrobe.jpg',
    thumbTitle: 'Noida Sec-110 3 BHK',
    thumbSub: '₹62L • 1,400 Sq. Ft.',
    tag: 'Noida Sec 110 • 3 BHK • ₹62 Lakh',
    title: '3 BHK Apartment Walkthrough — Near Yatharth Hospital',
    desc: "Spoken walkthrough inside the front/road-facing 1,400 sq. ft. 3 BHK residence in Noida Sector 110 (40' × 45' floor plan) showcasing wood trim rooms, kitchen setup, wardrobes, balcony, and nearby NSEZ/Sector 101 metro.",
    bullets: [
      'Asking Price: ₹62 Lakh (₹10L Down Payment)',
      "40' × 45' Typical Plan with Lift • Registry Open",
      'Near Yatharth Hospital & NSEZ/Sec-101 Metro',
      'Front / Road-Side Facing Balcony',
    ],
  },
  {
    id: 'vid-tour110',
    propId: 'noida-3bhk-110',
    projectLoc: 'Noida Sec 110 • Ready Tour',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.39.21_PM__1__68fe66d2.mp4',
    poster: '/assets/extracted/noida_living.jpg',
    thumbTitle: 'Ready Units Tour',
    thumbSub: 'Noida Sec 110 Finished Tour',
    tag: 'Noida Sector 110 • Ready to Move',
    title: 'Finished Sample Apartment & Noida Sec-110 Overview',
    desc: 'Walk through the completed sample flat highlighting chandelier lighting, teal/white modular kitchen drawers, backlit TV panel, bedrooms, washroom, and proximity to NSEZ Metro.',
    bullets: [
      'Covers 2 BHK (₹46L) & 3 BHK (₹62L) Options',
      'NSEZ & Sec-101 Metro within 2–3 km',
      'Yatharth Hospital (~2 km) & Malls within 3 km',
      'Registry Open • 80%–90% Loan Approved*',
    ],
  },
  {
    id: 'vid-edit110',
    propId: 'noida-3bhk-110',
    projectLoc: 'Noida Sec 110 • Interiors',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-03_at_4.39.21_PM_f98a8c06.mp4',
    poster: '/assets/extracted/noida_kitchen.jpg',
    thumbTitle: 'Interior Finishes Showcase',
    thumbSub: 'Modular Kitchen & Smart Lock',
    tag: 'Noida Sec 110 • Sample Finishes',
    title: 'Detailed Interior Finishes & Kitchen Craftsmanship',
    desc: 'Close-up walkthrough showcasing soft-close modular kitchen drawers, glass showcase cabinets, smart main door lock, bedroom wardrobe, and marble-look drawing room flooring.',
    bullets: [
      'Soft-Close Teal & White Modular Kitchen',
      'Smart Digital Main Door Lock Feature',
      'Dual Fans, Chandelier & False Ceiling Cove',
      'Ready for Family Visits: +91 83840 17569',
    ],
  },
];

export const LOCATION_GROUPS: LocationOption[] = [
  {
    id: 'all',
    label: 'All Locations',
    subtitle: 'Noida Sectors 73 and 110 & Haridwar',
  },
  {
    id: 'noida',
    label: 'Noida Sector 110',
    subtitle: 'Ready-to-Move 2 BHK & 3 BHK Apartments (Open Registry)',
  },
  { id: 'noida73', label: 'Noida Sector 73', subtitle: 'Ambika Apartment, Ashirwad Apartment, Grah Pravesh, Shoolin Home & Sidh Apartment' },
  {
    id: 'haridwar',
    label: 'Haridwar — NH-334 Riverside City',
    subtitle: 'HRDA & RERA Approved Township (4 BHK + S, Plots & Gated Villas)',
  },
];

export const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: 'All Properties' },
  { id: '1-bhk', label: '1 BHK Apartments' },
  { id: '2-bhk', label: '2 BHK Apartments' },
  { id: '4-bhk', label: '4 BHK Apartments' },
  { id: '3-bhk', label: '3 BHK Apartments' },
  { id: 'ready-to-move', label: 'Ready-to-Move Properties' },
  { id: 'premium', label: 'Premium Homes & Villas' },
  { id: 'investment', label: 'Township & Plots' },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-rajesh-noida3',
    name: 'Rajesh Sharma',
    city: 'Noida Sector 110',
    project: '3 BHK Ready Apartment (1,400 Sq. Ft.)',
    rating: 5,
    dateLabel: 'Verified Homebuyer',
    quote:
      'We booked our 3 BHK unit in Noida Sector 110 after checking the 40×45 floor plan and actual site finish. Having registry open, lift access, and clear ₹10 Lakh down-payment terms gave our family complete peace of mind.',
  },
  {
    id: 't-pooja-sky2',
    name: 'Pooja & Ankit Verma',
    city: 'Noida Sector 110',
    project: 'Sky Homes — 2 BHK (1,010 Sq. Ft.)',
    rating: 5,
    dateLabel: 'Verified Homebuyer',
    quote:
      'Every room in Sky Homes matched what was shown during our walkthrough—LED false ceiling, modular kitchen, and sliding wardrobe. Proximity to schools and NSEZ metro made our daily commute effortless.',
  },
  {
    id: 't-sanjay-rc4bhk',
    name: 'Sanjay Joshi',
    city: 'Haridwar • NH-334',
    project: 'Riverside City — 4 BHK + S Apartment',
    rating: 5,
    dateLabel: 'Verified Investor & Resident',
    quote:
      'Transparency with HRDA and RERA documentation (UKREP06260000743) sets Chaudhary Developers apart. The 2,700 sq. ft. 4 BHK layout at Riverside City offers genuine space right on the Patanjali Yogpeeth corridor.',
  },
  {
    id: 't-meena-plots',
    name: 'Meenakshi Rawat',
    city: 'Roorkee / Haridwar',
    project: 'Riverside City — 300 Sq. Yd. Plot',
    rating: 5,
    dateLabel: 'Verified Plot Owner',
    quote:
      'Choosing a 2,700 sq. ft. plot inside a gated campus with wide internal roads and DP payment benefit was smooth from site visit to paperwork. Vipin Singh ji personally explained every step.',
  },
  {
    id: 't-harish-villas',
    name: 'Harish Chauhan',
    city: 'Delhi NCR / Haridwar',
    project: 'Riverside City — Gated Villa',
    rating: 5,
    dateLabel: 'Verified Family Buyer',
    quote:
      'We were looking for a serene weekend and retirement residence near Haridwar. The clubhouse gardens, 24×7 CCTV entrance, and thoughtful villa floor plans stood out immediately.',
  },
  {
    id: 't-vivek-loan',
    name: 'Vivek Kumar',
    city: 'Greater Noida / Noida',
    project: 'Noida Sector 110 Registry & Loan',
    rating: 5,
    dateLabel: 'Verified Client',
    quote:
      'Home-loan coordination and document verification were handled cleanly without any hidden surprises. Their advisory desk stayed responsive from our first enquiry through possession.',
  },
];

export const BLOG_POSTS: BlogArticle[] = [
  {
    id: 'blog-noida-110-guide',
    category: 'Buyer Guide • Noida NCR',
    readTime: '4 Min Read',
    date: 'December 2026',
    title: 'Noida Sector 110 Ready Flats: Comparing 2 BHK (1,010 Sq. Ft.) vs 3 BHK (1,400 Sq. Ft.)',
    excerpt:
      'A practical breakdown of floor plans (30×45 vs 40×45), down-payment budgets, open registry benefits, and hospital/metro connectivity in Noida Sector 110.',
    image: '/assets/extracted/noida_living.jpg',
    imageAlt: 'Finished living room inside Chaudhary Developers Noida Sector 110 flat',
    body: [
      'Homebuyers comparing ready-to-move apartments in Noida Sector 110 often prioritize two things: usable carpet layout and clean paperwork. Both Sky Homes (2 BHK, 1,010 sq. ft. at ₹46 Lakh) and our 3 BHK Sector 110 residence (1,400 sq. ft. at ₹62 Lakh) come with open registry and 80%–90% bank loan eligibility.',
      'For nuclear families or first-time buyers, the 30×45 Typical Floor Plan offers a balanced 2 BHK footprint with modular kitchen, LED false ceilings, and ₹6 Lakh estimated down payment. Growing families needing a separate dining zone, 3 full bedrooms, and front road-facing balcony find the 40×45 layout ideal at ₹10 Lakh down payment.',
      'Located near Yatharth Multi-Speciality Hospital (~1–2 km), established schools (~500–600 m), and NSEZ / Sector 101 Aqua Line metro stations (~2–3 km), Sector 110 remains one of Noida’s most livable mid-segment corridors.',
    ],
    ctaHref: '/projects/noida-3bhk-110',
    ctaLabel: 'Explore Noida Sector 110 Units',
  },
  {
    id: 'blog-haridwar-nh334',
    category: 'Township Insights • Haridwar',
    readTime: '5 Min Read',
    date: 'December 2026',
    title: 'Why Haridwar’s Near Patanjali, Delhi–Haridwar Highway (NH-334) Is Rising for Families & Long-Term Investors',
    excerpt:
      'Discover how HRDA & RERA approvals, university/industrial growth around SIDCUL & IIT Roorkee, and gated living make Riverside City a standout address.',
    image: '/assets/extracted/rc_clubhouse.jpg',
    imageAlt: 'Riverside City Haridwar clubhouse and landscaped gardens',
    body: [
      'Over the past several years, homebuyers from Delhi NCR, Dehradun, and Uttarakhand have looked beyond congested city centres toward well-connected highway townships like NH-334 near Patanjali Yogpeeth.',
      'Riverside City (HRDA Approved • Project RERA Reg. No. UKREP06260000743) combines three clear residential formats in one campus: single-size 2,700 sq. ft. 4 BHK + Servant apartments, 300 sq. yd.* (2,700 sq. ft.) residential plots, and 3 & 5 BHK G+1 gated villas.',
      'With COER University (1 min), Montfort School (2 min), Patanjali Yogpeeth & IIT Roorkee (~5 min), SIDCUL / Pentagon Mall (~7 min), and Har Ki Pauri (~15–20 min), residents enjoy daily convenience alongside tranquil green avenues.',
    ],
    ctaHref: '/projects/riverside-4bhk',
    ctaLabel: 'View Riverside City Haridwar',
  },
  {
    id: 'blog-registry-loan-checklist',
    category: 'Home Finance & Legal',
    readTime: '3 Min Read',
    date: 'December 2026',
    title: 'Home Loan & Registry Checklist Before Booking a Ready-to-Move Apartment',
    excerpt:
      'Essential legal, RERA/registry verification, and payment plan checks every family should review before paying a booking token.',
    image: '/assets/extracted/sky2bhk_kitchen.jpg',
    imageAlt: 'Semi-furnished modular kitchen interior finish',
    body: [
      'Always verify whether the property offers open registry and review the exact Typical Floor Plan dimensions before finalizing your home.',
      'Match furnishing inclusions line by line—such as modular kitchen cabinets, wardrobes, false ceiling lights, lift provision, and balcony orientation—against what is physically installed on site.',
      'Compare payment options carefully: ready units support 80%–90% bank home loans with ₹6L–₹10L down payments, while township units and plots offer structured 30:70, 50:50, or DP (with ₹1,800/sq.yd. discount) & Flexi 90-day schedules.',
    ],
    ctaHref: '/contact',
    ctaLabel: 'Speak With Our Advisory Desk',
  },
  {
    id: 'blog-vipin-singh-track-record',
    category: 'Developer Milestone • 7+ Years',
    readTime: '3 Min Read',
    date: 'December 2026',
    title: '7+ Years of Delivering Homes: 250+ Flats, 100+ Independent Houses & 1,000 Plots',
    excerpt:
      'How Founder & Director Vipin Singh built Chaudhary Developers on hands-on site execution, timely delivery, and lifelong buyer referrals.',
    image: '/assets/aistudio/image_2ab365b8.png',
    imageAlt: 'Vipin Singh — Founder & Director of Chaudhary Developers',
    body: [
      'Real estate trust is earned project by project. Over 7+ years of active development, Chaudhary Developers under Director Vipin Singh has delivered more than 250 residential flats, over 100 independent houses, and 1,000 residential plots.',
      'By keeping floor plans practical, avoiding inflated promises, and encouraging buyers to inspect real sample flats and walkthrough videos prior to booking, families feel confident recommending our homes to relatives and colleagues.',
      'Have a question directly for our leadership team or planning a family visit? Reach Director Vipin Singh directly on +91 99539 03512 or connect with our advisory desk on +91 83840 17569.',
    ],
    ctaHref: '/referral',
    ctaLabel: 'Join Our Referral Program',
  },
];

export function getPropertyBySlug(slug: string): PropertyItem | undefined {
  return PROPERTIES.find((p) => p.slug === slug || p.id === slug);
}

export const sectorPrices = [
  { corridor: 'noida73', bhk: 2, price: '₹46 lakh' },
  { corridor: 'noida73', bhk: 3, price: '₹62–72 lakh' },
  { corridor: 'noida', bhk: 1, price: '₹30 lakh' },
].map(item => ({
  ...item,
  label: `${item.corridor === 'noida73' && item.bhk === 3 ? 'Other ' : ''}${item.bhk} BHK — Noida Sector ${item.corridor === 'noida73' ? '73' : '110'} (${item.price})`,
}));

export function priceOptions(corridor: string, category = 'all') {
  const options = sectorPrices.filter(o => o.corridor === corridor &&
    (category === 'all' || category === o.bhk + '-bhk'));
  if (!options.length) return '';
  return `<div style="display:flex;flex-wrap:wrap;gap:10px;margin:16px 0">
    ${options.map(o => `<button type="button" class="cd-btn-outline" data-open-lead="${o.label}" aria-label="Enquire about ${o.label}">${o.label.startsWith('Other ') ? 'Other ' : ''}${o.bhk} BHK · ${o.price} ↗</button>`).join('')}
  </div>`;
}
