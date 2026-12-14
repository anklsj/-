import { useEffect, useMemo, useState } from 'react';
import AuthModal from './components/AuthModal';
import CatalogView from './components/CatalogView';
import Footer from './components/Footer';
import Header from './components/Header';
import HomeView from './components/HomeView';
import SpaceDetailModal from './components/SpaceDetailModal';
import SubmitSpaceModal from './components/SubmitSpaceModal';
import { INITIAL_LISTINGS } from './data/listings';
import { AppPage, Listing, SearchFilters, SortOption, SpaceTypeId } from './types';
import { getTodayIso } from './utils/format';

const STORAGE_KEYS = {
  favorites: 'ssh_favorites_v1',
  customListings: 'ssh_custom_listings_v1',
  user: 'ssh_user_v1',
};

export default function App() {
  // User-submitted listings persisted locally
  const [customListings, setCustomListings] = useState<Listing[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.customListings);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const listings = useMemo<Listing[]>(
    () => [...customListings, ...(INITIAL_LISTINGS as Listing[])],
    [customListings]
  );

  const maxSliderPrice = useMemo(() => {
    const highest = Math.max(15000, ...listings.map((l) => l.pricePerHour));
    return Math.ceil(highest / 1000) * 1000;
  }, [listings]);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.favorites);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.user);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customListings, JSON.stringify(customListings));
    } catch {
      // ignore storage errors
    }
  }, [customListings]);

  useEffect(() => {
    try {
      if (userEmail) localStorage.setItem(STORAGE_KEYS.user, userEmail);
      else localStorage.removeItem(STORAGE_KEYS.user);
    } catch {
      // ignore storage errors
    }
  }, [userEmail]);

  const [currentPage, setCurrentPage] = useState<AppPage>('home');

  // Home Hero Search Bar state (defaults match screenshot)
  const [heroCity, setHeroCity] = useState<string>('Алматы');
  const [heroType, setHeroType] = useState<SpaceTypeId | ''>('');
  const [heroDate, setHeroDate] = useState<string>(getTodayIso);
  const [heroTime, setHeroTime] = useState<string>('12:00 — 14:00');

  // Catalog Filters state
  const [filters, setFilters] = useState<SearchFilters>({
    types: [],
    priceMin: 0,
    priceMax: 15000,
    city: 'Все города',
    district: '',
    locationQuery: '',
    nearMetroOnly: false,
    daylight: false,
    proLight: false,
    wifi: false,
    onlyFavorites: false,
    selectedDate: '',
    selectedTime: '',
  });

  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [activeListing, setActiveListing] = useState<Listing | null>(null);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleHeroSearchSubmit = () => {
    setFilters((prev) => ({
      ...prev,
      city: heroCity || 'Все города',
      district: '',
      types: heroType ? [heroType] : [],
      priceMin: 0,
      priceMax: maxSliderPrice,
      onlyFavorites: false,
      selectedDate: heroDate,
      selectedTime: heroTime,
    }));
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateCatalog = (options?: { onlyFavorites?: boolean; city?: string }) => {
    if (options?.onlyFavorites) {
      setFilters((prev) => ({
        ...prev,
        city: 'Все города',
        district: '',
        types: [],
        onlyFavorites: true,
      }));
    } else if (options?.city) {
      setFilters((prev) => ({
        ...prev,
        city: options.city!,
        district: '',
        onlyFavorites: false,
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        onlyFavorites: false,
      }));
    }
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickCategory = (type: SpaceTypeId) => {
    setFilters((prev) => ({
      ...prev,
      types: [type],
      city: heroCity || 'Все города',
      district: '',
      onlyFavorites: false,
      priceMin: 0,
      priceMax: maxSliderPrice,
    }));
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setFilters({
      types: [],
      priceMin: 0,
      priceMax: maxSliderPrice,
      city: 'Все города',
      district: '',
      locationQuery: '',
      nearMetroOnly: false,
      daylight: false,
      proLight: false,
      wifi: false,
      onlyFavorites: false,
      selectedDate: '',
      selectedTime: '',
    });
  };

  const handleScrollToSection = (sectionId: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddListing = (newListing: Listing) => {
    setCustomListings((prev) => [newListing, ...prev]);
    setFilters({
      types: [],
      priceMin: 0,
      priceMax: Math.max(maxSliderPrice, newListing.pricePerHour),
      city: newListing.city,
      district: '',
      locationQuery: '',
      nearMetroOnly: false,
      daylight: false,
      proLight: false,
      wifi: false,
      onlyFavorites: false,
      selectedDate: '',
      selectedTime: '',
    });
    setCurrentPage('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F6F1] text-[#14261E]">
      <Header
        currentPage={currentPage}
        favoritesCount={favorites.length}
        userEmail={userEmail}
        onNavigateHome={() => {
          setCurrentPage('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateCatalog={handleNavigateCatalog}
        onScrollToSection={handleScrollToSection}
        onOpenSubmitSpace={() => setSubmitOpen(true)}
        onOpenAuth={() => setAuthOpen(true)}
        onLogout={() => setUserEmail(null)}
      />

      <div className="flex-1">
        {currentPage === 'home' ? (
          <HomeView
            listings={listings}
            favorites={favorites}
            heroCity={heroCity}
            heroType={heroType}
            heroDate={heroDate}
            heroTime={heroTime}
            onChangeHeroCity={setHeroCity}
            onChangeHeroType={setHeroType}
            onChangeHeroDate={setHeroDate}
            onChangeHeroTime={setHeroTime}
            onSearchSubmit={handleHeroSearchSubmit}
            onOpenListing={(item) => setActiveListing(item)}
            onToggleFavorite={toggleFavorite}
            onQuickCategory={handleQuickCategory}
            onOpenSubmitSpace={() => setSubmitOpen(true)}
          />
        ) : (
          <CatalogView
            listings={listings}
            filters={filters}
            sortBy={sortBy}
            favorites={favorites}
            maxSliderPrice={maxSliderPrice}
            onChangeFilters={setFilters}
            onResetFilters={handleResetFilters}
            onChangeSort={setSortBy}
            onToggleFavorite={toggleFavorite}
            onOpenDetail={(item) => setActiveListing(item)}
          />
        )}
      </div>

      <Footer
        onSelectCity={(city) => handleNavigateCatalog({ city })}
        onNavigateHome={() => {
          setCurrentPage('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateCatalog={() => handleNavigateCatalog()}
        onOpenSubmitSpace={() => setSubmitOpen(true)}
      />

      {activeListing && (
        <SpaceDetailModal
          listing={activeListing}
          isFavorite={favorites.includes(activeListing.id)}
          initialDate={filters.selectedDate || heroDate}
          onToggleFavorite={toggleFavorite}
          onClose={() => setActiveListing(null)}
        />
      )}

      {submitOpen && (
        <SubmitSpaceModal
          onClose={() => setSubmitOpen(false)}
          onAddListing={handleAddListing}
        />
      )}

      {authOpen && (
        <AuthModal onClose={() => setAuthOpen(false)} onLogin={(user) => setUserEmail(user)} />
      )}
    </div>
  );
}
