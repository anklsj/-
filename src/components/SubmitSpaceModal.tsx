import { Check, ChevronDown, ShieldCheck, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { SPACE_PRESET_IMAGES } from '../data/listings';
import { getDistrictsByCity, KAZAKHSTAN_LOCATIONS, SPACE_TYPES } from '../data/locations';
import { Listing, SpaceTypeId } from '../types';

interface SubmitSpaceModalProps {
  onClose: () => void;
  onAddListing: (listing: Listing) => void;
}

export default function SubmitSpaceModal({ onClose, onAddListing }: SubmitSpaceModalProps) {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<SpaceTypeId>('photostudio');
  const [city, setCity] = useState('Алматы');
  const [district, setDistrict] = useState(() => getDistrictsByCity('Алматы')[0] || '');
  const [address, setAddress] = useState('');
  const [landmark, setLandmark] = useState('');
  const [walkMinutes, setWalkMinutes] = useState('5');
  const [area, setArea] = useState('32');
  const [capacityNote, setCapacityNote] = useState('до 4 человек');
  const [pricePerHour, setPricePerHour] = useState('5500');
  const [daylight, setDaylight] = useState(true);
  const [proLight, setProLight] = useState(false);
  const [wifi, setWifi] = useState(true);
  const [hostName, setHostName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const districts = useMemo(() => getDistrictsByCity(city), [city]);

  useEffect(() => {
    const list = getDistrictsByCity(city);
    setDistrict(list[0] || '');
  }, [city]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const selectedCityObj = KAZAKHSTAN_LOCATIONS.find((c) => c.name === city);
  const selectedTypeObj = SPACE_TYPES.find((t) => t.id === type);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !address.trim()) {
      setError('Пожалуйста, заполните название пространства и адрес.');
      return;
    }
    const numericPrice = Math.max(500, parseInt(pricePerHour, 10) || 4000);
    const numericArea = Math.max(5, parseInt(area, 10) || 20);
    const numericWalk = Math.max(1, parseInt(walkMinutes, 10) || 5);
    const imageUrl =
      SPACE_PRESET_IMAGES[type as keyof typeof SPACE_PRESET_IMAGES] ||
      SPACE_PRESET_IMAGES.photostudio;

    const newListing: Listing = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      shortTitle: title.trim(),
      type,
      typeLabel: selectedTypeObj?.singular || 'Пространство',
      city,
      district: district || 'Центр',
      address: address.trim(),
      metroOrLandmark: landmark.trim() || (selectedCityObj?.hasMetro ? 'Центр города' : 'Центр'),
      walkMinutes: numericWalk,
      nearMetro: Boolean(selectedCityObj?.hasMetro && numericWalk <= 10),
      area: numericArea,
      specs: `${numericArea} м² · ${capacityNote.trim() || 'готово к работе'}`,
      pricePerHour: numericPrice,
      availableRange: '10:00–18:00',
      availableHours: ['10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
      daylight,
      proLight,
      wifi,
      verified: true,
      featured: false,
      image: imageUrl,
      gallery: [imageUrl],
      hostName: hostName.trim() || 'Владелец площадки',
      hostRole: 'Партнёр SafeService Hub',
      rating: 5.0,
      reviewsCount: 1,
      description:
        description.trim() ||
        `${selectedTypeObj?.singular || 'Пространство'} в городе ${city} (${district}). Удобная почасовая аренда, комфортная обстановка и всё необходимое для работы.`,
      amenities: [
        ...(daylight ? ['Естественный свет'] : []),
        ...(proLight ? ['Профессиональное освещение'] : []),
        ...(wifi ? ['Высокоскоростной Wi-Fi'] : []),
        'Уборка перед визитом',
      ],
    };

    onAddListing(newListing);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/45 p-3 backdrop-blur-xs sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Сдать пространство"
    >
      <div
        className="mx-auto my-4 max-w-[680px] overflow-hidden rounded-[24px] border border-[#E5E7E2] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ECEEE9] px-6 py-4">
          <div>
            <h2 className="text-[20px] font-bold text-[#123528]">Сдать пространство</h2>
            <p className="text-[13px] text-[#6B756F]">
              Объявление сразу появится в каталоге выбранного города
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#5C6660] hover:bg-[#F1F3EE]"
            aria-label="Закрыть"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Title & Category */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Название пространства *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Например: Светлый кабинет «Аура»"
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Тип пространства
              </label>
              <div className="relative">
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as SpaceTypeId)}
                  className="w-full appearance-none rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 pr-9 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
                >
                  {SPACE_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6F7A74]" />
              </div>
            </div>
          </div>

          {/* City & District from locations.js */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Город Казахстана
              </label>
              <div className="relative">
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 pr-9 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
                >
                  {KAZAKHSTAN_LOCATIONS.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6F7A74]" />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Район
              </label>
              <div className="relative">
                <select
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#DCE0DA] bg-white px-3.5 py-2.5 pr-9 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
                >
                  {districts.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#6F7A74]" />
              </div>
            </div>
          </div>

          {/* Address, Landmark, Minutes */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-1">
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Улица и дом *
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="пр. Абая, 44"
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Метро или ориентир
              </label>
              <input
                type="text"
                value={landmark}
                onChange={(e) => setLandmark(e.target.value)}
                placeholder={selectedCityObj?.hasMetro ? 'Метро «Абай»' : 'ТРК / Центр'}
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Минут пешком
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={walkMinutes}
                onChange={(e) => setWalkMinutes(e.target.value)}
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] tabular-nums focus:border-[#16684A] focus:outline-none"
              />
            </div>
          </div>

          {/* Price, Area, Capacity */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Цена за час (тенге)
              </label>
              <input
                type="number"
                min={500}
                step={500}
                value={pricePerHour}
                onChange={(e) => setPricePerHour(e.target.value)}
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] font-semibold text-[#14261E] tabular-nums focus:border-[#16684A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Площадь (м²)
              </label>
              <input
                type="number"
                min={5}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] tabular-nums focus:border-[#16684A] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Вместимость / оснащение
              </label>
              <input
                type="text"
                value={capacityNote}
                onChange={(e) => setCapacityNote(e.target.value)}
                placeholder="до 6 человек"
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
              />
            </div>
          </div>

          {/* Features */}
          <div>
            <span className="mb-2 block text-[13px] font-semibold text-[#14261E]">
              Особенности помещения
            </span>
            <div className="flex flex-wrap gap-3">
              {[
                { label: 'Дневной свет', checked: daylight, toggle: () => setDaylight(!daylight) },
                {
                  label: 'Профессиональный свет',
                  checked: proLight,
                  toggle: () => setProLight(!proLight),
                },
                { label: 'Wi-Fi', checked: wifi, toggle: () => setWifi(!wifi) },
              ].map((feat) => (
                <button
                  key={feat.label}
                  type="button"
                  onClick={feat.toggle}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                    feat.checked
                      ? 'border-[#16684A] bg-[#E9F4EE] text-[#16684A]'
                      : 'border-[#DCE0DA] bg-white text-[#4A544E]'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-[4px] ${
                      feat.checked ? 'bg-[#16684A] text-white' : 'border border-[#CFD4CE]'
                    }`}
                  >
                    {feat.checked && <Check className="h-3 w-3 stroke-[3]" />}
                  </span>
                  {feat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Host & Description */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Ваше имя
              </label>
              <input
                type="text"
                value={hostName}
                onChange={(e) => setHostName(e.target.value)}
                placeholder="Айгерим К."
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2.5 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[13px] font-semibold text-[#14261E]">
                Краткое описание
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Расскажите о свете, оборудовании, тишине и парковке..."
                className="w-full rounded-xl border border-[#DCE0DA] px-3.5 py-2 text-[14px] text-[#14261E] focus:border-[#16684A] focus:outline-none"
              />
            </div>
          </div>

          {error && <p className="text-[13px] font-medium text-[#C53945]">{error}</p>}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEEE9] pt-4">
            <div className="flex items-center gap-2 text-[12.5px] text-[#5C6660]">
              <ShieldCheck className="h-4 w-4 text-[#16684A]" />
              <span>Публикация бесплатная</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl px-4 py-2.5 text-[14px] font-medium text-[#5C6660] hover:bg-[#F1F3EE]"
              >
                Отмена
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#16684A] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#12553C]"
              >
                Опубликовать пространство
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
