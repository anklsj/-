export const KAZAKHSTAN_LOCATIONS = [
  {
    id: 'almaty',
    name: 'Алматы',
    hasMetro: true,
    districts: [
      'Алмалинский район',
      'Ауэзовский район',
      'Бостандыкский район',
      'Медеуский район',
      'Жетысуский район',
      'Наурызбайский район',
      'Алатауский район',
      'Турксибский район',
    ],
  },
  {
    id: 'astana',
    name: 'Астана',
    hasMetro: false,
    districts: [
      'Район Есиль',
      'Район Нура',
      'Район Алматы',
      'Район Сарыарка',
      'Район Байконур',
      'Район Сарайшык',
    ],
  },
  {
    id: 'shymkent',
    name: 'Шымкент',
    hasMetro: false,
    districts: [
      'Аль-Фарабийский район',
      'Абайский район',
      'Енбекшинский район',
      'Каратауский район',
      'Туранский район',
    ],
  },
  {
    id: 'karaganda',
    name: 'Караганда',
    hasMetro: false,
    districts: [
      'Район имени Казыбек би',
      'Район Алихана Бокейхана',
      'Юго-Восток',
      'Михайловка',
    ],
  },
  {
    id: 'aktobe',
    name: 'Актобе',
    hasMetro: false,
    districts: [
      'Район Алматы',
      'Район Астана',
      'Батыс-2',
      'Старый город',
    ],
  },
  {
    id: 'pavlodar',
    name: 'Павлодар',
    hasMetro: false,
    districts: [
      'Центральный район',
      'Усольский микрорайон',
      'Дачный микрорайон',
      'Химгородки',
    ],
  },
  {
    id: 'ust-kamenogorsk',
    name: 'Усть-Каменогорск',
    hasMetro: false,
    districts: [
      'Центр (Ульбинский)',
      'Октябрьский район',
      'Левобережный район',
      'КШТ',
    ],
  },
  {
    id: 'atyrau',
    name: 'Атырау',
    hasMetro: false,
    districts: [
      'Центральный район',
      'Микрорайон Авангард',
      'Жилгородок',
      'Нурсая',
    ],
  },
];

export const SPACE_TYPES = [
  { id: 'photostudio', label: 'Фотостудии', singular: 'Фотостудия' },
  { id: 'beauty', label: 'Бьюти-кабинеты', singular: 'Бьюти-кабинет' },
  { id: 'consultation', label: 'Для консультаций', singular: 'Для консультаций' },
  { id: 'medical', label: 'Медицинские кабинеты', singular: 'Медицинский кабинет' },
  { id: 'coworking', label: 'Коворкинги', singular: 'Коворкинг' },
];

export const TIME_SLOTS_SEARCH = [
  'Любое время',
  '09:00 — 11:00',
  '10:00 — 12:00',
  '12:00 — 14:00',
  '14:00 — 16:00',
  '16:00 — 18:00',
  '18:00 — 20:00',
];

export function getDistrictsByCity(cityName) {
  const found = KAZAKHSTAN_LOCATIONS.find((c) => c.name === cityName);
  return found ? found.districts : [];
}
