// Central business information. Update here and it flows to every page + schema.
export const SITE = {
  name: 'Madhav Builders',
  group: 'Madhav Group',
  tagline: 'Crafting Luxurious Living in Anand & Vadodara',
  description:
    'Madhav Builders is a trusted real estate developer in Anand, Gujarat, building luxurious 3 & 4 BHK villas, duplexes, open plots, shops and apartments on Vidyanagar–Vadtal Road and in Manjalpur, Vadodara.',
  url: 'https://www.madhavbuilders.com',
  email: 'info@madhavbuilders.com',
  phone: '+919925591818',
  phoneDisplay: '+91 99255 91818',
  phone2: '+919725559849',
  phone2Display: '+91 97255 59849',
  whatsapp: '919925591818',
  experience: '10+',
  founder: 'Deepen Patel',
  team: [
    { name: 'Deepen Patel', role: 'Founder & Director', phone: '+919925591818', phoneDisplay: '+91 99255 91818' },
    { name: 'Rohan Patel', role: 'Director', phone: '+919725559849', phoneDisplay: '+91 97255 59849' },
  ],
  address: {
    street: 'Madhav Villa & Arcade, Near Jol Bus Stand, Vidyanagar–Vadtal Road, Jol',
    locality: 'Anand',
    region: 'Gujarat',
    postalCode: '388315',
    country: 'IN',
  },
  // Add exact pin coordinates (from Google Maps) to enrich LocalBusiness schema, e.g. { latitude: 22.6, longitude: 72.9 }
  geo: null as null | { latitude: number; longitude: number },
  mapUrl: 'https://maps.app.goo.gl/vdAPnv1MXjmkVuC3A',
  mapEmbedQuery: 'Madhav Villa, Jol, Vidyanagar Vadtal Road, Anand, Gujarat 388315',
  hours: 'Mo-Su 09:30-19:00',
  hoursDisplay: 'Open all days · 9:30 AM – 7:00 PM',
  social: {
    facebook: 'https://www.facebook.com/MadhavVillaAnand',
    instagram: 'https://www.instagram.com/MadhavVillaAnand',
  },
  areasServed: ['Anand', 'Vallabh Vidyanagar', 'Jol', 'Vadtal', 'Bakrol', 'Karamsad', 'Vadodara', 'Manjalpur'],
} as const;

export const NAV = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Madhav Villa', href: '/projects/madhav-villa/' },
  { label: 'Madhav Upvan', href: '/projects/madhav-upvan/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
];

export const TESTIMONIALS = [
  {
    name: 'Bhavesh Patel',
    role: 'Madhav Villa Resident',
    quote:
      "Madhav Builders has truly exceeded our expectations. Madhav Villa is not just a house; it's a home filled with comfort, security, and a sense of belonging.",
  },
  {
    name: 'Sunil Patel',
    role: 'Madhav Villa Resident',
    quote:
      'The attention to detail and focus on quality is evident in every aspect of Madhav Villa. We are proud to be a part of this community.',
  },
  {
    name: 'Mayank Shah',
    role: 'Madhav Villa Resident',
    quote:
      'Passionate and dedicated team of professionals committed to delivering exceptional results. Highly recommended!',
  },
];

export const VALUES = [
  { icon: 'lucide:hard-hat', title: 'Quality Construction', text: 'Uncompromising craftsmanship, built to last — where luxury meets longevity for peace of mind.' },
  { icon: 'lucide:badge-indian-rupee', title: 'Affordable Pricing', text: 'Premium homes at honest, transparent prices with easy stage-wise payment plans.' },
  { icon: 'lucide:gem', title: 'Elegant Look', text: 'Timeless elevations, thoughtful layouts and finishes that make every home stand out.' },
  { icon: 'lucide:shield-check', title: 'Exquisite Properties', text: 'Gated, secure, well-planned communities in fast-growing, well-connected locations.' },
];

export const HOME_FAQ = [
  {
    q: 'Which projects does Madhav Builders have in Anand?',
    a: 'Madhav Builders has Madhav Villa (3 & 4 BHK luxurious villas), Madhav Arcade (commercial shops and restaurant) and Madhav Upvan (3 & 4 BHK duplexes with open plots) — all on Vidyanagar–Vadtal Road near Jol Bus Stand, Anand 388315.',
  },
  {
    q: 'Do you have any project in Vadodara?',
    a: 'Yes. Muktidham Apartments is a single-tower residential project with apartments and shops at Tulsidham Char Rasta, Manjalpur, Vadodara 390011, developed under the Madhav Group (RERA registered).',
  },
  {
    q: 'Are open plots available near Anand?',
    a: 'Yes. Madhav Upvan on Bakrol–Vadtal Road, Jol (Anand) offers value-for-money open plots inside a gated campus with club house, gym, swimming pool, garden and 24×7 security.',
  },
  {
    q: 'Is home loan assistance available?',
    a: 'Yes. We work with leading banks and financial institutions and our team helps you with home-loan documentation and processing.',
  },
  {
    q: 'How can I schedule a site visit?',
    a: 'Call +91 99255 91818 or +91 97255 59849, or message us on WhatsApp. Our site office near Jol Bus Stand, Anand is open all days.',
  },
];
