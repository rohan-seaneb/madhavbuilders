import anandImg from "../assets/images/upvan-duplex-night.jpg";
import vadImg from "../assets/images/muktidham-elevation.jpg";

export const PAGES = [
  {
    slug: 'property-in-anand',
    city: 'Anand' as const,
    image: anandImg,
    title: 'Property in Anand – Villas, Duplex, Open Plots & Shops on Vidyanagar–Vadtal Road',
    description: 'Looking for property in Anand? Explore 3 & 4 BHK villas, luxury duplexes, open plots and commercial shops by Madhav Builders near Jol Bus Stand on Vidyanagar–Vadtal Road, Anand 388315.',
    h1: 'Property in <span class="text-accent">Anand</span>',
    intro: 'Villas, duplexes, open plots and shops on the fast-growing Vidyanagar–Vadtal Road corridor — by Madhav Builders.',
    keywords: ['property in Anand', 'villa in Anand', 'open plots in Anand', 'duplex in Anand', 'shops in Anand', 'Vadtal Road property', 'Jol Anand property', 'builders in Anand'],
    why: [
      { icon: 'lucide:graduation-cap', title: 'Education hub nearby', text: 'Minutes from Vallabh Vidyanagar’s universities, Delhi Public School, SPEC College and Zen School.' },
      { icon: 'lucide:landmark', title: 'Spiritual & peaceful', text: 'On the road to Vadtal, home to the revered Swaminarayan temple — calm, green and well connected.' },
      { icon: 'lucide:trending-up', title: 'High-growth corridor', text: 'Vidyanagar–Vadtal Road is one of Anand’s fastest-developing residential belts — ideal for end-use and investment.' },
      { icon: 'lucide:bus', title: 'Daily convenience', text: 'Jol Bus Stand, CNG station and Anand city & railway station within easy reach.' },
    ],
    topics: [
      { h: '3 & 4 BHK villas in Anand', t: 'Madhav Villa offers 38 classical-elevation villas — 3 BHK (1250 sq.ft.) and 4 BHK (1800 sq.ft.) — in a gated community with garden, CCTV and PNG gas.', href: '/projects/madhav-villa/' },
      { h: 'Duplex & open plots in Anand', t: 'Madhav Upvan brings 18 luxurious duplexes and 63 value-for-money open plots with club house, gym and swimming pool on Bakrol–Vadtal Road.', href: '/projects/madhav-upvan/' },
      { h: 'Commercial shops in Anand', t: 'Madhav Arcade has 22 highway-facing shops, a restaurant and banquet-ready halls with large parking near Jol Bus Stand.', href: '/projects/madhav-arcade/' },
    ],
    faqs: [
      { q: 'Which is a good area to buy a villa in Anand?', a: 'Vidyanagar–Vadtal Road near Jol is a fast-growing, peaceful suburban area of Anand with schools, colleges and Vadtal temple nearby. Madhav Villa and Madhav Upvan are located here.' },
      { q: 'Are there open plots for sale near Vallabh Vidyanagar?', a: 'Yes, Madhav Upvan at Jol on Bakrol–Vadtal Road offers 63 open plots in a gated campus with amenities, a short drive from Vallabh Vidyanagar.' },
      { q: 'Do you sell commercial shops in Anand?', a: 'Yes, Madhav Arcade on Vidyanagar–Vadtal Road offers commercial shops, a restaurant and large halls suitable for banquets or offices.' },
    ],
  },
  {
    slug: 'property-in-vadodara',
    city: 'Vadodara' as const,
    image: vadImg,
    title: 'Flats in Manjalpur, Vadodara – Muktidham Apartments by Madhav Group',
    description: 'New residential flats and shops in Manjalpur, Vadodara at Tulsidham Char Rasta. Muktidham Apartments — RERA-registered single tower with lifts, basement parking & solar power.',
    h1: 'Property in <span class="text-accent">Vadodara</span>',
    intro: 'A boutique, RERA-registered apartment tower with ground-floor shops at Tulsidham Char Rasta, Manjalpur.',
    keywords: ['flats in Manjalpur', 'new projects in Manjalpur', 'property in Vadodara', 'apartments Tulsidham Char Rasta', 'shops in Manjalpur', 'RERA flats Vadodara'],
    why: [
      { icon: 'lucide:map-pin', title: 'Established neighbourhood', text: 'Manjalpur is one of South Vadodara’s most loved, fully developed residential areas.' },
      { icon: 'lucide:shopping-bag', title: 'Shopping & leisure', text: 'EVA Mall, Lalbaug Garden and Vrajdham Sports Complex are close by.' },
      { icon: 'lucide:hospital', title: 'Healthcare & schools', text: 'Sunshine Global Hospital and Bhavan’s School in the neighbourhood.' },
      { icon: 'lucide:route', title: 'Excellent connectivity', text: 'On a 36 m wide main road with quick access to Pratapnagar–Makarpura Road and Lalbaug flyover.' },
    ],
    topics: [
      { h: 'Apartments in Manjalpur', t: 'Muktidham Apartments offers 42 homes across seven floors with two lifts, two basement parking levels and rooftop solar for common areas.', href: '/projects/muktidham-apartments/' },
      { h: 'Shops in Manjalpur', t: 'Three ground-floor shops (up to 28′ × 42′5″) with frontage on the 36 m wide main road at Tulsidham Char Rasta.', href: '/projects/muktidham-apartments/' },
    ],
    faqs: [
      { q: 'Is Muktidham Apartments in Manjalpur RERA approved?', a: 'Yes, Muktidham Apartments is registered with GujRERA under No. PR/GJ/VADODARA/VADODARA/Vadodara Municipal Corporation/MAA17413/051026/311230.' },
      { q: 'Where is Tulsidham Char Rasta?', a: 'Tulsidham Char Rasta is in Manjalpur, South Vadodara, close to EVA Mall, Lalbaug and Sunshine Global Hospital.' },
    ],
  },
];
