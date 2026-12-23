import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  PlaneLanding,
} from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { BookingModal } from './components/BookingModal';
import { ConciergeWidget } from './components/ConciergeWidget';
import {
  HOTEL_INFO,
  HOTEL_SERVICES,
  PROXIMITY_POINTS,
  ROOM_TIERS,
  RoomTier,
  buildWhatsAppUrl,
} from './data/hotelData';

type RoomFilter = 'all' | 'transit' | 'business' | 'family';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<RoomTier['id']>('deluxe');
  const [roomFilter, setRoomFilter] = useState<RoomFilter>('all');

  // Quick inquiry form state
  const [inqName, setInqName] = useState('');
  const [inqPhone, setInqPhone] = useState('');
  const [inqMsg, setInqMsg] = useState('');
  const [inqError, setInqError] = useState('');
  const [inqReadyText, setInqReadyText] = useState<string | null>(null);
  const [inqCopied, setInqCopied] = useState(false);

  const filteredRooms = useMemo(() => {
    if (roomFilter === 'all') return ROOM_TIERS;
    return ROOM_TIERS.filter((room) => room.category === roomFilter);
  }, [roomFilter]);

  const openBooking = (roomId: RoomTier['id'] = 'deluxe') => {
    setSelectedRoomId(roomId);
    setBookingOpen(true);
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setInqError('');

    const name = inqName.trim();
    const digits = inqPhone.replace(/\D/g, '');
    const msg = inqMsg.trim();

    if (name.length < 2) {
      setInqError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setInqError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (msg.length < 4) {
      setInqError('Please include your check-in date, flight time, or room question.');
      return;
    }

    const formatted = [
      'Hello Hotel RK Palace!',
      'Quick Inquiry',
      `Name: ${name}`,
      `Phone: ${inqPhone.trim()}`,
      `Message: ${msg}`,
    ].join('\n');

    setInqReadyText(formatted);
  };

  const handleCopyInquiry = async () => {
    if (!inqReadyText) return;
    try {
      await navigator.clipboard.writeText(inqReadyText);
      setInqCopied(true);
      setTimeout(() => setInqCopied(false), 2000);
    } catch {
      setInqCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <Navbar onOpenBooking={() => openBooking('deluxe')} />

      <main>
        {/* Hero Section */}
        <section id="home" className="pt-16">
          <div className="relative min-h-[600px] lg:min-h-[680px] flex items-end overflow-hidden bg-stone-950">
            <ResilientImage
              src={HOTEL_INFO.heroImage}
              alt="Hotel RK Palace evening facade near Jaipur International Airport with airport transfer sedan"
              className="absolute inset-0 w-full h-full object-cover object-center"
              fallbackTitle={HOTEL_INFO.name}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/55 to-stone-950/25"
            />

            <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
              <div className="max-w-2xl">
                <p className="text-xs sm:text-sm font-medium text-amber-300 tracking-wide">
                  Jaipur International Airport · 5 Minutes Away · 24/7 Front Desk
                </p>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white tracking-tight leading-[1.08] mt-3 [text-wrap:balance]">
                  Royal Comfort Right Next to Your Flight
                </h1>

                <p className="mt-4 text-base sm:text-lg text-stone-200 leading-relaxed max-w-xl">
                  Soundproof rooms, complimentary 24/7 Jaipur Airport transfers, and flight-aligned check-in on Gator Road, Malviya Nagar.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => openBooking('deluxe')}
                    className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-7 py-3.5 rounded-lg font-semibold text-sm sm:text-base transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
                  >
                    Book Your Stay
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      'Hello Hotel RK Palace, I would like to inquire about room availability.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/25 text-white px-6 py-3.5 rounded-lg font-medium text-sm sm:text-base transition-colors"
                  >
                    WhatsApp {HOTEL_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Transit & Tariff Strip */}
          <div className="bg-white border-b border-stone-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                <div className="lg:pr-6 lg:border-r border-stone-200">
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-stone-950 tabular-nums">
                    5 Min
                  </div>
                  <div className="text-xs sm:text-sm text-stone-600 mt-1">
                    From Jaipur Airport Terminals 1 & 2
                  </div>
                </div>
                <div className="lg:pr-6 lg:border-r border-stone-200">
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-stone-950 tabular-nums">
                    24/7
                  </div>
                  <div className="text-xs sm:text-sm text-stone-600 mt-1">
                    Complimentary shuttle & room dining
                  </div>
                </div>
                <div className="lg:pr-6 lg:border-r border-stone-200">
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-stone-950 tabular-nums">
                    ₹2,499
                  </div>
                  <div className="text-xs sm:text-sm text-stone-600 mt-1">
                    Deluxe tariff per night with breakfast
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-stone-950 tabular-nums">
                    +91 80030 13088
                  </div>
                  <div className="text-xs sm:text-sm text-stone-600 mt-1">
                    Direct reception & WhatsApp booking
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rooms & Suites Section */}
        <section id="rooms" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-semibold text-amber-800 tracking-wide">
                  Accommodations
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight mt-1.5 [text-wrap:balance]">
                  Soundproof Rooms & Family Suites
                </h2>
                <p className="text-stone-600 mt-2 text-sm sm:text-base leading-relaxed">
                  Every category includes acoustic glazing, complimentary airport pickup or drop-off, and high-speed Wi-Fi.
                </p>
              </div>

              {/* Interactive Room Filter Control */}
              <div
                role="group"
                aria-label="Filter rooms by travel type"
                className="inline-flex items-center gap-1 p-1 bg-stone-200/70 rounded-lg self-start"
              >
                {(
                  [
                    { id: 'all', label: 'All Rooms' },
                    { id: 'transit', label: 'Transit' },
                    { id: 'business', label: 'Business' },
                    { id: 'family', label: 'Family' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setRoomFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      roomFilter === tab.id
                        ? 'bg-white text-stone-950 shadow-sm'
                        : 'text-stone-600 hover:text-stone-950'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {filteredRooms.map((room) => (
                <article
                  key={room.id}
                  className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                    <ResilientImage
                      src={room.image}
                      alt={room.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackTitle={room.name}
                    />
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs text-stone-500 flex items-center gap-2">
                      <span>{room.guests}</span>
                      <span aria-hidden="true">·</span>
                      <span>{room.bedConfig}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{room.areaSqFt}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 mt-2">
                      <h3 className="font-display text-2xl font-semibold text-stone-950">
                        {room.name}
                      </h3>
                      <div className="text-right shrink-0">
                        <span className="text-lg font-bold text-amber-800 tabular-nums">
                          {room.priceDisplay}
                        </span>
                        <span className="text-xs text-stone-500">/night</span>
                      </div>
                    </div>

                    <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                      {room.summary}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-stone-100 space-y-2 text-sm text-stone-700 mb-6">
                      {room.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-amber-700 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => openBooking(room.id)}
                      className="mt-auto w-full bg-stone-900 hover:bg-amber-800 text-white py-3 px-4 rounded-lg text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
                    >
                      Book {room.name}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Asymmetric Services Bento Section */}
        <section id="services" className="py-16 sm:py-20 bg-white border-y border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-amber-800 tracking-wide">
                Airport Hospitality
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight mt-1.5 [text-wrap:balance]">
                Built Around Early Departures & Late Landings
              </h2>
              <p className="text-stone-600 mt-2 text-sm sm:text-base leading-relaxed">
                Whether you are resting between domestic connections or hosting family in Malviya Nagar, every service runs on your flight clock.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {HOTEL_SERVICES.map((service) => (
                <div
                  key={service.number}
                  className={
                    service.featured
                      ? 'md:col-span-2 bg-stone-900 text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between'
                      : 'bg-[#FAF9F6] rounded-2xl border border-stone-200 p-6 sm:p-7 flex flex-col justify-between'
                  }
                >
                  <div>
                    <div
                      className={
                        service.featured
                          ? 'flex items-center justify-between text-xs text-amber-300 font-medium'
                          : 'flex items-center justify-between text-xs text-stone-500 font-medium'
                      }
                    >
                      <span className="tabular-nums">{service.number}</span>
                      <span>{service.metric}</span>
                    </div>

                    <h3
                      className={
                        service.featured
                          ? 'font-display text-2xl sm:text-3xl font-semibold text-white mt-4'
                          : 'font-display text-xl font-semibold text-stone-950 mt-4'
                      }
                    >
                      {service.title}
                    </h3>

                    <p
                      className={
                        service.featured
                          ? 'text-stone-300 text-sm sm:text-base mt-3 leading-relaxed max-w-xl'
                          : 'text-stone-600 text-sm mt-2.5 leading-relaxed'
                      }
                    >
                      {service.description}
                    </p>
                  </div>

                  {service.featured && (
                    <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-2 text-sm text-stone-200">
                        <PlaneLanding className="w-4 h-4 text-amber-400" aria-hidden="true" />
                        <span>Share your flight number when booking for automated dispatch</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => openBooking('deluxe')}
                        className="text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors cursor-pointer"
                      >
                        Schedule Pickup & Room →
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Proximity Proof */}
        <section id="location" className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-2xl border border-stone-200 p-7 sm:p-8">
                <div>
                  <p className="text-xs font-semibold text-amber-800 tracking-wide">
                    Location & Access
                  </p>
                  <h2 className="font-display text-3xl font-semibold text-stone-950 tracking-tight mt-1.5">
                    Malviya Nagar, Steps from the Runway
                  </h2>
                  <p className="text-sm sm:text-base text-stone-600 mt-3 leading-relaxed">
                    Located on Gator Road in Kesar Vihar, Hotel RK Palace connects directly to Jaipur Airport terminals as well as South Jaipur business hubs.
                  </p>

                  <div className="mt-6 pt-6 border-t border-stone-200 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-amber-700 shrink-0 mt-1" aria-hidden="true" />
                      <p className="text-stone-700 leading-relaxed">{HOTEL_INFO.address}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
                      <a
                        href={HOTEL_INFO.phoneHref}
                        className="font-semibold text-stone-900 hover:text-amber-800 tabular-nums"
                      >
                        {HOTEL_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-stone-100">
                  <a
                    href={HOTEL_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-stone-900 hover:text-amber-800 transition-colors"
                  >
                    Open Directions in Google Maps
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-stone-200 p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-stone-950">
                    Jaipur Travel Times from Hotel RK Palace
                  </h3>
                  <p className="text-sm text-stone-500 mt-1">
                    Verified road distance and typical transit window by hotel cab.
                  </p>

                  <div className="mt-6 overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-stone-200 text-xs font-semibold text-stone-500">
                          <th className="py-3 pr-4">Destination</th>
                          <th className="py-3 px-4">Distance</th>
                          <th className="py-3 pl-4 text-right">Drive Time</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 text-sm">
                        {PROXIMITY_POINTS.map((point) => (
                          <tr key={point.landmark}>
                            <td className="py-3.5 pr-4 font-medium text-stone-900">
                              {point.landmark}
                            </td>
                            <td className="py-3.5 px-4 text-stone-600 tabular-nums">
                              {point.distance}
                            </td>
                            <td className="py-3.5 pl-4 text-right font-semibold text-amber-800 tabular-nums">
                              {point.driveTime}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <p className="mt-6 text-xs text-stone-500 pt-4 border-t border-stone-100">
                  Complimentary airport pickup & drop-off is included for all direct bookings on Deluxe, Executive, and Royal Family tiers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Direct WhatsApp Inquiry */}
        <section id="contact" className="py-16 sm:py-20 bg-white border-t border-stone-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-amber-800 tracking-wide">
                  24/7 Reservations Desk
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 tracking-tight mt-1.5 [text-wrap:balance]">
                  Instant WhatsApp & Reception Support
                </h2>
                <p className="text-stone-600 mt-3 text-sm sm:text-base leading-relaxed">
                  Need an immediate airport pickup, group booking, or early check-in confirmation? Reach our front desk directly without waiting.
                </p>

                <div className="mt-8 space-y-5 border-t border-stone-200 pt-6">
                  <div>
                    <div className="text-xs font-medium text-stone-500">24/7 Phone Reception</div>
                    <a
                      href={HOTEL_INFO.phoneHref}
                      className="text-lg font-semibold text-stone-950 hover:text-amber-800 tabular-nums mt-0.5 inline-block"
                    >
                      {HOTEL_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-stone-500">WhatsApp Desk</div>
                    <a
                      href={buildWhatsAppUrl('Hello Hotel RK Palace, I have an inquiry.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-semibold text-emerald-800 hover:text-emerald-900 underline underline-offset-4 mt-0.5 inline-flex items-center gap-1.5"
                    >
                      Message +91 80030 13088 on WhatsApp
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-stone-500">Address</div>
                    <p className="text-sm text-stone-700 mt-0.5 leading-relaxed">
                      {HOTEL_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 bg-[#FAF9F6] rounded-2xl border border-stone-200 p-7 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-stone-950">
                  Quick WhatsApp Inquiry
                </h3>
                <p className="text-sm text-stone-600 mt-1">
                  Prepare your inquiry below to send directly to {HOTEL_INFO.phoneDisplay}.
                </p>

                {inqReadyText ? (
                  <div className="mt-6 space-y-4">
                    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-950">
                      Your inquiry is formatted and ready to send via WhatsApp.
                    </div>
                    <pre className="p-4 rounded-xl bg-white border border-stone-200 text-sm text-stone-800 whitespace-pre-wrap font-sans leading-relaxed">
                      {inqReadyText}
                    </pre>
                    <div className="flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(inqReadyText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-6 rounded-lg font-semibold text-sm transition-colors"
                      >
                        Send via WhatsApp
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyInquiry}
                        className="inline-flex items-center justify-center gap-2 bg-white border border-stone-300 hover:bg-stone-50 text-stone-800 py-3 px-4 rounded-lg font-medium text-sm transition-colors cursor-pointer"
                      >
                        {inqCopied ? (
                          <Check className="w-4 h-4 text-emerald-700" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                        {inqCopied ? 'Copied' : 'Copy Message'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setInqReadyText(null)}
                        className="text-sm font-medium text-stone-600 hover:text-stone-950 px-3 py-2 cursor-pointer"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="mt-6 space-y-4" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="inq-name" className="block text-sm font-medium text-stone-800 mb-1.5">
                          Your Full Name
                        </label>
                        <input
                          id="inq-name"
                          type="text"
                          value={inqName}
                          onChange={(e) => setInqName(e.target.value)}
                          placeholder="Priya Mehta"
                          required
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700"
                        />
                      </div>
                      <div>
                        <label htmlFor="inq-phone" className="block text-sm font-medium text-stone-800 mb-1.5">
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="inq-phone"
                          type="tel"
                          value={inqPhone}
                          onChange={(e) => setInqPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          required
                          className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700 tabular-nums"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="inq-msg" className="block text-sm font-medium text-stone-800 mb-1.5">
                        Flight Details, Dates, or Room Question
                      </label>
                      <textarea
                        id="inq-msg"
                        rows={3}
                        value={inqMsg}
                        onChange={(e) => setInqMsg(e.target.value)}
                        placeholder="Arriving at Jaipur Airport at 11:30 PM on 18 Dec, need Deluxe Room with pickup..."
                        required
                        className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700"
                      />
                    </div>

                    {inqError && (
                      <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                        {inqError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full sm:w-auto bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-7 rounded-lg font-semibold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                    >
                      Continue to WhatsApp
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-stone-950 text-stone-400 py-10 text-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-lg font-semibold text-white">
              {HOTEL_INFO.name} · Jaipur Airport
            </p>
            <p className="text-xs text-stone-400 mt-1">
              {HOTEL_INFO.address} · {HOTEL_INFO.phoneDisplay}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs text-stone-400">
            <a href="#rooms" className="hover:text-white transition-colors">
              Rooms
            </a>
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#location" className="hover:text-white transition-colors">
              Location
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
            <span>© 2026 {HOTEL_INFO.name} ({HOTEL_INFO.domain})</span>
          </div>
        </div>
      </footer>

      <BookingModal
        isOpen={bookingOpen}
        initialRoomId={selectedRoomId}
        onClose={() => setBookingOpen(false)}
      />

      <ConciergeWidget />
    </div>
  );
}
