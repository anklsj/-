import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  UserCheck,
  Wifi,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Listing } from '../types';
import { formatDateRu, formatPrice, getTodayIso, pluralizeHours } from '../utils/format';
import DateCalendarPopover from './DateCalendarPopover';

interface SpaceDetailModalProps {
  listing: Listing;
  isFavorite: boolean;
  initialDate: string;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

const ALL_HOURS = [
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
  '19:00',
  '20:00',
];

export default function SpaceDetailModal({
  listing,
  isFavorite,
  initialDate,
  onToggleFavorite,
  onClose,
}: SpaceDetailModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedDate, setSelectedDate] = useState(initialDate || getTodayIso());
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [selectedHours, setSelectedHours] = useState<string[]>(() =>
    listing.availableHours.slice(0, 2)
  );
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [bookingCode, setBookingCode] = useState<string | null>(null);

  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(e.target as Node)) {
        setCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const gallery = listing.gallery?.length ? listing.gallery : [listing.image];
  const totalPrice = useMemo(
    () => selectedHours.length * listing.pricePerHour,
    [selectedHours.length, listing.pricePerHour]
  );

  const toggleHour = (hour: string) => {
    if (!listing.availableHours.includes(hour)) return;
    setSelectedHours((prev) =>
      prev.includes(hour) ? prev.filter((h) => h !== hour) : [...prev, hour].sort()
    );
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedHours.length === 0) {
      setFormError('Выберите хотя бы один час для бронирования.');
      return;
    }
    if (!guestName.trim() || guestPhone.trim().length < 6) {
      setFormError('Укажите ваше имя и контактный номер телефона.');
      return;
    }
    setFormError('');
    const code = `SSH-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookingCode(code);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/45 p-0 backdrop-blur-xs sm:p-4 lg:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={listing.title}
    >
      <div
        className="mx-auto min-h-screen max-w-[1060px] bg-[#F6F6F1] shadow-2xl sm:min-h-0 sm:rounded-[28px] sm:border sm:border-[#E5E7E2] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#E5E7E2] bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[14px] font-semibold text-[#14261E] transition-colors hover:bg-[#F1F3EE]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Назад к каталогу</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(listing.id)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-semibold transition-colors ${
                isFavorite
                  ? 'border-[#D94E5A]/40 bg-[#FDF1F2] text-[#B8323E]'
                  : 'border-[#DCE0DA] bg-white text-[#3B4640] hover:border-[#16684A]/40'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isFavorite ? 'fill-[#D94E5A] text-[#D94E5A]' : ''}`}
              />
              <span>{isFavorite ? 'В избранном' : 'Сохранить'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[#5C6660] hover:bg-[#F1F3EE]"
              aria-label="Закрыть окно"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Photo + Details */}
            <div className="space-y-6 lg:col-span-7">
              {/* Photo */}
              <div className="space-y-3">
                <div className="relative h-[260px] overflow-hidden rounded-[22px] border border-[#E5E7E2] bg-[#EAECE6] sm:h-[360px]">
                  <img
                    src={gallery[activeImageIdx]}
                    alt={listing.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  {listing.verified && (
                    <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-medium text-[#16684A] shadow-xs">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Фото проверены</span>
                    </div>
                  )}
                </div>

                {gallery.length > 1 && (
                  <div className="flex gap-3">
                    {gallery.map((img, idx) => (
                      <button
                        key={img + idx}
                        type="button"
                        onClick={() => setActiveImageIdx(idx)}
                        className={`h-16 w-24 overflow-hidden rounded-xl border-2 transition-all ${
                          idx === activeImageIdx
                            ? 'border-[#16684A] shadow-xs'
                            : 'border-transparent opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${listing.title} фото ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Header info */}
              <div className="rounded-[22px] border border-[#E5E7E2] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-[#6B756F]">
                    {listing.typeLabel}
                  </span>
                  <div className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#14261E] tabular-nums">
                    <Star className="h-4 w-4 fill-[#E2A832] text-[#E2A832]" />
                    <span>{listing.rating.toFixed(1)}</span>
                    <span className="font-normal text-[#6B756F]">
                      ({listing.reviewsCount} отзывов)
                    </span>
                  </div>
                </div>

                <h1 className="mt-1.5 text-[24px] font-bold leading-tight text-[#123528] sm:text-[28px]">
                  {listing.title}
                </h1>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[14px] text-[#4A544E]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#16684A]" />
                    {listing.city}, {listing.district}, {listing.address}
                  </span>
                  <span className="text-[#9BA39E]">·</span>
                  <span>
                    {listing.metroOrLandmark} ({listing.walkMinutes} мин пешком)
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-4 border-t border-[#F0F2ED] pt-4 text-[13.5px] font-medium text-[#28362F]">
                  {listing.daylight && (
                    <span className="inline-flex items-center gap-1.5">
                      <Sun className="h-4 w-4 text-[#16684A]" />
                      Дневной свет
                    </span>
                  )}
                  {listing.proLight && (
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4 text-[#16684A]" />
                      Профессиональный свет
                    </span>
                  )}
                  {listing.wifi && (
                    <span className="inline-flex items-center gap-1.5">
                      <Wifi className="h-4 w-4 text-[#16684A]" />
                      Стабильный Wi-Fi
                    </span>
                  )}
                </div>

                <p className="mt-5 text-[15px] leading-[1.65] text-[#45504A]">
                  {listing.description}
                </p>

                {/* Amenities list */}
                <div className="mt-6 border-t border-[#F0F2ED] pt-5">
                  <h2 className="mb-3 text-[14px] font-bold text-[#14261E]">
                    Оснащение и удобства
                  </h2>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {listing.amenities.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2 text-[13.5px] text-[#3B4640]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16684A]" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Host */}
                <div className="mt-6 flex items-center justify-between border-t border-[#F0F2ED] pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8F3EE] text-[#16684A]">
                      <UserCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[14px] font-bold text-[#14261E]">
                        {listing.hostName}
                      </div>
                      <div className="text-[12.5px] text-[#6B756F]">
                        {listing.hostRole} · Отвечает за 10 минут
                      </div>
                    </div>
                  </div>
                  <span className="text-[12.5px] font-medium text-[#16684A]">
                    {listing.area} м²
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Hourly Booking Widget */}
            <div className="lg:col-span-5">
              <div className="sticky top-[80px] rounded-[22px] border border-[#E5E7E2] bg-white p-6 shadow-xs">
                {bookingCode ? (
                  <div className="py-4 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8F3EE] text-[#16684A]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h2 className="text-[22px] font-bold text-[#123528]">
                      Бронь оформлена!
                    </h2>
                    <p className="mt-1 text-[14px] text-[#5C6660]">
                      Код подтверждения:{' '}
                      <span className="font-bold text-[#14261E] tabular-nums">{bookingCode}</span>
                    </p>

                    <div className="mt-5 space-y-2 rounded-2xl bg-[#F6F6F1] p-4 text-left text-[13.5px]">
                      <div className="flex justify-between">
                        <span className="text-[#6B756F]">Пространство</span>
                        <span className="font-semibold text-[#14261E]">{listing.shortTitle}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B756F]">Дата</span>
                        <span className="font-semibold text-[#14261E]">
                          {formatDateRu(selectedDate)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6B756F]">Часы</span>
                        <span className="font-semibold text-[#14261E] tabular-nums">
                          {selectedHours.join(', ')}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-[#E2E5DF] pt-2">
                        <span className="font-medium text-[#14261E]">Итого к оплате</span>
                        <span className="font-bold text-[#16684A] tabular-nums">
                          {formatPrice(totalPrice)} тенге
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 text-[12.5px] text-[#6B756F]">
                      Предоплата защищена SafeService Hub. Инструкция по входу отправлена на
                      номер {guestPhone}.
                    </p>

                    <button
                      type="button"
                      onClick={() => setBookingCode(null)}
                      className="mt-5 w-full rounded-xl border border-[#DCE0DA] py-2.5 text-[14px] font-semibold text-[#14261E] hover:bg-[#F6F6F1]"
                    >
                      Изменить часы
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBook}>
                    <div className="flex items-baseline justify-between border-b border-[#F0F2ED] pb-4">
                      <div>
                        <span className="text-[26px] font-bold text-[#14261E] tabular-nums">
                          {formatPrice(listing.pricePerHour)} тенге
                        </span>
                        <span className="text-[14px] text-[#6B756F]"> / час</span>
                      </div>
                      <span className="text-[12.5px] font-medium text-[#187954]">
                        Защита сделки
                      </span>
                    </div>

                    {/* Date Picker */}
                    <div ref={calendarRef} className="relative mt-5">
                      <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                        Дата аренды
                      </label>
                      <button
                        type="button"
                        onClick={() => setCalendarOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between rounded-xl border border-[#DCE0DA] bg-[#FAFBF8] px-3.5 py-2.5 text-[14px] font-medium text-[#14261E] hover:border-[#16684A]"
                      >
                        <span className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-[#16684A]" />
                          {formatDateRu(selectedDate)}
                        </span>
                        <span className="text-[12px] text-[#6B756F]">Изменить</span>
                      </button>

                      {calendarOpen && (
                        <div className="absolute top-full left-0 z-30 mt-2">
                          <DateCalendarPopover
                            selectedDate={selectedDate}
                            onSelect={setSelectedDate}
                            onClose={() => setCalendarOpen(false)}
                          />
                        </div>
                      )}
                    </div>

                    {/* Hour Slots Grid */}
                    <div className="mt-5">
                      <div className="mb-2 flex items-center justify-between">
                        <label className="flex items-center gap-1.5 text-[13px] font-semibold text-[#14261E]">
                          <Clock className="h-4 w-4 text-[#16684A]" />
                          Выберите свободные часы
                        </label>
                        <span className="text-[12px] text-[#6B756F] tabular-nums">
                          Выбрано: {pluralizeHours(selectedHours.length)}
                        </span>
                      </div>

                      <div className="grid grid-cols-4 gap-2">
                        {ALL_HOURS.map((hour) => {
                          const isAvailable = listing.availableHours.includes(hour);
                          const isSelected = selectedHours.includes(hour);
                          return (
                            <button
                              key={hour}
                              type="button"
                              disabled={!isAvailable}
                              onClick={() => toggleHour(hour)}
                              className={`rounded-xl py-2 text-[13px] font-semibold tabular-nums transition-all ${
                                isSelected
                                  ? 'bg-[#16684A] text-white shadow-xs'
                                  : isAvailable
                                    ? 'border border-[#DCE0DA] bg-white text-[#14261E] hover:border-[#16684A] hover:bg-[#E9F4EE]/50'
                                    : 'cursor-not-allowed border border-[#ECEEE9] bg-[#F4F5F1] text-[#B8BFB9] line-through'
                              }`}
                            >
                              {hour}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Contact inputs */}
                    <div className="mt-5 space-y-3">
                      <input
                        type="text"
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Ваше имя"
                        className="w-full rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 text-[14px] text-[#14261E] placeholder:text-[#8B948E] focus:border-[#16684A] focus:outline-none"
                      />
                      <input
                        type="tel"
                        value={guestPhone}
                        onChange={(e) => setGuestPhone(e.target.value)}
                        placeholder="+7 (7__) ___-__-__"
                        className="w-full rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 text-[14px] text-[#14261E] placeholder:text-[#8B948E] focus:border-[#16684A] focus:outline-none"
                      />
                    </div>

                    {formError && (
                      <p className="mt-3 text-[13px] font-medium text-[#C53945]">{formError}</p>
                    )}

                    {/* Total summary */}
                    <div className="mt-5 flex items-center justify-between rounded-xl bg-[#F6F6F1] px-4 py-3">
                      <span className="text-[14px] text-[#5C6660]">
                        {selectedHours.length > 0
                          ? `${pluralizeHours(selectedHours.length)} × ${formatPrice(listing.pricePerHour)} ₸`
                          : 'Выберите слоты выше'}
                      </span>
                      <span className="text-[18px] font-bold text-[#14261E] tabular-nums">
                        {formatPrice(totalPrice)} тенге
                      </span>
                    </div>

                    <button
                      type="submit"
                      className="mt-4 w-full rounded-xl bg-[#16684A] py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#12553C]"
                    >
                      Забронировать безопасно
                    </button>

                    <p className="mt-3 text-center text-[12px] text-[#6B756F]">
                      Бесплатная отмена за 24 часа до начала аренды
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
