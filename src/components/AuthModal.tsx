import { ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (nameOrEmail: string) => void;
}

export default function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contact.trim().length < 3) {
      setError('Введите email или номер телефона');
      return;
    }
    onLogin(contact.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-xs"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Вход в SafeService Hub"
    >
      <div
        className="w-full max-w-[420px] rounded-[24px] border border-[#E5E7E2] bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#16684A] text-white">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <span className="text-[18px] font-bold text-[#14261E]">Вход в аккаунт</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6B756F] hover:bg-[#F1F3EE]"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-[14px] leading-relaxed text-[#5C6660]">
          Сохраняйте понравившиеся кабинеты и управляйте почасовыми бронированиями.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
              Телефон или Email
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="+7 (701) 000-00-00 или mail@example.kz"
              className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
            />
          </div>

          {error && <p className="text-[13px] font-medium text-[#C53945]">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#16684A] py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#12553C]"
          >
            Продолжить
          </button>

          <button
            type="button"
            onClick={() => {
              onLogin('Алия С.');
              onClose();
            }}
            className="w-full rounded-xl border border-[#DCE0DA] bg-[#FAFBF8] py-2.5 text-[13.5px] font-semibold text-[#16684A] transition-colors hover:bg-[#E9F4EE]"
          >
            Быстрый демо-вход
          </button>
        </form>
      </div>
    </div>
  );
}
