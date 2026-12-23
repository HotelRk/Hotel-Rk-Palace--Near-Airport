export interface RoomTier {
  id: 'deluxe' | 'executive' | 'royal';
  name: string;
  category: 'transit' | 'business' | 'family';
  pricePerNight: number;
  priceDisplay: string;
  guests: string;
  bedConfig: string;
  areaSqFt: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  metric: string;
  description: string;
  featured?: boolean;
}

export interface ProximityPoint {
  landmark: string;
  distance: string;
  driveTime: string;
}

export const HOTEL_INFO = {
  name: 'Hotel RK Palace',
  domain: 'hotelrkpalace.in',
  phoneDisplay: '+91 80030 13088',
  phoneHref: 'tel:+918003013088',
  whatsappNumber: '918003013088',
  address:
    '146-2, Gator Road, near Jaipur Airport, Kesar Vihar, Sawai Gaitor, Malviya Nagar, Jaipur, Rajasthan',
  shortAddress: '146-2, Gator Road, Malviya Nagar, Jaipur',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Hotel+RK+Palace+146-2+Gator+Road+Kesar+Vihar+Malviya+Nagar+Jaipur',
  heroImage: '/src/assets/images/hero_rk_palace_jaipur_1797310768881.jpg',
};

export const ROOM_TIERS: RoomTier[] = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    category: 'transit',
    pricePerNight: 2499,
    priceDisplay: '₹2,499',
    guests: '2 Guests',
    bedConfig: 'Queen or King Bed',
    areaSqFt: '280 sq ft',
    summary:
      'Designed for restful pre-flight and overnight stays with triple-glazed soundproof windows, smart LED TV, and morning breakfast.',
    highlights: [
      'Complimentary 24/7 airport pickup & drop-off',
      'Triple-glazed soundproof acoustic windows',
      'High-speed Wi-Fi, climate control & breakfast',
    ],
    image: '/src/assets/images/room_deluxe_jaipur_1797310769489.jpg',
    imageAlt: 'Deluxe Room at Hotel RK Palace Jaipur with king bed and warm sandstone accents',
  },
  {
    id: 'executive',
    name: 'Executive Suite',
    category: 'business',
    pricePerNight: 3999,
    priceDisplay: '₹3,999',
    guests: '3 Guests',
    bedConfig: 'King Bed + Lounge Sofa',
    areaSqFt: '420 sq ft',
    summary:
      'Spacious business-ready suite featuring a dedicated executive work desk, sunlit lounge seating, and priority flight-aligned transfers.',
    highlights: [
      'Priority Jaipur Airport pickup with welcome drink',
      'Flexible early check-in & late check-out options',
      'Dedicated workspace, lounge seating & breakfast',
    ],
    image: '/src/assets/images/room_executive_suite_1797310769383.jpg',
    imageAlt: 'Executive Suite at Hotel RK Palace with leather lounge chair and work desk',
  },
  {
    id: 'royal',
    name: 'Royal Family Suite',
    category: 'family',
    pricePerNight: 5499,
    priceDisplay: '₹5,499',
    guests: '4 Guests',
    bedConfig: 'King Suite + Private Lounge',
    areaSqFt: '650 sq ft',
    summary:
      'Expansive dual-zone family quarters blending carved Rajasthani sandstone architecture, private dining table, and round-the-clock service.',
    highlights: [
      'Dedicated private cab for Jaipur Airport transfers',
      'Separate family lounge, dining alcove & minibar',
      '24/7 butler assistance & midnight room dining',
    ],
    image: '/src/assets/images/room_royal_family_suite_1797310771755.jpg',
    imageAlt: 'Royal Family Suite at Hotel RK Palace with four-poster bed and private dining lounge',
  },
];

export const HOTEL_SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: '24/7 Complimentary Airport Shuttle',
    metric: '5 min transfer · Terminals 1 & 2',
    description:
      'Step off your flight and into our private hotel vehicle in minutes. Our dispatch team tracks arrival times day and night so late landings or dawn departures stay effortless.',
    featured: true,
  },
  {
    number: '02',
    title: 'Flight-Aligned Flexible Check-In',
    metric: 'Tailored to red-eye & transit schedules',
    description:
      'Early morning arrivals and evening layovers are accommodated smoothly with flexible early check-in and late check-out coordination.',
  },
  {
    number: '03',
    title: 'High-Speed Business Connectivity',
    metric: 'Dedicated fiber Wi-Fi across all floors',
    description:
      'Quiet acoustic rooms paired with reliable high-bandwidth Wi-Fi and ergonomic desks for uninterrupted remote work and calls.',
  },
  {
    number: '04',
    title: '24-Hour Multi-Cuisine Kitchen',
    metric: 'All-day dining & midnight room service',
    description:
      'Freshly prepared Rajasthani specialties, Indian classics, and light travel fare served in-room whenever your flight brings you in.',
  },
];

export const PROXIMITY_POINTS: ProximityPoint[] = [
  {
    landmark: 'Jaipur International Airport (T1 & T2)',
    distance: '1.8 km',
    driveTime: '5 mins',
  },
  {
    landmark: 'Jawahar Circle Garden',
    distance: '2.4 km',
    driveTime: '6 mins',
  },
  {
    landmark: 'World Trade Park, Malviya Nagar',
    distance: '3.6 km',
    driveTime: '8 mins',
  },
  {
    landmark: 'Birla Mandir & Statue Circle',
    distance: '9.5 km',
    driveTime: '18 mins',
  },
  {
    landmark: 'Hawa Mahal & Pink City Bazaar',
    distance: '12.4 km',
    driveTime: '25 mins',
  },
];

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${HOTEL_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
}
