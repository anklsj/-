import { ArrowUpRight, Heart, MapPin, ShieldCheck } from 'lucide-react';
import { Listing } from '../types';
import { formatPrice } from '../utils/format';

interface ListingCardProps {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenDetail: (listing: Listing) => void;
}

export default function ListingCard({
  listing,
  isFavorite,
  onToggleFavorite,
  onOpenDetail,
}: ListingCardProps) {
  const locationLine = listing.nearMetro
    ? `${listing.metroOrLandmark} · ${listing.walkMinutes} мин пешком`
    : `${listing.city}, ${listing.district} · ${listing.metroOrLandmark}`;

  return (
    <article
      onClick={() => onOpenDetail(listing)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-[22px] border border-[#E5E7E2] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(18,53,40,0.08)]"
    >
      {/* Photo container */}
      <div className="relative h-[220px] overflow-hidden bg-[#EAECE6]">
        <img
          src={listing.image}
          alt={listing.title}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />

        {/* Verified badge */}
        {listing.verified && (
          <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-medium text-[#16684A] shadow-xs backdrop-blur-xs">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Фото проверены</span>
          </div>
        )}

        {/* Favorite Heart button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(listing.id);
          }}
          aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          aria-pressed={isFavorite}
          className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-xs backdrop-blur-xs transition-transform duration-150 hover:scale-105 active:scale-95"
        >
          <Heart
            className={`h-[18px] w-[18px] transition-colors ${
              isFavorite
                ? 'fill-[#D94E5A] text-[#D94E5A]'
                : 'text-[#4A544E] hover:text-[#16684A]'
            }`}
          />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="text-[12.5px] font-medium text-[#6B756F]">{listing.typeLabel}</div>

        <h3 className="mt-1 text-[20px] font-bold leading-snug text-[#14261E] transition-colors group-hover:text-[#16684A]">
          {listing.title}
        </h3>

        <div className="mt-2 flex items-center gap-1.5 text-[13px] text-[#5C6660]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#7C8680]" />
          <span className="truncate">{locationLine}</span>
        </div>

        <div className="mt-1 truncate text-[13px] text-[#6B756F]">{listing.specs}</div>

        {/* Footer price + action */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-[23px] font-bold leading-none tracking-tight text-[#14261E] tabular-nums">
                {formatPrice(listing.pricePerHour)} тенге
              </span>
              <span className="text-[13px] text-[#6B756F]">/ час</span>
            </div>
            <div className="mt-1.5 text-[13px] font-medium text-[#187954] tabular-nums">
              Свободно {listing.availableRange}
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetail(listing);
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-[10px] bg-[#E9F4EE] px-4 py-2 text-[13px] font-semibold text-[#16684A] whitespace-nowrap transition-colors hover:bg-[#D7ECE1]"
          >
            <span>Подробнее</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
