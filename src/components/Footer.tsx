import { ShieldCheck } from 'lucide-react';
import { KAZAKHSTAN_LOCATIONS } from '../data/locations';

interface FooterProps {
  onSelectCity: (city: string) => void;
  onNavigateHome: () => void;
  onNavigateCatalog: () => void;
  onOpenSubmitSpace: () => void;
}

export default function Footer({
  onSelectCity,
  onNavigateHome,
  onNavigateCatalog,
  onOpenSubmitSpace,
}: FooterProps) {
  return (
    <footer className="border-t border-[#E5E7E2] bg-white">
      <div className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16684A] text-white">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <span className="text-[16px] font-bold text-[#14261E]">SafeService Hub</span>
            </button>
            <p className="mt-3 max-w-[340px] text-[13.5px] leading-relaxed text-[#5C6660]">
              Сервис почасовой аренды рабочих пространств, фотостудий и кабинетов в городах
              Казахстана с защищённой предоплатой.
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="mb-3 text-[13px] font-bold text-[#14261E]">Города</div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {KAZAKHSTAN_LOCATIONS.slice(0, 6).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onSelectCity(c.name)}
                  className="text-[13.5px] text-[#5C6660] transition-colors hover:text-[#16684A]"
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="mb-3 text-[13px] font-bold text-[#14261E]">Платформа</div>
            <div className="flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={onNavigateCatalog}
                className="text-[13.5px] text-[#5C6660] hover:text-[#16684A]"
              >
                Каталог пространств
              </button>
              <button
                type="button"
                onClick={onOpenSubmitSpace}
                className="text-[13.5px] text-[#5C6660] hover:text-[#16684A]"
              >
                Сдать пространство
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0F2ED] pt-6 text-[12.5px] text-[#7C8680]">
          <span>© {new Date().getFullYear()} SafeService Hub · Казахстан</span>
          <span>Почасовая аренда без переплат</span>
        </div>
      </div>
    </footer>
  );
}
