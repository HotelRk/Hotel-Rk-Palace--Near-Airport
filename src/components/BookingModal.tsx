import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Phone, X } from 'lucide-react';
import { HOTEL_INFO, ROOM_TIERS, RoomTier, buildWhatsAppUrl } from '../data/hotelData';

interface BookingModalProps {
  isOpen: boolean;
  initialRoomId: RoomTier['id'];
  onClose: () => void;
}

function getDateOffset(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

export function BookingModal({ isOpen, initialRoomId, onClose }: BookingModalProps) {
  const [roomId, setRoomId] = useState<RoomTier['id']>(initialRoomId);
  const [checkIn, setCheckIn] = useState<string>(() => getDateOffset(0));
  const [checkOut, setCheckOut] = useState<string>(() => getDateOffset(1));
  const [guestName, setGuestName] = useState('');
  const [phone, setPhone] = useState('');
  const [flightNumber, setFlightNumber] = useState('');
  const [error, setError] = useState('');
  const [confirmedText, setConfirmedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setRoomId(initialRoomId);
      setError('');
      setConfirmedText(null);
      setCopied(false);
    }
  }, [isOpen, initialRoomId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const selectedRoom = useMemo(
    () => ROOM_TIERS.find((r) => r.id === roomId) ?? ROOM_TIERS[0],
    [roomId]
  );

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn).getTime();
    const end = new Date(checkOut).getTime();
    const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedName = guestName.trim();
    const digits = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter the primary guest name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (!checkIn || !checkOut || nights <= 0) {
      setError('Check-out date must be at least one night after check-in.');
      return;
    }

    const totalEstimate = nights * selectedRoom.pricePerNight;
    const lines = [
      'Hello Hotel RK Palace!',
      'New Room Booking Request',
      `Guest: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      `Room: ${selectedRoom.name} (${selectedRoom.priceDisplay}/night)`,
      `Check-in: ${checkIn}`,
      `Check-out: ${checkOut} (${nights} ${nights === 1 ? 'night' : 'nights'})`,
      `Estimated Tariff: ₹${totalEstimate.toLocaleString('en-IN')}`,
    ];
    if (flightNumber.trim()) {
      lines.push(`Flight No (Free Pickup): ${flightNumber.trim().toUpperCase()}`);
    }

    setConfirmedText(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!confirmedText) return;
    try {
      await navigator.clipboard.writeText(confirmedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const estimatedTotal = Math.max(nights, 1) * selectedRoom.pricePerNight;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 border border-stone-200 shadow-xl relative max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 w-10 h-10 rounded-lg flex items-center justify-center text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="booking-modal-title" className="font-display text-2xl font-semibold text-stone-950 pr-10">
          Reserve Your Stay
        </h2>
        <p className="text-sm text-stone-600 mt-1">
          Instant WhatsApp reservation with complimentary Jaipur Airport pickup ({HOTEL_INFO.phoneDisplay}).
        </p>

        {confirmedText ? (
          <div className="mt-6 space-y-5">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
              <p className="text-sm font-semibold">Reservation summary ready</p>
              <p className="text-xs text-emerald-800 mt-1">
                Send your details directly to our 24/7 front desk on WhatsApp for immediate room confirmation.
              </p>
            </div>

            <pre className="p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs sm:text-sm text-stone-800 whitespace-pre-wrap font-sans leading-relaxed">
              {confirmedText}
            </pre>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildWhatsAppUrl(confirmedText)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-5 rounded-lg font-semibold text-sm transition-colors"
              >
                Send on WhatsApp
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 border border-stone-300 hover:bg-stone-50 text-stone-800 py-3 px-4 rounded-lg font-medium text-sm transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy Details'}
              </button>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-stone-200 text-xs text-stone-500">
              <button
                type="button"
                onClick={() => setConfirmedText(null)}
                className="text-stone-700 hover:text-stone-950 font-medium underline underline-offset-2 cursor-pointer"
              >
                Edit Dates or Room
              </button>
              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 text-stone-700 hover:text-amber-800 font-medium"
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Call {HOTEL_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label htmlFor="booking-room" className="block text-sm font-medium text-stone-800 mb-1.5">
                Room Category
              </label>
              <select
                id="booking-room"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value as RoomTier['id'])}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 bg-white text-stone-900 text-sm focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700"
              >
                {ROOM_TIERS.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} — {room.priceDisplay}/night ({room.guests})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="booking-checkin" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Check-in Date
                </label>
                <input
                  id="booking-checkin"
                  type="date"
                  value={checkIn}
                  min={getDateOffset(0)}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700 tabular-nums"
                />
              </div>
              <div>
                <label htmlFor="booking-checkout" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Check-out Date
                </label>
                <input
                  id="booking-checkout"
                  type="date"
                  value={checkOut}
                  min={checkIn || getDateOffset(0)}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="booking-name" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Guest Full Name
                </label>
                <input
                  id="booking-name"
                  type="text"
                  placeholder="Aarav Sharma"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700"
                />
              </div>
              <div>
                <label htmlFor="booking-phone" className="block text-sm font-medium text-stone-800 mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  placeholder="+91 98XXX XXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700 tabular-nums"
                />
              </div>
            </div>

            <div>
              <label htmlFor="booking-flight" className="block text-sm font-medium text-stone-800 mb-1.5">
                Flight Number <span className="text-stone-400 font-normal">(Optional, for free airport pickup)</span>
              </label>
              <input
                id="booking-flight"
                type="text"
                placeholder="e.g. 6E 2418 or AI 491"
                value={flightNumber}
                onChange={(e) => setFlightNumber(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-stone-300 text-sm text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:border-amber-700"
              />
            </div>

            {error && (
              <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5">
                {error}
              </p>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-stone-200 text-sm">
              <span className="text-stone-600">
                Estimated Total ({nights > 0 ? nights : 1} {nights === 1 ? 'night' : 'nights'})
              </span>
              <span className="font-semibold text-stone-950 text-base tabular-nums">
                ₹{estimatedTotal.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-700 hover:bg-emerald-800 text-white py-3 px-5 rounded-lg font-semibold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
            >
              Prepare WhatsApp Reservation
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
