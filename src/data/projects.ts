import type { ImageMetadata } from 'astro';

import villaHero from '../assets/images/villa-hero.jpg';
import villaElev from '../assets/images/villa-3bhk-elevation.jpg';
import villa3Plan from '../assets/images/villa-3bhk-plan.jpg';
import villa4Plan from '../assets/images/villa-4bhk-plan.jpg';
import villaLayout from '../assets/images/villa-site-layout.jpg';
import villaEntrance from '../assets/images/villa-entrance.jpg';
import arcadeElev from '../assets/images/arcade-elevation.jpg';
import arcadePlans from '../assets/images/arcade-floor-plans.jpg';
import upvanNight from '../assets/images/upvan-duplex-night.jpg';
import upvanElev from '../assets/images/upvan-elevation.jpg';
import upvanGarden from '../assets/images/upvan-garden.jpg';
import upvanLayout from '../assets/images/upvan-site-layout.jpg';
import upvanPlans from '../assets/images/upvan-floor-plans.jpg';
import upvanGate from '../assets/images/upvan-entry-gate.jpg';
import upvanAmen from '../assets/images/upvan-amenities.jpg';
import muktiTower from '../assets/images/muktidham-tower.jpg';
import muktiElev from '../assets/images/muktidham-elevation.jpg';
import muktiGround from '../assets/images/muktidham-ground-floor.jpg';
import muktiTypical from '../assets/images/muktidham-typical-floor.jpg';
import muktiSketch from '../assets/images/muktidham-sketch.jpg';
import upvanLogo from '../assets/brand/madhav-upvan-logo.png';

export type Pic = { src: ImageMetadata; alt: string; caption?: string };
export type Status = 'Booking Open' | 'Under Construction' | 'Completed' | 'Shops Available';

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  category: 'Residential Villas' | 'Commercial' | 'Duplex & Open Plots' | 'Apartments & Shops';
  /** schema.org type used in JSON-LD */
  schemaType: string;
  status: Status;
  city: 'Anand' | 'Vadodara';
  locality: string;
  address: string;
  postalCode: string;
  config: string;
  priceNote: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  summary: string;
  description: string[];
  stats: { value: string; label: string }[];
  hero: Pic;
  gallery: Pic[];
  plans: (Pic & { title: string; details?: string[] })[];
  amenities: { icon: string; label: string }[];
  specifications: { icon: string; title: string; items: string[] }[];
  payment?: { title: string; stages: { stage: string; pct: string }[] }[];
  landmarks: { icon: string; name: string }[];
  faqs: { q: string; a: string }[];
  rera?: string;
  team?: { role: string; name: string }[];
  contact?: { label: string; phone: string; display: string }[];
  links?: { label: string; href: string; icon: string }[];
  logo?: ImageMetadata;
  mapQuery: string;
  /** Exact pin [lat, lng] — when set, the embedded map uses it instead of mapQuery */
  mapCoords?: [number, number];
  /** Google Maps share link for directions */
  mapUrl: string;
  /** Downloadable PDF brochure in /public/brochures */
  brochure: { href: string; size: string; label: string };
  disclaimer: string;
}

const STANDARD_DISCLAIMER =
  'Premium quality materials or equivalent branded products shall be used for all construction work. The developer reserves the right to change dimensions, design and specifications, which shall be binding on all members. External changes are strictly not allowed. Development charges, documentation charges, stamp duty, all municipal taxes, GST and GEB meter deposit will be levied separately. Each member needs to pay maintenance deposits separately. In case of booking cancellation, the amount will be refunded from the booking of the same premises after deducting 10% of the booking amount. Possession will be given one month after settlement of all accounts. Any extra work will be at the cost of the client with a prior estimate. Images, plans and details shown are indicative only and do not form part of any agreement or legal document.';

const ANAND_SPECS = [
  { icon: 'lucide:grid-3x3', title: 'Flooring', items: ['Superior quality vitrified flooring', 'Paver blocks in parking area'] },
  { icon: 'lucide:chef-hat', title: 'Kitchen', items: ['Granite top platform with S.S. sink', 'Decorative glazed tiles dado'] },
  {
    icon: 'lucide:zap',
    title: 'Electrification',
    items: [
      'Concealed wiring of standard quality with modular switches',
      'T.V. point in living room & master bedroom',
      'A.C. point in master bedroom',
      'General lighting in common areas',
      'Well-designed light poles in common area',
    ],
  },
  {
    icon: 'lucide:door-open',
    title: 'Doors & Windows',
    items: [
      'Attractive main door in teak wood frame or equivalent',
      'Good quality flush doors in all bedrooms with laminate on both sides',
      'Aluminium powder-coated windows',
      'Safety grill in windows',
    ],
  },
  { icon: 'lucide:paint-roller', title: 'Colour', items: ['Weather-proof paint on exterior walls', 'Putty finish with paint on internal walls'] },
  {
    icon: 'lucide:bath',
    title: 'Toilet & Plumbing',
    items: [
      'Standard quality sanitary ware & branded plumbing fittings',
      'Decorative glazed tiles dado with modern concept',
      'Ceramic tiles in flooring',
    ],
  },
];

