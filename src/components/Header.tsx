import { Heart, Menu, ShieldCheck, User, X } from 'lucide-react';
import { useState } from 'react';
import { AppPage } from '../types';

interface HeaderProps {
  currentPage: AppPage;
  favoritesCount: number;
  userEmail: string | null;
  onNavigateHome: () => void;
  onNavigateCatalog: (options?: { onlyFavorites?: boolean }) => void;
  onScrollToSection: (sectionId: string) => void;
  onOpenSubmitSpace: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export default function Header({
  currentPage,
  favoritesCount,
  userEmail,
  onNavigateHome,
  onNavigateCatalog,
  onScrollToSection,
  onOpenSubmitSpace,
  onOpenAuth,
  onLogout,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E7E9E4] bg-[#F6F6F1]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand mark matching screenshot */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex shrink-0 items-center gap-3 text-left transition-opacity hover:opacity-90"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-[#16684A] text-white shadow-xs">
            <ShieldCheck className="h-5 w-5 stroke-[2]" />
          </span>
          <span className="flex flex-col">
            <span className="text-[17px] font-semibold leading-tight tracking-tight text-[#14261E] whitespace-nowrap">
              SafeService Hub
            </span>
            <span className="mt-0.5 text-[9px] font-semibold tracking-[0.09em] text-[#6B756F] uppercase whitespace-nowrap">
              Пространство для вашего дела
            </span>
          </span>
        </button>

        {/* Center Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Основная навигация">
          <button
            type="button"
            onClick={() => onNavigateCatalog()}
            className={`text-[14px] font-medium whitespace-nowrap transition-colors ${
              currentPage === 'catalog'
                ? 'text-[#16684A] underline decoration-[#16684A]/50 underline-offset-8'
                : 'text-[#3B4640] hover:text-[#16684A]'
            }`}
          >
            Пространства
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('how-it-works')}
            className="text-[14px] font-medium text-[#3B4640] whitespace-nowrap transition-colors hover:text-[#16684A]"
          >
            Как это работает
          </button>
          <button
            type="button"
            onClick={() => onScrollToSection('safe-deal')}
            className="text-[14px] font-medium text-[#3B4640] whitespace-nowrap transition-colors hover:text-[#16684A]"
          >
            Безопасная сделка
          </button>
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex shrink-0">
          {favoritesCount > 0 && (
            <button
              type="button"
              onClick={() => onNavigateCatalog({ onlyFavorites: true })}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-medium text-[#3B4640] transition-colors hover:bg-[#ECEEE9] hover:text-[#16684A]"
              title="Перейти в избранное"
            >
              <Heart className="h-4 w-4 fill-[#D94E5A] text-[#D94E5A]" />
              <span className="tabular-nums">{favoritesCount}</span>
            </button>
          )}

          {userEmail ? (
            <div className="flex items-center gap-2 rounded-xl border border-[#DCE0DA] bg-white px-3 py-1.5 text-[13px] text-[#28362F]">
              <User className="h-3.5 w-3.5 text-[#16684A]" />
              <span className="max-w-[120px] truncate font-medium">{userEmail}</span>
              <button
                type="button"
                onClick={onLogout}
                className="ml-1 text-xs text-[#707A74] hover:text-[#14261E]"
              >
                Выйти
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="px-3 py-2 text-[14px] font-medium text-[#28362F] whitespace-nowrap transition-colors hover:text-[#16684A]"
            >
              Войти
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSubmitSpace}
            className="rounded-xl bg-[#E7F3ED] px-5 py-2.5 text-[14px] font-semibold text-[#16684A] whitespace-nowrap transition-colors hover:bg-[#D7ECE1]"
          >
            Сдать пространство
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="flex items-center gap-2 md:hidden">
          {favoritesCount > 0 && (
            <button
              type="button"
              onClick={() => onNavigateCatalog({ onlyFavorites: true })}
              className="inline-flex h-10 items-center gap-1 rounded-xl bg-white px-2.5 text-xs font-semibold text-[#28362F] border border-[#E5E7E2]"
              aria-label="Избранное"
            >
              <Heart className="h-4 w-4 fill-[#D94E5A] text-[#D94E5A]" />
              <span className="tabular-nums">{favoritesCount}</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7E2] bg-white text-[#14261E]"
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E7E9E4] bg-[#F6F6F1] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateCatalog();
              }}
              className="rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-[#14261E] hover:bg-white"
            >
              Пространства
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToSection('how-it-works');
              }}
              className="rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-[#14261E] hover:bg-white"
            >
              Как это работает
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onScrollToSection('safe-deal');
              }}
              className="rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-[#14261E] hover:bg-white"
            >
              Безопасная сделка
            </button>
            <div className="mt-2 flex flex-col gap-2 border-t border-[#E5E7E2] pt-3">
              {userEmail ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout();
                  }}
                  className="rounded-xl border border-[#DCE0DA] bg-white px-4 py-2.5 text-sm font-medium text-[#28362F]"
                >
                  Выйти ({userEmail})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAuth();
                  }}
                  className="rounded-xl border border-[#DCE0DA] bg-white px-4 py-2.5 text-sm font-medium text-[#28362F]"
                >
                  Войти
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSubmitSpace();
                }}
                className="rounded-xl bg-[#16684A] px-4 py-2.5 text-sm font-semibold text-white"
              >
                Сдать пространство
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
