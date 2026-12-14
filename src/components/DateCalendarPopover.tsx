import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';

interface DateCalendarPopoverProps {
  selectedDate: string;
  onSelect: (isoDate: string) => void;
  onClose: () => void;
}

const MONTHS_NOMINATIVE = [
  'Январь',
  'Февраль',
  'Март',
  'Апрель',
  'Май',
  'Июнь',
  'Июль',
  'Август',
  'Сентябрь',
  'Октябрь',
  'Ноябрь',
  'Декабрь',
];

const WEEKDAYS_HEADER = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export default function DateCalendarPopover({
  selectedDate,
  onSelect,
  onClose,
}: DateCalendarPopoverProps) {
  const initialDate = useMemo(() => {
    if (selectedDate) {
      const [y, m] = selectedDate.split('-').map(Number);
      if (y && m) return new Date(y, m - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, [selectedDate]);

  const [viewMonth, setViewMonth] = useState<Date>(initialDate);

  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const days = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const cells: Array<{ date: Date | null; iso: string }> = [];

    for (let i = 0; i < startOffset; i++) {
      cells.push({ date: null, iso: `empty-${i}` });
    }

    for (let d = 1; d <= lastDay.getDate(); d++) {
      const dateObj = new Date(year, month, d);
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push({ date: dateObj, iso });
    }

    return cells;
  }, [viewMonth]);

  const handlePrevMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  return (
    <div
      className="w-[300px] rounded-2xl border border-[#E5E7E2] bg-white p-4 shadow-xl"
      role="dialog"
      aria-label="Выбор даты"
    >
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrevMonth}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4A544E] transition-colors hover:bg-[#F1F3EE]"
          aria-label="Предыдущий месяц"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold text-[#14261E]">
          {MONTHS_NOMINATIVE[viewMonth.getMonth()]} {viewMonth.getFullYear()}
        </span>
        <button
          type="button"
          onClick={handleNextMonth}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#4A544E] transition-colors hover:bg-[#F1F3EE]"
          aria-label="Следующий месяц"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mb-1.5 grid grid-cols-7 text-center text-[11px] font-medium text-[#7C8680]">
        {WEEKDAYS_HEADER.map((wd) => (
          <div key={wd} className="py-1">
            {wd}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {days.map((cell) => {
          if (!cell.date) {
            return <div key={cell.iso} className="h-9" />;
          }
          const isPast = cell.date < today;
          const isSelected = cell.iso === selectedDate;
          const isToday = cell.date.getTime() === today.getTime();

          return (
            <button
              key={cell.iso}
              type="button"
              disabled={isPast}
              onClick={() => {
                onSelect(cell.iso);
                onClose();
              }}
              className={`flex h-9 w-full items-center justify-center rounded-lg text-sm tabular-nums transition-colors ${
                isSelected
                  ? 'bg-[#16684A] font-semibold text-white'
                  : isPast
                    ? 'cursor-not-allowed text-[#C3C9C4]'
                    : isToday
                      ? 'border border-[#16684A]/40 font-semibold text-[#16684A] hover:bg-[#E8F3EE]'
                      : 'text-[#1E2E26] hover:bg-[#F1F4EF]'
              }`}
            >
              {cell.date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
