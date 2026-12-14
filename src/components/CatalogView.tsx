import {
  Check,
  ChevronDown,
  Heart,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { getDistrictsByCity, KAZAKHSTAN_LOCATIONS, SPACE_TYPES } from '../data/locations';
import { Listing, SearchFilters, SortOption, SpaceTypeId } from '../types';
import { formatDateRu, pluralizeSpaces } from '../utils/format';
import ListingCard from './ListingCard';

interface CatalogViewProps {
  listings: Listing[];
  filters: SearchFilters;
  sortBy: SortOption;
  favorites: string[];
  maxSliderPrice: number;
  onChangeFilters: (updater: (prev: SearchFilters) => SearchFilters) => void;
  onResetFilters: () => void;
  onChangeSort: (sort: SortOption) => void;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (listing: Listing) => void;
}

interface CustomCheckboxProps {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}

function FilterCheckbox({ checked, onChange, label, count }: CustomCheckboxProps) {
  return (
    <button
      type="button"
      onClick={onChange}
      role="checkbox"
      aria-checked={checked}
      className="group flex w-full items-center justify-between gap-2 py-1.5 text-left"
    >
      <span className="flex items-center gap-2.5 min-w-0">
        <span
          className={`flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-[5px] border transition-colors ${
            checked
              ? 'border-[#16684A] bg-[#16684A] text-white'
              : 'border-[#CFD4CE] bg-white group-hover:border-[#16684A]/60'
          }`}
        >
          {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
        </span>
        <span
          className={`truncate text-[14px] transition-colors ${
            checked ? 'font-medium text-[#14261E]' : 'text-[#3B4640] group-hover:text-[#14261E]'
          }`}
        >
          {label}
        </span>
      </span>
      {typeof count === 'number' && (
        <span className="shrink-0 text-[13px] font-medium text-[#7B847E] tabular-nums">
          {count}
        </span>
      )}
    </button>
  );
}

export default function CatalogView({
  listings,
  filters,
  sortBy,
  favorites,
  maxSliderPrice,
  onChangeFilters,
  onResetFilters,
  onChangeSort,
  onToggleFavorite,
  onOpenDetail,
}: CatalogViewProps) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const districts = useMemo(() => {
    if (!filters.city || filters.city === 'Все города') return [];
    return getDistrictsByCity(filters.city);
  }, [filters.city]);

  // Filter matching helper (allows computing dynamic type counts without the type filter itself)
  const matchesNonTypeFilters = (item: Listing, f: SearchFilters) => {
    if (item.pricePerHour < f.priceMin || item.pricePerHour > f.priceMax) return false;
    if (f.city && f.city !== 'Все города' && item.city !== f.city) return false;
    if (f.district && item.district !== f.district) return false;
    if (f.nearMetroOnly && (!item.nearMetro || item.walkMinutes > 10)) return false;
    if (f.daylight && !item.daylight) return false;
    if (f.proLight && !item.proLight) return false;
    if (f.wifi && !item.wifi) return false;
    if (f.onlyFavorites && !favorites.includes(item.id)) return false;
    if (f.locationQuery.trim()) {
      const q = f.locationQuery.trim().toLowerCase();
      const hay = `${item.city} ${item.district} ${item.metroOrLandmark} ${item.address} ${item.title}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  };

  // Listings after all non-type filters (used for dynamic type counters)
  const baseForCounts = useMemo(
    () => listings.filter((item) => matchesNonTypeFilters(item, filters)),
    [listings, filters, favorites]
  );

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {
      all: baseForCounts.length,
    };
    for (const t of SPACE_TYPES) {
      counts[t.id] = baseForCounts.filter((item) => item.type === t.id).length;
    }
    return counts;
  }, [baseForCounts]);

  // Final filtered & sorted listings
  const filteredListings = useMemo(() => {
    const result = baseForCounts.filter((item) => {
      if (filters.types.length > 0 && !filters.types.includes(item.type)) return false;
      return true;
    });

    if (sortBy === 'price_asc') {
      return [...result].sort((a, b) => a.pricePerHour - b.pricePerHour);
    }
    if (sortBy === 'price_desc') {
      return [...result].sort((a, b) => b.pricePerHour - a.pricePerHour);
    }
    // recommended: prioritize city/time match, featured, rating
    return [...result].sort((a, b) => {
      if (a.featured !== b.featured) return a.featured ? -1 : 1;
      return b.rating - a.rating;
    });
  }, [baseForCounts, filters.types, sortBy]);

  const hasActiveFilters =
    filters.types.length > 0 ||
    filters.priceMin > 0 ||
    filters.priceMax < maxSliderPrice ||
    (filters.city !== '' && filters.city !== 'Все города') ||
    filters.district !== '' ||
    filters.locationQuery.trim() !== '' ||
    filters.nearMetroOnly ||
    filters.daylight ||
    filters.proLight ||
    filters.wifi ||
    filters.onlyFavorites;

  const toggleType = (typeId: SpaceTypeId) => {
    onChangeFilters((prev) => {
      const exists = prev.types.includes(typeId);
      const nextTypes = exists
        ? prev.types.filter((t) => t !== typeId)
        : [...prev.types, typeId];
      return { ...prev, types: nextTypes };
    });
  };

  const handleMinInputChange = (raw: string) => {
    const parsed = raw === '' ? 0 : Math.max(0, parseInt(raw.replace(/\D/g, ''), 10) || 0);
    onChangeFilters((prev) => ({
      ...prev,
      priceMin: Math.min(parsed, prev.priceMax),
    }));
  };

  const handleMaxInputChange = (raw: string) => {
    const parsed =
      raw === '' ? maxSliderPrice : Math.min(maxSliderPrice, parseInt(raw.replace(/\D/g, ''), 10) || 0);
    onChangeFilters((prev) => ({
      ...prev,
      priceMax: Math.max(parsed, prev.priceMin),
    }));
  };

  const minPercent = Math.round((filters.priceMin / maxSliderPrice) * 100);
  const maxPercent = Math.round((filters.priceMax / maxSliderPrice) * 100);

  const sidebarContent = (
    <div className="space-y-7">
      {/* Section 1: Space Type */}
      <div>
        <h2 className="mb-3 text-[15px] font-bold text-[#14261E]">Тип пространства</h2>
        <div className="space-y-1">
          <FilterCheckbox
            checked={filters.types.length === 0}
            onChange={() => onChangeFilters((prev) => ({ ...prev, types: [] }))}
            label="Все типы"
            count={typeCounts.all}
          />
          {SPACE_TYPES.map((type) => (
            <FilterCheckbox
              key={type.id}
              checked={filters.types.includes(type.id as SpaceTypeId)}
              onChange={() => toggleType(type.id as SpaceTypeId)}
              label={type.label}
              count={typeCounts[type.id] ?? 0}
            />
          ))}
        </div>
      </div>

      {/* Section 2: Price per hour */}
      <div>
        <h2 className="mb-3 text-[15px] font-bold text-[#14261E]">Цена за час, тенге</h2>
        <div className="grid grid-cols-2 gap-2.5">
          <label className="flex items-center gap-1.5 rounded-xl border border-[#DCE0DA] bg-white px-3 py-2 focus-within:border-[#16684A]">
            <span className="text-[13px] text-[#7B847E]">от</span>
            <input
              type="text"
              inputMode="numeric"
              value={filters.priceMin}
              onChange={(e) => handleMinInputChange(e.target.value)}
              className="w-full bg-transparent text-[14px] font-medium text-[#14261E] tabular-nums focus:outline-none"
              aria-label="Минимальная цена за час"
            />
          </label>
          <label className="flex items-center gap-1.5 rounded-xl border border-[#DCE0DA] bg-white px-3 py-2 focus-within:border-[#16684A]">
            <span className="text-[13px] text-[#7B847E]">до</span>
            <input
              type="text"
              inputMode="numeric"
              value={filters.priceMax}
              onChange={(e) => handleMaxInputChange(e.target.value)}
              className="w-full bg-transparent text-[14px] font-medium text-[#14261E] tabular-nums focus:outline-none"
              aria-label="Максимальная цена за час"
            />
          </label>
        </div>

        {/* Synchronized Dual-Range Slider */}
        <div className="relative mt-5 mb-2 flex h-5 items-center">
          <div className="h-[3px] w-full rounded-full bg-[#DCE0DA]" />
          <div
            className="absolute h-[3px] rounded-full bg-[#16684A]"
            style={{
              left: `${minPercent}%`,
              right: `${100 - maxPercent}%`,
            }}
          />
          <input
            type="range"
            min={0}
            max={maxSliderPrice}
            step={500}
            value={filters.priceMin}
            onChange={(e) => {
              const val = Number(e.target.value);
              onChangeFilters((prev) => ({
                ...prev,
                priceMin: Math.min(val, prev.priceMax - 500),
              }));
            }}
            style={{ zIndex: filters.priceMin > maxSliderPrice - 1500 ? 4 : 3 }}
            className="dual-range-input absolute inset-0 w-full"
            aria-label="Ползунок минимальной цены"
          />
          <input
            type="range"
            min={0}
            max={maxSliderPrice}
            step={500}
            value={filters.priceMax}
            onChange={(e) => {
              const val = Number(e.target.value);
              onChangeFilters((prev) => ({
                ...prev,
                priceMax: Math.max(val, prev.priceMin + 500),
              }));
            }}
            style={{ zIndex: 3 }}
            className="dual-range-input absolute inset-0 w-full"
            aria-label="Ползунок максимальной цены"
          />
        </div>
      </div>

      {/* Section 3: Location (City, District, Search, Metro) */}
      <div>
        <h2 className="mb-3 text-[15px] font-bold text-[#14261E]">Расположение</h2>

        <div className="space-y-2.5">
          {/* City */}
          <div className="relative">
            <select
              value={filters.city}
              onChange={(e) =>
                onChangeFilters((prev) => ({
                  ...prev,
                  city: e.target.value,
                  district: '',
                }))
              }
              className="w-full appearance-none rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 pr-9 text-[14px] font-medium text-[#14261E] focus:border-[#16684A] focus:outline-none cursor-pointer"
              aria-label="Город"
            >
              <option value="Все города">Все города Казахстана</option>
              {KAZAKHSTAN_LOCATIONS.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6F7A74]" />
          </div>

          {/* District (depends on chosen city) */}
          <div className="relative">
            <select
              value={filters.district}
              disabled={!filters.city || filters.city === 'Все города'}
              onChange={(e) =>
                onChangeFilters((prev) => ({
                  ...prev,
                  district: e.target.value,
                }))
              }
              className="w-full appearance-none rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 pr-9 text-[14px] text-[#14261E] disabled:cursor-not-allowed disabled:bg-[#F1F2EE] disabled:text-[#8E9690] focus:border-[#16684A] focus:outline-none cursor-pointer"
              aria-label="Район"
            >
              <option value="">
                {filters.city && filters.city !== 'Все города'
                  ? 'Все районы'
                  : 'Сначала выберите город'}
              </option>
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6F7A74]" />
          </div>

          {/* Metro or district text search */}
          <label className="flex items-center gap-2 rounded-xl border border-[#DCE0DA] bg-white px-3 py-2.5 focus-within:border-[#16684A]">
            <Search className="h-4 w-4 shrink-0 text-[#86908A]" />
            <input
              type="text"
              value={filters.locationQuery}
              onChange={(e) =>
                onChangeFilters((prev) => ({ ...prev, locationQuery: e.target.value }))
              }
              placeholder="Метро или район"
              className="w-full bg-transparent text-[14px] text-[#14261E] placeholder:text-[#8B948E] focus:outline-none"
            />
            {filters.locationQuery && (
              <button
                type="button"
                onClick={() => onChangeFilters((prev) => ({ ...prev, locationQuery: '' }))}
                className="text-[#8B948E] hover:text-[#14261E]"
                aria-label="Очистить поиск по адресу"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </label>

          <div className="pt-1">
            <FilterCheckbox
              checked={filters.nearMetroOnly}
              onChange={() =>
                onChangeFilters((prev) => ({ ...prev, nearMetroOnly: !prev.nearMetroOnly }))
              }
              label="До 10 минут от метро"
            />
          </div>
        </div>
      </div>

      {/* Section 4: Amenities */}
      <div>
        <h2 className="mb-3 text-[15px] font-bold text-[#14261E]">Что важно для работы</h2>
        <div className="space-y-1">
          <FilterCheckbox
            checked={filters.daylight}
            onChange={() => onChangeFilters((prev) => ({ ...prev, daylight: !prev.daylight }))}
            label="Дневной свет"
          />
          <FilterCheckbox
            checked={filters.proLight}
            onChange={() => onChangeFilters((prev) => ({ ...prev, proLight: !prev.proLight }))}
            label="Профессиональный свет"
          />
          <FilterCheckbox
            checked={filters.wifi}
            onChange={() => onChangeFilters((prev) => ({ ...prev, wifi: !prev.wifi }))}
            label="Wi-Fi"
          />
        </div>
      </div>

      {/* Reset Filters */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={onResetFilters}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE0DA] bg-white px-4 py-2.5 text-[13px] font-semibold text-[#3B4640] transition-colors hover:border-[#16684A]/40 hover:text-[#16684A]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Сбросить фильтры</span>
        </button>
      )}
    </div>
  );

  return (
    <main className="mx-auto max-w-[1280px] px-4 pt-6 pb-16 sm:px-6 lg:px-8">
      {/* Top Catalog Header Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7E2] pb-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="text-[13.5px] text-[#6B756F]">
            Демонстрационные объявления · цены за час
          </span>
          <span className="text-[#CFD4CE]">·</span>
          <span className="text-[13.5px] font-semibold text-[#14261E] tabular-nums">
            Найдено: {pluralizeSpaces(filteredListings.length)}
          </span>
          {filters.selectedDate && (
            <>
              <span className="text-[#CFD4CE]">·</span>
              <span className="text-[13px] font-medium text-[#16684A]">
                {formatDateRu(filters.selectedDate)}
                {filters.selectedTime && filters.selectedTime !== 'Любое время'
                  ? `, ${filters.selectedTime}`
                  : ''}
              </span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          {/* Mobile filter trigger */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#14261E] lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#16684A]" />
            <span>Фильтры</span>
          </button>

          {/* Favorites toggle */}
          <button
            type="button"
            onClick={() =>
              onChangeFilters((prev) => ({ ...prev, onlyFavorites: !prev.onlyFavorites }))
            }
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-[13px] font-medium transition-colors ${
              filters.onlyFavorites
                ? 'border-[#D94E5A]/40 bg-[#FDF1F2] text-[#B8323E]'
                : 'border-[#DCE0DA] bg-white text-[#3B4640] hover:border-[#16684A]/40'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${
                filters.onlyFavorites ? 'fill-[#D94E5A] text-[#D94E5A]' : 'text-[#6B756F]'
              }`}
            />
            <span className="hidden sm:inline">Избранное</span>
            <span className="tabular-nums">({favorites.length})</span>
          </button>

          {/* Sort dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value as SortOption)}
              className="appearance-none rounded-xl border border-transparent bg-transparent py-2 pr-7 pl-2 text-[14px] font-medium text-[#14261E] hover:bg-white focus:border-[#DCE0DA] focus:bg-white focus:outline-none cursor-pointer"
              aria-label="Сортировка"
            >
              <option value="recommended">Сначала подходящие</option>
              <option value="price_asc">Сначала дешевле</option>
              <option value="price_desc">Сначала дороже</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-1.5 h-4 w-4 -translate-y-1/2 text-[#4A544E]" />
          </div>
        </div>
      </div>

      {/* Main Split Layout: Sidebar + Cards Grid */}
      <div className="flex items-start gap-8 lg:gap-10">
        {/* Desktop Sidebar */}
        <aside className="hidden w-[265px] shrink-0 lg:block">{sidebarContent}</aside>

        {/* Cards Grid or Empty State */}
        <section className="min-w-0 flex-1">
          {filteredListings.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  isFavorite={favorites.includes(listing.id)}
                  onToggleFavorite={onToggleFavorite}
                  onOpenDetail={onOpenDetail}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-[24px] border border-[#E5E7E2] bg-white px-6 py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F4EE] text-[#16684A]">
                <SearchX className="h-7 w-7" />
              </div>
              <h3 className="text-[20px] font-bold text-[#14261E]">Ничего не найдено</h3>
              <p className="mt-2 max-w-[400px] text-[14.5px] leading-relaxed text-[#5C6660]">
                По выбранным параметрам сейчас нет свободных пространств. Попробуйте изменить
                диапазон цены, выбрать другой район или сбросить фильтры.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#16684A] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#12553C]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Сбросить фильтры</span>
              </button>
            </div>
          )}
        </section>
      </div>

      {/* Mobile Filters Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs lg:hidden">
          <div className="flex h-full w-full max-w-[340px] flex-col bg-[#F6F6F1] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E7E2] bg-white px-5 py-4">
              <span className="text-[16px] font-bold text-[#14261E]">Фильтры</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#4A544E] hover:bg-[#F1F2EE]"
                aria-label="Закрыть фильтры"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{sidebarContent}</div>
            <div className="border-t border-[#E5E7E2] bg-white p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full rounded-xl bg-[#16684A] py-3 text-[14px] font-semibold text-white"
              >
                Показать {pluralizeSpaces(filteredListings.length)}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
