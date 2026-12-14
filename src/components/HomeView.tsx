import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Lock,
  MapPin,
  Scan,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { KAZAKHSTAN_LOCATIONS, SPACE_TYPES, TIME_SLOTS_SEARCH } from '../data/locations';
import { Listing, SpaceTypeId } from '../types';
import { formatDateRu, formatPrice } from '../utils/format';
import DateCalendarPopover from './DateCalendarPopover';

interface HomeViewProps {
  listings: Listing[];
  favorites: string[];
  heroCity: string;
  heroType: SpaceTypeId | '';
  heroDate: string;
  heroTime: string;
  onChangeHeroCity: (city: string) => void;
  onChangeHeroType: (type: SpaceTypeId | '') => void;
  onChangeHeroDate: (date: string) => void;
  onChangeHeroTime: (time: string) => void;
  onSearchSubmit: () => void;
  onOpenListing: (listing: Listing) => void;
  onToggleFavorite: (id: string) => void;
  onQuickCategory: (type: SpaceTypeId) => void;
  onOpenSubmitSpace: () => void;
}

export default function HomeView({
  listings,
  heroCity,
  heroType,
  heroDate,
  heroTime,
  onChangeHeroCity,
  onChangeHeroType,
  onChangeHeroDate,
  onChangeHeroTime,
  onSearchSubmit,
  onOpenListing,
  onQuickCategory,
  onOpenSubmitSpace,
}: HomeViewProps) {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const calendarContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        calendarContainerRef.current &&
        !calendarContainerRef.current.contains(e.target as Node)
      ) {
        setCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const featuredListing = useMemo(() => {
    if (heroCity && heroCity !== 'Все города') {
      const match = listings.find((l) => l.city === heroCity);
      if (match) return match;
    }
    return listings[0];
  }, [listings, heroCity]);

  const previewListings = useMemo(() => {
    const filtered =
      heroCity && heroCity !== 'Все города'
        ? listings.filter((l) => l.city === heroCity)
        : listings;
    return (filtered.length >= 3 ? filtered : listings).slice(0, 3);
  }, [listings, heroCity]);

  const cityDisplayLabel = heroCity === 'Все города' ? 'Казахстане' : heroCity;

  return (
    <main>
      {/* Hero Section */}
      <section className="mx-auto max-w-[1280px] px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-12 lg:pb-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="lg:col-span-6">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full bg-[#E6F2EC] px-4 py-2 text-[13px] font-medium text-[#16684A]">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Ваше время и предоплата под защитой</span>
            </div>

            <h1 className="mb-6 text-[40px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#123528] sm:text-[52px] lg:text-[58px]">
              Ваше дело.
              <br />
              Ваше место.
              <br />
              В нужный час.
            </h1>

            <p className="mb-8 max-w-[470px] text-[16px] leading-[1.6] text-[#5B655F] sm:text-[17px]">
              Кабинеты, студии и рабочие пространства в {cityDisplayLabel} с почасовой арендой,
              понятным расписанием и защищённой предоплатой.
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] font-medium text-[#3E4943]">
              <div className="flex items-center gap-2">
                <Scan className="h-4 w-4 text-[#16684A]" />
                <span>Проверка объявлений</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#16684A]" />
                <span>Только нужные часы</span>
              </div>
            </div>
          </div>

          {/* Right Featured Photo Card */}
          <div className="lg:col-span-6">
            {featuredListing && (
              <div className="group relative h-[340px] overflow-hidden rounded-[28px] border border-[#E2E5DF] bg-[#E8EBE5] shadow-sm sm:h-[410px] lg:h-[440px]">
                <img
                  src={featuredListing.image}
                  alt={featuredListing.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" />

                {/* Top-left floating badge */}
                <div className="absolute top-5 left-5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-2 text-[13px] font-medium text-[#16684A] shadow-sm backdrop-blur-sm">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Почасовая аренда · {featuredListing.city}</span>
                </div>

                {/* Bottom-left white info overlay */}
                <button
                  type="button"
                  onClick={() => onOpenListing(featuredListing)}
                  className="absolute bottom-5 left-5 right-5 max-w-[340px] rounded-[18px] bg-white/96 p-4 text-left shadow-lg backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white sm:p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-[16px] font-bold text-[#14261E] sm:text-[17px]">
                      {featuredListing.shortTitle}
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#16684A]" />
                  </div>
                  <p className="mt-1 truncate text-[13px] text-[#5C6660] tabular-nums">
                    {featuredListing.city} · {featuredListing.address} ·{' '}
                    {formatPrice(featuredListing.pricePerHour)} тенге / час
                  </p>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Hero Search Bar matching Screenshot 2 */}
        <div className="mt-8 lg:mt-10">
          <div className="rounded-[20px] border border-[#E5E7E2] bg-white p-2 shadow-[0_6px_28px_rgba(18,53,40,0.05)]">
            <div className="grid grid-cols-1 divide-y divide-[#ECEEE9] md:grid-cols-[1fr_1.15fr_1fr_0.95fr_auto] md:divide-x md:divide-y-0">
              {/* City Select */}
              <label className="relative flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors hover:bg-[#FAFBF8] md:rounded-l-[14px]">
                <MapPin className="h-[18px] w-[18px] shrink-0 text-[#6F7A74]" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-medium text-[#7C8680]">Город</div>
                  <div className="relative mt-0.5 flex items-center">
                    <select
                      value={heroCity}
                      onChange={(e) => onChangeHeroCity(e.target.value)}
                      className="w-full appearance-none bg-transparent pr-5 text-[15px] font-semibold text-[#14261E] focus:outline-none cursor-pointer"
                      aria-label="Выберите город"
                    >
                      <option value="Все города">Все города</option>
                      {KAZAKHSTAN_LOCATIONS.map((c) => (
                        <option key={c.id} value={c.name}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-[#7C8680]" />
                  </div>
                </div>
              </label>

              {/* Space Type Select */}
              <label className="relative flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors hover:bg-[#FAFBF8]">
                <Building2 className="h-[18px] w-[18px] shrink-0 text-[#6F7A74]" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-medium text-[#7C8680]">Что ищете</div>
                  <div className="relative mt-0.5 flex items-center">
                    <select
                      value={heroType}
                      onChange={(e) => onChangeHeroType(e.target.value as SpaceTypeId | '')}
                      className="w-full appearance-none bg-transparent pr-5 text-[15px] font-semibold text-[#14261E] focus:outline-none cursor-pointer"
                      aria-label="Выберите тип пространства"
                    >
                      <option value="">Любое пространство</option>
                      {SPACE_TYPES.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-[#7C8680]" />
                  </div>
                </div>
              </label>

              {/* Date Picker with Calendar Popover */}
              <div ref={calendarContainerRef} className="relative">
                <button
                  type="button"
                  onClick={() => setCalendarOpen((prev) => !prev)}
                  className="flex h-full w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[#FAFBF8]"
                >
                  <Calendar className="h-[18px] w-[18px] shrink-0 text-[#6F7A74]" />
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium text-[#7C8680]">Дата</div>
                    <div className="mt-0.5 truncate text-[15px] font-semibold text-[#14261E]">
                      {formatDateRu(heroDate)}
                    </div>
                  </div>
                  <ChevronDown className="h-4 w-4 shrink-0 text-[#7C8680]" />
                </button>

                {calendarOpen && (
                  <div className="absolute top-full left-0 z-30 mt-2">
                    <DateCalendarPopover
                      selectedDate={heroDate}
                      onSelect={onChangeHeroDate}
                      onClose={() => setCalendarOpen(false)}
                    />
                  </div>
                )}
              </div>

              {/* Time Select */}
              <label className="relative flex cursor-pointer items-center gap-3 px-4 py-3 transition-colors hover:bg-[#FAFBF8]">
                <Clock className="h-[18px] w-[18px] shrink-0 text-[#6F7A74]" />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-medium text-[#7C8680]">Время</div>
                  <div className="relative mt-0.5 flex items-center">
                    <select
                      value={heroTime}
                      onChange={(e) => onChangeHeroTime(e.target.value)}
                      className="w-full appearance-none bg-transparent pr-5 text-[15px] font-semibold text-[#14261E] tabular-nums focus:outline-none cursor-pointer"
                      aria-label="Выберите время"
                    >
                      {TIME_SLOTS_SEARCH.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-[#7C8680]" />
                  </div>
                </div>
              </label>

              {/* Submit Search Button */}
              <div className="pt-2 md:pt-0 md:pl-2">
                <button
                  type="button"
                  onClick={onSearchSubmit}
                  className="flex h-full w-full items-center justify-center gap-2.5 rounded-[14px] bg-[#16684A] px-8 py-4 text-[15px] font-semibold text-white whitespace-nowrap transition-all duration-200 hover:bg-[#12553C] active:scale-[0.99] md:min-w-[170px]"
                >
                  <Search className="h-4 w-4" />
                  <span>Найти</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Categories + Popular Spaces */}
      <section className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[24px] font-bold tracking-tight text-[#123528] sm:text-[28px]">
              Популярные форматы пространств
            </h2>
            <p className="mt-1 text-[15px] text-[#5C6660]">
              Выбирайте категорию и бронируйте только нужные часы в {cityDisplayLabel}
            </p>
          </div>
          <button
            type="button"
            onClick={onSearchSubmit}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#16684A] hover:text-[#12553C]"
          >
            <span>Открыть весь каталог</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Category quick cards */}
        <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SPACE_TYPES.map((type) => {
            const count = listings.filter((l) => l.type === type.id).length;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => onQuickCategory(type.id as SpaceTypeId)}
                className="group flex flex-col items-start justify-between rounded-[16px] border border-[#E5E7E2] bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#16684A]/40 hover:shadow-sm"
              >
                <span className="text-[15px] font-semibold text-[#14261E] group-hover:text-[#16684A]">
                  {type.label}
                </span>
                <span className="mt-3 text-[12px] font-medium text-[#6B756F] tabular-nums">
                  {count} доступно
                </span>
              </button>
            );
          })}
        </div>

        {/* 3 Preview Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {previewListings.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenListing(item)}
              className="group cursor-pointer overflow-hidden rounded-[20px] border border-[#E5E7E2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative h-[200px] overflow-hidden bg-[#ECEEE9]">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {item.verified && (
                  <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[12px] font-medium text-[#16684A] shadow-xs">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>Фото проверены</span>
                  </div>
                )}
              </div>
              <div className="p-5">
                <div className="text-[12px] font-medium text-[#6B756F]">{item.typeLabel}</div>
                <h3 className="mt-1 text-[18px] font-bold text-[#14261E] group-hover:text-[#16684A]">
                  {item.title}
                </h3>
                <div className="mt-2 flex items-center gap-1.5 text-[13px] text-[#5C6660]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7C8680]" />
                  <span className="truncate">
                    {item.city} · {item.district}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F0F2ED] pt-3.5">
                  <div>
                    <span className="text-[19px] font-bold text-[#14261E] tabular-nums">
                      {formatPrice(item.pricePerHour)} тенге
                    </span>
                    <span className="text-[12px] text-[#6B756F]"> / час</span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#E9F4EE] px-3 py-1.5 text-[12px] font-semibold text-[#16684A]">
                    Подробнее
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        className="mx-auto max-w-[1280px] border-t border-[#E5E7E2] px-4 py-14 sm:px-6 lg:px-8"
      >
        <div className="mb-8 max-w-[560px]">
          <h2 className="text-[26px] font-bold tracking-tight text-[#123528] sm:text-[30px]">
            Как устроена почасовая аренда
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#5C6660]">
            Без долгосрочных договоров и переплат за целый день — бронируйте ровно те часы,
            которые нужны для работы или приёма клиентов.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-[20px] border border-[#E5E7E2] bg-white p-6">
            <div className="mb-4 text-[13px] font-bold text-[#16684A] tabular-nums">01. Поиск</div>
            <h3 className="text-[18px] font-bold text-[#14261E]">Выберите город и фильтры</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#5C6660]">
              Укажите район, бюджет в тенге, наличие дневного света, оборудования или шаговой
              доступности от метро.
            </p>
          </div>
          <div className="rounded-[20px] border border-[#E5E7E2] bg-white p-6">
            <div className="mb-4 text-[13px] font-bold text-[#16684A] tabular-nums">02. Слот</div>
            <h3 className="text-[18px] font-bold text-[#14261E]">Отметьте нужные часы</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#5C6660]">
              В карточке каждого пространства видно свободное расписание на день и точная
              стоимость выбранного интервала.
            </p>
          </div>
          <div className="rounded-[20px] border border-[#E5E7E2] bg-white p-6">
            <div className="mb-4 text-[13px] font-bold text-[#16684A] tabular-nums">03. Доступ</div>
            <h3 className="text-[18px] font-bold text-[#14261E]">Приходите к своему времени</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-[#5C6660]">
              Пространство будет готово и убрано к вашему визиту, а код доступа или встреча на
              ресепшн придут сразу после брони.
            </p>
          </div>
        </div>
      </section>

      {/* Safe Deal Section */}
      <section id="safe-deal" className="mx-auto max-w-[1280px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] border border-[#D8E7DF] bg-[#EBF5F0] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 text-[13px] font-semibold text-[#16684A]">
              <Lock className="h-4 w-4" />
              <span>Безопасная сделка SafeService Hub</span>
            </div>
            <h2 className="text-[26px] font-bold leading-tight tracking-tight text-[#123528] sm:text-[32px]">
              Предоплата замораживается до вашего визита
            </h2>
            <p className="mt-3 max-w-[580px] text-[15px] leading-relaxed text-[#3D5248]">
              Владелец площадки получает оплату только после того, как вы зашли в кабинет и
              убедились, что пространство полностью соответствует описанию и фотографиям.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onSearchSubmit}
                className="rounded-xl bg-[#16684A] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#12553C]"
              >
                Выбрать пространство
              </button>
              <button
                type="button"
                onClick={onOpenSubmitSpace}
                className="rounded-xl border border-[#C6DDD1] bg-white px-6 py-3 text-[14px] font-semibold text-[#16684A] transition-colors hover:bg-[#F7FBF9]"
              >
                Сдать своё пространство
              </button>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-xs">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16684A]" />
              <div>
                <div className="text-[14px] font-bold text-[#14261E]">Проверенные фотографии</div>
                <div className="text-[13px] text-[#5C6660]">
                  Соответствие площади, освещения и оснащения реальному кабинету.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-xs">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16684A]" />
              <div>
                <div className="text-[14px] font-bold text-[#14261E]">Бесплатная отмена за 24 часа</div>
                <div className="text-[13px] text-[#5C6660]">
                  Если планы изменились, сумма возвращается на карту без комиссий.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