const ANAND_PAYMENT = [
  { stage: 'At the time of booking', pct: '30%' },
  { stage: 'At ground floor slab', pct: '20%' },
  { stage: 'At first floor slab', pct: '20%' },
  { stage: 'At flooring & plaster', pct: '25%' },
  { stage: 'At the time of possession', pct: '5%' },
];

const JOL_LANDMARKS = [
  { icon: 'lucide:bus', name: 'Jol Bus Stand — walking distance' },
  { icon: 'lucide:route', name: 'Direct on Vidyanagar–Vadtal Road' },
  { icon: 'lucide:landmark', name: 'Vadtal Swaminarayan Temple' },
  { icon: 'lucide:school', name: 'Delhi Public School' },
  { icon: 'lucide:graduation-cap', name: 'SPEC College & Zen School' },
  { icon: 'lucide:university', name: 'Vallabh Vidyanagar education hub' },
  { icon: 'lucide:fuel', name: 'CNG Gas Station' },
  { icon: 'lucide:train-front', name: 'Anand city & railway station' },
];

export const PROJECTS: Project[] = [
  {
    slug: 'madhav-villa',
    name: 'Madhav Villa',
    tagline: '3 & 4 BHK Luxurious Villas in Anand',
    category: 'Residential Villas',
    schemaType: 'GatedResidenceCommunity',
    status: 'Completed',
    city: 'Anand',
    locality: 'Jol, Vidyanagar–Vadtal Road',
    address: 'Near Jol Bus Stand, Vidyanagar–Vadtal Road, Jol, Anand, Gujarat 388315',
    postalCode: '388315',
    config: '3 & 4 BHK Villas',
    priceNote: 'Price on request',
    seoTitle: '3 & 4 BHK Luxury Villas in Anand | Madhav Villa, Vidyanagar–Vadtal Road',
    seoDescription:
      'Madhav Villa — 38 luxurious 3 BHK (1250 sq.ft.) & 4 BHK (1800 sq.ft.) villas near Jol Bus Stand on Vidyanagar–Vadtal Road, Anand. Gated campus, garden, CCTV, PNG gas. Completed project with happy families.',
    keywords: ['3 BHK villa in Anand', '4 BHK villa in Anand', 'villas on Vidyanagar Vadtal Road', 'bungalow in Jol Anand', 'row house Anand', 'gated community Anand'],
    summary:
      'Successfully completed — 38 elegantly designed 3 & 4 BHK villas in a secure, landscaped gated community on the outskirts of Anand, now home to happy families.',
    description: [
      'Welcome to Madhav Villa, a haven of refined living nestled on Vidyanagar–Vadtal Road, near Jol Bus Stand in Anand. The community brings together 29 exquisite 3 BHK and 9 spacious 4 BHK villas, each with its own parking, private garden space and a timeless classical elevation with arched windows and brick-finish facades.',
      'Every home is built with premium materials — vitrified flooring, granite kitchen platforms, concealed wiring with modular switches and teak-frame main doors — and sits within a gated campus with an elegant entrance, landscaped garden, children’s play area, senior citizens’ sitting zone, 24×7 security and CCTV surveillance.',
      'Madhav Villa is a completed project and a proud reflection of the Madhav promise — delivered as planned and now a thriving community of resident families. Set in the fast-growing suburban belt between Vallabh Vidyanagar and Vadtal, it offers the calm of open surroundings with quick access to schools, colleges, temples and Anand city.',
    ],
    stats: [
      { value: '38', label: 'Luxury Villas' },
      { value: '29', label: '3 BHK Villas' },
      { value: '9', label: '4 BHK Villas' },
      { value: '1250–1800', label: 'sq.ft. Built-up' },
    ],
    hero: { src: villaHero, alt: 'Madhav Villa — 3 & 4 BHK luxurious villas with classical elevation in Anand at dusk' },
    gallery: [
      { src: villaHero, alt: 'Row of Madhav Villa luxury bungalows at night, Anand', caption: 'Villa streetscape' },
      { src: villaElev, alt: 'Madhav Villa 3 BHK villa front elevation with arched windows', caption: '3 BHK villa elevation' },
      { src: villaEntrance, alt: 'Grand entrance gate of Madhav Villa with security cabin and landscaping', caption: 'Grand entrance' },
      { src: villaLayout, alt: 'Madhav Villa site layout showing 38 villa plots, common plot and kids play area', caption: 'Site layout' },
    ],
    plans: [
      {
        src: villa3Plan,
        alt: 'Madhav Villa 3 BHK villa ground and first floor plan, 1250 sq.ft. built-up',
        title: '3 BHK Luxurious Villa',
        details: ['Built-up area: 1250 sq.ft.', 'Living/Dining 15′0″ × 19′0″', 'Kitchen 7′9″ × 11′0″ with wash area', '3 bedrooms, 3 toilets, store & balcony', 'Private parking & garden strip'],
      },
      {
        src: villa4Plan,
        alt: 'Madhav Villa 4 BHK villa ground, first and second floor plan, 1800 sq.ft. built-up',
        title: '4 BHK Luxurious Villa',
        details: ['Built-up area: 1800 sq.ft.', 'Living/Dining 18′0″ × 19′0″', 'Kitchen 9′0″ × 11′6″', '4 bedrooms incl. 15′ × 15′ top-floor suite', 'Private terrace 19′6″ × 19′0″'],
      },
    ],
    amenities: [
      { icon: 'lucide:door-closed', label: 'Elegant entrance gate with security cabin' },
      { icon: 'lucide:shield', label: '24 hours security' },
      { icon: 'lucide:trees', label: 'Landscape garden with children play equipment' },
      { icon: 'lucide:armchair', label: 'Senior citizen sitting area' },
      { icon: 'lucide:cctv', label: 'Entire campus under CCTV surveillance' },
      { icon: 'lucide:route', label: '35 ft wide campus road & 25 ft internal roads' },
      { icon: 'lucide:lamp', label: 'RCC trimix roads with designer street lights' },
      { icon: 'lucide:droplets', label: 'Borewell + Panchayat waterline, 24 hr water' },
      { icon: 'lucide:flame', label: 'PNG gas line' },
      { icon: 'lucide:brick-wall', label: 'Compound wall surrounding campus' },
      { icon: 'lucide:umbrella', label: 'Brickbat waterproofing & china mosaic terrace' },
      { icon: 'lucide:car', label: 'Dedicated parking for every villa' },
    ],
    specifications: ANAND_SPECS,
    payment: [{ title: 'Villa', stages: ANAND_PAYMENT }],
    landmarks: JOL_LANDMARKS,
    faqs: [
      { q: 'Is Madhav Villa completed?', a: 'Yes. Madhav Villa is a completed project and families are already living there. For any resale or remaining availability, call +91 99255 91818 or +91 97255 59849.' },
      { q: 'What sizes are available at Madhav Villa?', a: 'The 3 BHK villa has a built-up area of 1250 sq.ft. and the 4 BHK villa has a built-up area of 1800 sq.ft. with a private top-floor terrace.' },
      { q: 'Where exactly is Madhav Villa located?', a: 'Madhav Villa is near Jol Bus Stand on Vidyanagar–Vadtal Road, Jol, Anand, Gujarat 388315 — between Vallabh Vidyanagar and Vadtal.' },
      { q: 'What is the price of a villa at Madhav Villa?', a: 'Prices depend on villa type and plot. Please call +91 99255 91818 / +91 97255 59849 or send an enquiry for the latest price list and availability.' },
      { q: 'Is home loan available?', a: 'Yes, we partner with several leading banks and financial institutions to make home-loan processing simple.' },
      { q: 'Is there a 360° virtual tour?', a: 'Yes — you can explore Madhav Villa in a 360° view online, or visit our site office for a guided tour.' },
    ],
    team: [
      { role: 'Architect', name: 'Rachana Associate, Nirav Parekh — Vadodara' },
      { role: 'Structure Consultant', name: 'Nitin Sidhpura — Vadodara' },
    ],
    links: [{ label: 'Explore in 360° view', href: 'http://360.madhavbuilders.com', icon: 'lucide:rotate-3d' }],
    mapQuery: 'Madhav Villa, Jol, Vidyanagar Vadtal Road, Anand, Gujarat 388315',
    mapUrl: 'https://maps.app.goo.gl/vdAPnv1MXjmkVuC3A',
    brochure: { href: '/brochures/madhav-villa-arcade-brochure.pdf', size: '2.0 MB', label: 'Madhav Villa & Arcade brochure' },
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    slug: 'madhav-upvan',
    name: 'Madhav Upvan',
    tagline: '3 & 4 BHK Luxurious Duplexes & Open Plots in Anand',
    category: 'Duplex & Open Plots',
    schemaType: 'GatedResidenceCommunity',
    status: 'Booking Open',
    city: 'Anand',
    locality: 'Jol, Bakrol–Vadtal Road',
    address: 'Bakrol–Vadtal Road, Nr. Madhav Villa, Nr. Jol Bus Stand, At & Post Jol, Anand, Gujarat 388315',
    postalCode: '388315',
    config: '3 & 4 BHK Duplex + Open Plots',
    priceNote: 'Value-for-money open plots',
    seoTitle: 'Open Plots & 3/4 BHK Duplex in Anand | Madhav Upvan, Jol – Vadtal Road',
    seoDescription:
      'Madhav Upvan — 18 luxurious 3 & 4 BHK duplexes and 63 value-for-money open plots on Bakrol–Vadtal Road, Jol, Anand. Club house, gym, swimming pool, garden & 24×7 security. Booking open.',
    keywords: ['open plots in Anand', 'plots near Vallabh Vidyanagar', 'duplex in Anand', '3 BHK duplex Anand', 'NA plots Vadtal Road', 'residential plots Jol Anand'],
    summary:
      'A green, gated township next to Madhav Villa — luxurious 3 & 4 BHK duplexes and value-for-money open plots with club house, gym and swimming pool.',
    description: [
      'Madhav Upvan is our newest gated community on Bakrol–Vadtal Road, right next to Madhav Villa near Jol Bus Stand, Anand. Spread around a 10,927 sq.ft. common plot, it offers 18 luxurious 3 & 4 BHK duplexes and 63 open plots — giving you the choice to move into a ready-designed home or build your own dream bungalow.',
      'Life at Upvan revolves around its lifestyle hub: a club house, gym, game zone, gazebo, swimming pool and landscaped garden with children’s play equipment, all inside a compound-walled campus with 40 ft wide main road, 25 ft internal roads, designer street lights and CCTV surveillance.',
      'Each duplex is a G+2 home with private parking, spacious living & dining, puja/store room, balconies on the upper floor and an open terrace — finished with the same premium specifications Madhav Builders is known for.',
    ],
    stats: [
      { value: '81', label: 'Total Units' },
      { value: '18', label: '3 & 4 BHK Duplexes' },
      { value: '63', label: 'Open Plots' },
      { value: '10,927', label: 'sq.ft. Common Plot' },
    ],
    hero: { src: upvanNight, alt: 'Madhav Upvan luxurious 3 & 4 BHK duplex row houses illuminated at night, Anand' },
    gallery: [
      { src: upvanNight, alt: 'Madhav Upvan duplex row houses at dusk', caption: 'Duplex streetscape' },
      { src: upvanGarden, alt: 'Landscape garden with seating in front of Madhav Upvan duplexes', caption: 'Landscape garden' },
      { src: upvanElev, alt: 'Madhav Upvan 3 BHK duplex front elevation', caption: 'Duplex elevation' },
      { src: upvanGate, alt: 'Main entry gate of Madhav Upvan gated community', caption: 'Main entry gate' },
      { src: upvanAmen, alt: 'Madhav Upvan amenities — kids play area, gym, gazebo, swimming pool and garden', caption: 'Lifestyle amenities' },
      { src: upvanLayout, alt: 'Madhav Upvan site layout with 18 duplexes, 63 open plots and common plot', caption: 'Site layout' },
    ],
    plans: [
      {
        src: upvanPlans,
        alt: 'Madhav Upvan duplex ground, first and second floor plans',
        title: '3 & 4 BHK Luxurious Duplex',
        details: ['Ground: living & dining, kitchen with wash area, bedroom, common toilet, otta & parking', 'First: 2 bedrooms with attached toilets, store & puja, 3′ wide balcony', 'Second: bedroom with attached toilet & large open terrace'],
      },
      {
        src: upvanLayout,
        alt: 'Madhav Upvan master site layout',
        title: 'Master Site Layout',
        details: ['18 duplexes (plots 01–08 & 72–81)', '63 open plots (09–71)', 'Common plot of 10,927 sq.ft. with club house, gym, game zone & gazebo', '40 ft wide main road frontage'],
      },
    ],
    amenities: [
      { icon: 'lucide:waves', label: 'Swimming pool' },
      { icon: 'lucide:dumbbell', label: 'Gym' },
      { icon: 'lucide:house-plus', label: 'Club house' },
      { icon: 'lucide:gamepad-2', label: 'Game zone' },
      { icon: 'lucide:tent-tree', label: 'Gazebo' },
      { icon: 'lucide:trees', label: 'Landscape garden with children play equipment' },
      { icon: 'lucide:armchair', label: 'Senior citizen sitting area' },
      { icon: 'lucide:door-closed', label: 'Elegant entrance gate with security cabin' },
      { icon: 'lucide:shield', label: '24 hours security' },
      { icon: 'lucide:cctv', label: 'Entire campus under CCTV surveillance' },
      { icon: 'lucide:route', label: '40 ft campus road & 25 ft internal roads' },
      { icon: 'lucide:lamp', label: 'RCC trimix roads with designer street lights' },
      { icon: 'lucide:droplets', label: 'Borewell + Panchayat waterline, 24 hr water' },
      { icon: 'lucide:brick-wall', label: 'Compound wall surrounding campus' },
      { icon: 'lucide:umbrella', label: 'Brickbat waterproofing & china mosaic terrace' },
    ],
    specifications: ANAND_SPECS,
    payment: [{ title: '3 BHK Duplex', stages: ANAND_PAYMENT }],
    landmarks: [{ icon: 'lucide:home', name: 'Next to Madhav Villa' }, ...JOL_LANDMARKS],
    faqs: [
      { q: 'Are open plots available at Madhav Upvan?', a: 'Yes. Madhav Upvan has 63 value-for-money open plots in a gated campus along with 18 ready-designed 3 & 4 BHK duplexes. Call us for plot sizes and availability.' },
      { q: 'What amenities does Madhav Upvan offer?', a: 'Club house, gym, swimming pool, game zone, gazebo, landscape garden with kids’ play area, senior citizen sitting area, 24×7 security, CCTV, compound wall, 40 ft & 25 ft RCC roads and 24-hour water supply.' },
      { q: 'Where is Madhav Upvan?', a: 'On Bakrol–Vadtal Road, next to Madhav Villa and near Jol Bus Stand, At & Post Jol, Anand, Gujarat 388315.' },
      { q: 'What is the payment plan for a duplex?', a: '30% at booking, 20% at ground floor slab, 20% at first floor slab, 25% at flooring & plaster and 5% at possession.' },
    ],
    contact: [
      { label: 'Deepen Patel', phone: '+919925591818', display: '+91 99255 91818' },
      { label: 'Rohan Patel', phone: '+919725559849', display: '+91 97255 59849' },
    ],
    logo: upvanLogo,
    mapQuery: 'Madhav Upvan, Jol, Anand, Gujarat 388315',
    mapCoords: [22.5803972, 72.8842263],
    mapUrl: 'https://maps.app.goo.gl/3PmXdwtHoJpxTzFR6',
    brochure: { href: '/brochures/madhav-upvan-brochure.pdf', size: '1.9 MB', label: 'Madhav Upvan brochure' },
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    slug: 'madhav-arcade',
    name: 'Madhav Arcade',
    tagline: 'Commercial Shops, Restaurant & Banquet Space in Anand',
    category: 'Commercial',
    schemaType: 'ShoppingCenter',
    status: 'Completed',
    city: 'Anand',
    locality: 'Jol, Vidyanagar–Vadtal Road',
    address: 'Madhav Villa & Arcade, Near Jol Bus Stand, Vidyanagar–Vadtal Road, Jol, Anand, Gujarat 388315',
    postalCode: '388315',
    config: 'Shops · Restaurant · Banquet / Office',
    priceNote: 'Price on request',
    seoTitle: 'Commercial Shops for Sale in Anand | Madhav Arcade, Vidyanagar–Vadtal Road',
    seoDescription:
      'Madhav Arcade — 22 highway-facing commercial shops, a restaurant and large upper-floor halls for banquets or offices on Vidyanagar–Vadtal Road, Jol, Anand. Ample parking. Enquire now.',
    keywords: ['shops for sale in Anand', 'commercial property Anand', 'shop on Vadtal Road', 'office space Anand', 'banquet hall space Anand'],
    summary:
      'A premier commercial address on the highway frontage of Madhav Villa — retail shops, a restaurant and spacious upper-floor halls with dedicated parking.',
    description: [
      'Madhav Arcade is the commercial heart of the Madhav Villa campus, facing the busy Vidyanagar–Vadtal highway near Jol Bus Stand. Its grand classical facade, double-height shopfronts and large paved parking forecourt give every business strong visibility and easy access.',
      'The ground and first floors offer 22 well-proportioned shops along a 7.50 m wide approach, while the second and third floors are planned as large open halls — ideal for a restaurant, banquet hall, showroom, coaching centre or corporate office.',
      'With a captive residential catchment from Madhav Villa and Madhav Upvan and steady highway traffic between Vallabh Vidyanagar and Vadtal, Madhav Arcade is a smart investment for business owners and investors alike.',
    ],
    stats: [
      { value: '22', label: 'Commercial Shops' },
      { value: '1', label: 'Restaurant' },
      { value: 'G+3', label: 'Floors' },
      { value: '7.5 m', label: 'Wide Approach' },
    ],
    hero: { src: arcadeElev, alt: 'Madhav Arcade commercial complex with classical facade and parking on Vidyanagar–Vadtal Road, Anand' },
    gallery: [
      { src: arcadeElev, alt: 'Madhav Arcade front elevation with shops and parking', caption: 'Arcade elevation' },
      { src: villaEntrance, alt: 'Madhav Villa & Arcade entrance with retail frontage', caption: 'Campus entrance' },
      { src: villaLayout, alt: 'Madhav Villa & Arcade site layout showing shops and parking along the highway', caption: 'Site layout' },
    ],
    plans: [
      {
        src: arcadePlans,
        alt: 'Madhav Arcade ground, first, second and third floor plans',
        title: 'Floor Plans',
        details: ['Ground floor: shops along 7.50 m wide approach', 'First floor: shops + large hall', '2nd & 3rd floor: open hall for banquet / restaurant / office', 'Staircase & lift core'],
      },
    ],
    amenities: [
      { icon: 'lucide:square-parking', label: 'Large paved parking forecourt' },
      { icon: 'lucide:signpost', label: 'Highway frontage with high visibility' },
      { icon: 'lucide:store', label: 'Double-height shopfronts' },
      { icon: 'lucide:utensils', label: 'Restaurant & banquet-ready halls' },
      { icon: 'lucide:cctv', label: 'CCTV surveillance' },
      { icon: 'lucide:shield', label: '24 hours security' },
      { icon: 'lucide:users', label: 'Captive residential catchment' },
      { icon: 'lucide:zap', label: 'Concealed wiring & common-area lighting' },
    ],
    specifications: ANAND_SPECS.filter((s) => ['Flooring', 'Electrification', 'Colour', 'Doors & Windows'].includes(s.title)),
    payment: [{ title: 'Commercial Shop', stages: ANAND_PAYMENT }],
    landmarks: JOL_LANDMARKS,
    faqs: [
      { q: 'How many shops are there in Madhav Arcade?', a: 'Madhav Arcade has 22 commercial shops across the ground and first floors, plus a restaurant and large open halls on the upper floors.' },
      { q: 'Is parking available?', a: 'Yes, there is a large paved parking forecourt directly in front of the shops along the highway.' },
      { q: 'Can the upper floors be used for a banquet hall or office?', a: 'Yes. The second and third floors are planned as large open halls suitable for banquets, restaurants, showrooms or offices.' },
    ],
    mapQuery: 'Madhav Villa, Jol, Vidyanagar Vadtal Road, Anand, Gujarat 388315',
    mapUrl: 'https://maps.app.goo.gl/vdAPnv1MXjmkVuC3A',
    brochure: { href: '/brochures/madhav-villa-arcade-brochure.pdf', size: '2.0 MB', label: 'Madhav Villa & Arcade brochure' },
    disclaimer: STANDARD_DISCLAIMER,
  },
  {
    slug: 'muktidham-apartments',
    name: 'Muktidham Apartments',
    tagline: 'Splendid Apartments & Shops in Manjalpur, Vadodara',
    category: 'Apartments & Shops',
    schemaType: 'ApartmentComplex',
    status: 'Booking Open',
    city: 'Vadodara',
    locality: 'Manjalpur',
    address: 'Muktidham Apartment, Tulsidham Char Rasta, Manjalpur, Vadodara, Gujarat 390011',
    postalCode: '390011',
    config: '2 & 3 BHK Apartments + Shops',
    priceNote: 'Price on request',
    seoTitle: '3 BHK Flats in Manjalpur, Vadodara | Muktidham Apartments – RERA Approved',
    seoDescription:
      'Muktidham Apartments — a single-tower, RERA-registered residential project with 42 apartments and ground-floor shops at Tulsidham Char Rasta, Manjalpur, Vadodara. 2 lifts, basement parking, solar power.',
    keywords: ['3 BHK flats in Manjalpur', 'new projects in Manjalpur Vadodara', 'flats near Tulsidham Char Rasta', 'shops for sale Manjalpur', 'redevelopment project Vadodara', 'RERA approved flats Vadodara'],
    summary: 'One tower. One exclusive address. A thoughtfully planned single-tower residence in the established neighbourhood of Manjalpur.',
    description: [
      'Welcome to Muktidham, a thoughtfully planned single-tower residential address in Manjalpur, Vadodara. Designed for those who appreciate privacy, comfort and a close-knit living experience, Muktidham brings together modern homes and the convenience of an established location. Fewer homes. More privacy. A better sense of belonging.',
      'The tower rises seven residential floors above ground-floor retail, with six homes per floor, two automated elevators, a well-designed entrance foyer and two levels of basement parking — all on a 36 m wide main road at Tulsidham Char Rasta.',
      'Homes feature vitrified flooring, granite kitchen platforms, branded CP fittings and sanitary ware, concealed ISI wiring with MCBs and modular switches, while a rooftop solar plant powers common areas as per VMC norms.',
    ],
    stats: [
      { value: '42', label: 'Apartments' },
      { value: '3', label: 'Ground-floor Shops' },
      { value: '7', label: 'Residential Floors' },
      { value: '2', label: 'Basement Parking Levels' },
    ],
    hero: { src: muktiTower, alt: 'Muktidham Apartments single residential tower with shops at Tulsidham Char Rasta, Manjalpur, Vadodara' },
    gallery: [
      { src: muktiTower, alt: 'Muktidham Apartments tower perspective view', caption: 'Tower perspective' },
      { src: muktiElev, alt: 'Muktidham Apartments front elevation — Singular in design, distinct in living', caption: 'Front elevation' },
      { src: muktiSketch, alt: 'Watercolour sketch of Muktidham Apartments tower', caption: 'Artist’s impression' },
    ],
    plans: [
      {
        src: muktiTypical,
        alt: 'Muktidham Apartments typical floor plan, 1st to 7th floor, six apartments per floor',
        title: 'Typical Floor Plan (1st–7th Floor)',
        details: ['6 apartments per floor (x01–x06)', 'Living rooms up to 20′0″ × 10′6″', 'Kitchens with separate wash area', 'Attached & common toilets, balconies', '5′6″ wide passages, lift lobby'],
      },
      {
        src: muktiGround,
        alt: 'Muktidham Apartments ground floor plan with shops 1A, 1B, 1C and entrance foyer',
        title: 'Ground Floor Plan',
        details: ['Shop 1A — 28′0″ × 42′5″', 'Shop 1B & 1C — 12′0″ × 42′5″ each', 'Entrance foyer 7′6″ × 23′0″', 'Accessible toilet', 'Frontage on 36 m wide main road'],
      },
    ],
    amenities: [
      { icon: 'lucide:building-2', label: 'Eye-catching building elevation' },
      { icon: 'lucide:door-open', label: 'Well-designed entrance foyer' },
      { icon: 'lucide:arrow-up-down', label: 'Two automated elevators (Omega or equivalent)' },
      { icon: 'lucide:cctv', label: 'CCTV in ground-floor foyer' },
      { icon: 'lucide:square-parking', label: 'Two-level basement parking' },
      { icon: 'lucide:sun', label: 'Solar power plant for common areas (VMC norms)' },
      { icon: 'lucide:flame-kindling', label: 'Fire safety as per VMC norms' },
      { icon: 'lucide:mail', label: 'Letter box & meter room' },
      { icon: 'lucide:droplet', label: 'Underground & overhead water tanks' },
      { icon: 'lucide:grid-2x2', label: 'Fully paved pathway & parking areas' },
      { icon: 'lucide:umbrella', label: 'China mosaic flooring on terrace' },
    ],
    specifications: [
      { icon: 'lucide:building', title: 'Structure', items: ['RCC frame structure'] },
      { icon: 'lucide:paint-roller', title: 'Wall Finish & Colour', items: ['White putty finish on all internal walls', 'Double-coat sand-faced plaster with acrylic paint or texture on external walls'] },
      { icon: 'lucide:grid-3x3', title: 'Flooring', items: ['Vitrified 2′ × 2′ tiles in rooms'] },
      { icon: 'lucide:chef-hat', title: 'Kitchen', items: ['Granite platform with SS sink & CP fittings', 'Ceramic tiles up to lintel height above counter', 'Kota stone flooring in utility area'] },
      { icon: 'lucide:bath', title: 'Bathrooms & Toilets', items: ['Ceramic/vitrified tiles on walls and floors', 'CP fittings: Jaquar, Essco, Plumber or equivalent', 'Sanitary ware: Cera, Kohler, Hindustan or equivalent'] },
      { icon: 'lucide:zap', title: 'Electrification', items: ['Power supply as per GEB norms', 'Concealed conduit wiring of standard ISI brand', 'Adequate power points with MCBs & modular switches'] },
      { icon: 'lucide:door-open', title: 'Doors & Windows', items: ['Wooden main door with wooden frame', 'Flush internal doors with laminate on both sides', 'Powder-coated aluminium sliding windows'] },
    ],
    payment: [
      {
        title: 'Apartment',
        stages: [
          { stage: 'On booking', pct: '30%' },
          { stage: 'Ground floor slab', pct: '10%' },
          { stage: 'First floor slab', pct: '10%' },
          { stage: 'Second floor slab', pct: '10%' },
          { stage: 'Third to seventh floor slab (5% each)', pct: '25%' },
          { stage: 'Masonry & outside plaster', pct: '5%' },
          { stage: 'Finishing level', pct: '5%' },
          { stage: 'Before sale deed', pct: '5%' },
        ],
      },
    ],
    landmarks: [
      { icon: 'lucide:map-pin', name: 'Tulsidham Char Rasta' },
      { icon: 'lucide:route', name: 'Manjalpur Main Road' },
      { icon: 'lucide:shopping-bag', name: 'EVA Mall' },
      { icon: 'lucide:trophy', name: 'Vrajdham Sports Complex' },
      { icon: 'lucide:hospital', name: 'Sunshine Global Hospital' },
      { icon: 'lucide:school', name: 'Bhavan’s School' },
      { icon: 'lucide:trees', name: 'Lalbaug Garden & Flyover' },
      { icon: 'lucide:landmark', name: 'Shree Goverdhan Nathji Haveli' },
      { icon: 'lucide:circle-dot', name: 'Suncity Circle, Patidar & Darbar Chowkdi' },
      { icon: 'lucide:train-front', name: 'Pratapnagar–Makarpura Road' },
    ],
    faqs: [
      { q: 'Is Muktidham Apartments RERA registered?', a: 'Yes. RERA No. PR/GJ/VADODARA/VADODARA/Vadodara Municipal Corporation/MAA17413/051026/311230 — verify on gujrera.gujarat.gov.in.' },
      { q: 'Where is Muktidham Apartments located?', a: 'At Tulsidham Char Rasta, Manjalpur, Vadodara 390011 — close to EVA Mall, Sunshine Global Hospital, Bhavan’s School and Lalbaug.' },
      { q: 'How many apartments are there?', a: 'The single tower has 42 apartments (six per floor on floors 1 to 7) and three shops on the ground floor, with two levels of basement parking.' },
      { q: 'Who is developing Muktidham?', a: 'Muktidham is developed by A P Enterprise under the Madhav Group, as a redevelopment project.' },
    ],
    rera: 'PR/GJ/VADODARA/VADODARA/Vadodara Municipal Corporation/MAA17413/051026/311230',
    team: [
      { role: 'Developer', name: 'A P Enterprise (Developer Group: Madhav Group)' },
      { role: 'Redevelopment Consultant', name: 'Nirav Parekh' },
      { role: 'Architecture Design', name: 'Rachna Associate' },
      { role: 'Structure Design', name: 'Tarang Galani' },
    ],
    contact: [
      { label: 'Sales', phone: '+918460656416', display: '+91 84606 56416' },
      { label: 'Deepen Patel', phone: '+919925591818', display: '+91 99255 91818' },
    ],
    links: [{ label: 'Verify on GujRERA', href: 'https://gujrera.gujarat.gov.in/', icon: 'lucide:badge-check' }],
    mapQuery: 'Muktidham Apartment, Manjalpur, Vadodara, Gujarat 390011',
    mapCoords: [22.2700873, 73.1976845],
    mapUrl: 'https://maps.app.goo.gl/cuhjxBY4mdrMZUJp6',
    brochure: { href: '/brochures/muktidham-apartments-brochure.pdf', size: '1.9 MB', label: 'Muktidham Apartments brochure' },
    disclaimer:
      'Stamp duty & registration charges, GST (as actual) or any additional taxes applicable in future, development charge, maintenance deposit and electrical infrastructure charges & deposit will be charged extra as per government norms. Possession will be given only after one month of settlement of all accounts. Continuous default in payments leads to cancellation; 10% administrative charges will be deducted for any cancellation after one month of booking. The developer reserves the right to change the plan, elevation, specification or any details. Changes in structural design and external facade are not permitted. This brochure information is for information purposes only and does not form part of any agreement or legal document.',
  },
];

export const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

/** Google Maps embed URL: exact pin when coordinates are known, otherwise a place search. */
export const mapEmbedSrc = (p: Pick<Project, 'mapQuery' | 'mapCoords'>) =>
  p.mapCoords
    ? `https://maps.google.com/maps?q=${p.mapCoords[0]},${p.mapCoords[1]}&z=17&output=embed`
    : `https://maps.google.com/maps?q=${encodeURIComponent(p.mapQuery)}&z=16&output=embed`;
