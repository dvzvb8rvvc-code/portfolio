/*
  Конфиги демо Telegram-бота записи.  URL: /portfolio/bot/?b=<slug>  (без ?b= — откроется `demo`)

  Как добавить бизнес:
  1. Скопируйте блок `demo` (салон) или `demo-auto` (автосервис), ключ = slug латиницей (как у демо-сайта).
  2. Заполните только РЕАЛЬНЫЕ данные с карточки Яндекса / Instagram:
     - name, address, hours (строка как в карточке), phone в формате '+375 29 123-45-67'.
     - work: [час открытия, час закрытия] — для генерации демо-слотов; days: дни работы 1=пн … 7=вс.
     - ig / tg — полные ссылки или null. mapUrl — ссылка на карточку Яндекс.Карт (yandex.by/maps/org/...).
     - accent — фирменный цвет (hex), avatarLetter — 1–2 буквы для аватарки (или logo: '/portfolio/<slug>/logo.png').
     - services: категории → услуги. price: строка ТОЛЬКО если цена реально опубликована ('от 45 BYN'), иначе null
       → в боте будет «цена у администратора». dur — длительность строкой, если известна, иначе не указывать.
     - masters: имена мастеров ТОЛЬКО если они встречаются в отзывах; иначе не указывать (шаг выбора мастера пропустится).
     - greeting: 1–2 предложения приветствия (без выдуманных фактов, наград, лет работы).
  3. kind: 'beauty' — услуга → мастер → дата → время → контакт.
     kind: 'auto'   — услуга → марка/модель → дата → время → контакт, плюс «Фото-заявка».
  4. Проверка: npm run dev → /bot/?b=<slug>. Для настоящего бота: node tools/bot/export_config.mjs <slug>
*/

export const configs = {
  demo: {
    name: 'Студия красоты «Пример»',
    short: 'Пример',
    kind: 'beauty',
    city: 'Минск',
    address: 'ул. Примерная, 1',
    hours: 'Ежедневно 10:00–21:00',
    work: [10, 21],
    days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 000-00-00',
    ig: 'https://www.instagram.com/',
    tg: null,
    mapUrl: 'https://yandex.by/maps/157/minsk/',
    accent: '#d9467a',
    avatarLetter: 'П',
    greeting: 'Здравствуйте! Я бот студии — запишу вас к мастеру за минуту, без звонков и ожидания ответа в директ.',
    masters: ['Анна', 'Ольга', 'Виктория'], // в демо — условные имена; для реальных бизнесов только из отзывов
    services: [
      { cat: 'Маникюр', items: [{ n: 'Маникюр без покрытия', price: null, dur: '1 ч' }, { n: 'Маникюр с покрытием гель-лак', price: null, dur: '1,5 ч' }, { n: 'Наращивание ногтей', price: null }] },
      { cat: 'Педикюр', items: [{ n: 'Педикюр с покрытием', price: null, dur: '1,5 ч' }, { n: 'Смарт-педикюр', price: null }] },
      { cat: 'Брови и ресницы', items: [{ n: 'Коррекция и окрашивание бровей', price: null }, { n: 'Ламинирование ресниц', price: null }] },
      { cat: 'Волосы', items: [{ n: 'Женская стрижка', price: null }, { n: 'Окрашивание', price: null }, { n: 'Укладка', price: null }] },
    ],
  },

  'demo-auto': {
    name: 'Автосервис «Пример»',
    short: 'Пример',
    kind: 'auto',
    city: 'Минск',
    address: 'ул. Примерная, 2',
    hours: 'Пн–Сб 9:00–20:00',
    work: [9, 20],
    days: [1, 2, 3, 4, 5, 6],
    phone: '+375 29 000-00-00',
    ig: null,
    tg: null,
    mapUrl: 'https://yandex.by/maps/157/minsk/',
    accent: '#f28c28',
    avatarLetter: 'А',
    greeting: 'Здравствуйте! Я бот автосервиса — запишу на ремонт или шиномонтаж и приму фото повреждения для предварительной оценки.',
    services: [
      { cat: 'Шиномонтаж', items: [{ n: 'Сезонная переобувка', price: null }, { n: 'Ремонт прокола', price: null }, { n: 'Балансировка', price: null }] },
      { cat: 'Ремонт', items: [{ n: 'Диагностика', price: null }, { n: 'Замена масла и фильтров', price: null }, { n: 'Тормозная система', price: null }, { n: 'Ходовая', price: null }] },
      { cat: 'Кузов', items: [{ n: 'Локальный ремонт / покраска', price: null }, { n: 'Полировка', price: null }] },
    ],
  },
  /* ===================== Партия 8 (данные: карточки Яндекса, проверено 04.12.2026) =====================
     work — только для генерации условных демо-окон (на карточках полный график скрыт, известно лишь время закрытия).
     Цены — только опубликованные на карточке; masters — только имена из отзывов. */

  heybeauty: {
    name: 'Hey beauty', short: 'Hey beauty', kind: 'beauty', city: 'Минск', address: 'ул. Козлова, 8',
    hours: 'Ежедневно, до 21:00', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 359-75-55', ig: 'https://instagram.com/hey_beauty_minsk', tg: 'https://t.me/Hey_Beauty_minsk',
    mapUrl: 'https://yandex.by/maps/org/hey_beauty/210393237582/', bookingUrl: 'https://dikidi.net/522355', bookingName: 'DIKIDI',
    accent: '#e0699a', avatarLetter: 'H',
    greeting: 'Здравствуйте! Я бот записи Hey beauty на Козлова, 8 — подберу мастера и свободное время, без звонков.',
    masters: ['Анна', 'Инна', 'Арина'],
    services: [
      { cat: 'Ногти', items: [{ n: 'Маникюр', price: null }, { n: 'Наращивание ногтей', price: null }, { n: 'Smart-педикюр', price: null }] },
      { cat: 'Брови и ресницы', items: [{ n: 'Ламинирование ресниц + бровей', price: '145 BYN' }, { n: 'Коррекция + окрашивание + ДУ бровей + окрашивание ресниц', price: '95 BYN' }] },
      { cat: 'Волосы', items: [{ n: 'Стрижка', price: null }, { n: 'Окрашивание', price: null }] },
    ],
  },

  thetime: {
    name: 'The Time', short: 'The Time', kind: 'beauty', city: 'Минск', address: 'просп. Независимости, 3/2 (нижний уровень, справа от KFC)',
    hours: 'До 22:00 (полный график — на карточке)', work: [10, 22], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 33 654-54-54', ig: 'https://instagram.com/barbershop_the_time', tg: 'https://t.me/+375336545454',
    mapUrl: 'https://yandex.by/maps/org/the_time/32156364676/', accent: '#c9a227', avatarLetter: 'T',
    greeting: 'Здравствуйте! Я бот записи барбершопа The Time на Независимости, 3/2 — выберите барбера и время.',
    masters: ['Евгений', 'Георгий'],
    services: [
      { cat: 'Стрижки', items: [{ n: 'Мужская стрижка', price: '40 BYN (топ-барбер — 45)' }, { n: 'Детская стрижка', price: null }] },
      { cat: 'Борода', items: [{ n: 'Стрижка + борода', price: '60 BYN (топ-барбер — 65)' }] },
    ],
  },

  browswine: {
    name: 'Brows & Wine', short: 'Brows & Wine', kind: 'beauty', city: 'Минск', address: 'ул. Димитрова, 5',
    hours: 'До 21:00 (полный график — на карточке)', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 33 377-90-65', ig: 'https://instagram.com/brows_and_wine', tg: 'https://t.me/Brows_and_wine',
    mapUrl: 'https://yandex.by/maps/org/brows_wine/34454723805/', accent: '#9b2c4a', avatarLetter: 'B&W',
    greeting: 'Здравствуйте! Я бот записи Brows & Wine на Димитрова, 5 — брови, ресницы, макияж и укладки.',
    masters: ['Лиза', 'Глория'],
    quick: [{ t: '👰 Свадебный образ', svc: 'Свадебный образ (укладка / макияж)', note: 'выберите день, мастер свяжется уточнить детали.' }],
    services: [
      { cat: 'Брови', items: [{ n: 'Коррекция и окрашивание бровей', price: null }, { n: 'Окрашивание бровей хной', price: null }] },
      { cat: 'Ресницы', items: [{ n: 'Ламинирование ресниц', price: null }] },
      { cat: 'Макияж и укладки', items: [{ n: 'Макияж', price: null }, { n: 'Укладка (локоны)', price: null }, { n: 'Вечерняя / свадебная укладка', price: null }, { n: 'Афрокосы', price: null }] },
      { cat: 'Воск', items: [{ n: 'Депиляция воском', price: null }] },
    ],
  },

  onlynails: {
    name: 'Onlynails studio', short: 'Onlynails', kind: 'beauty', city: 'Минск', address: 'Стариновская ул., 21',
    hours: 'До 21:00 (полный график — на карточке)', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 371-00-06', ig: 'https://instagram.com/onlynails_studio/', tg: 'https://t.me/onlynails_studio',
    mapUrl: 'https://yandex.by/maps/org/onlynails_studio/97460454825/', accent: '#d4708f', avatarLetter: 'O',
    greeting: 'Здравствуйте! Я бот записи Onlynails на Стариновской, 21 — маникюр и педикюр без переписки.',
    masters: ['Юлия', 'Лилиана'],
    quick: [{ t: '👐 Маникюр + педикюр в 4 руки', svc: 'Маникюр + педикюр в 4 руки (одним слотом)', note: 'обе услуги одним слотом, два мастера одновременно. В подтверждении будут обе.' }],
    services: [
      { cat: 'Маникюр', items: [{ n: 'Маникюр + гель-лак + снятие', price: '70 BYN' }, { n: 'Френч', price: null }] },
      { cat: 'Педикюр', items: [{ n: 'Педикюр + гель-лак + снятие', price: '80 BYN' }] },
    ],
  },

  ardanel: {
    name: 'Ardanel', short: 'Ardanel', kind: 'beauty', city: 'Минск', address: 'ул. Притыцкого, 158',
    hours: 'До 21:00 (полный график — на карточке)', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 154-85-48', ig: 'https://instagram.com/ardanel.bb', tg: null,
    mapUrl: 'https://yandex.by/maps/org/ardanel/210455633410/', accent: '#8a6a4f', avatarLetter: 'A',
    greeting: 'Здравствуйте! Я бот записи салона Ardanel на Притыцкого, 158 — выберите мастера и удобное время.',
    masters: ['Ольга', 'Наталья', 'Оксана'],
    services: [
      { cat: 'Стрижки и укладки', items: [{ n: 'Стрижка (мытьё, укладка)', price: '60–85 BYN' }] },
      { cat: 'Окрашивание', items: [{ n: 'Сложное окрашивание', price: '200–600 BYN' }] },
      { cat: 'Уход и завивка', items: [{ n: 'Реконструкция BIONIKA', price: '80–110 BYN' }, { n: 'Биозавивка', price: '200–316 BYN' }] },
    ],
  },

  chernyus: {
    name: 'Чёрный Ус', short: 'Чёрный Ус', kind: 'beauty', city: 'Минск', address: 'просп. Дзержинского, 131',
    hours: 'До 21:00 (полный график — на карточке)', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 648-88-44', ig: 'https://instagram.com/barbershop_cherniy_us', tg: 'https://t.me/barbershopchernyus',
    mapUrl: 'https://yandex.by/maps/org/chyorny_us/221020439000/', accent: '#b8862b', avatarLetter: 'ЧУ',
    greeting: 'Здравствуйте! Я бот записи барбершопа «Чёрный Ус» на Дзержинского, 131 — запишу в любое время суток.',
    masters: ['Вячеслав'],
    services: [
      { cat: 'Стрижки', items: [{ n: 'Мужская стрижка', price: '30–60 BYN' }, { n: 'Детская стрижка', price: null }, { n: 'Камуфляж седины', price: '45 BYN' }] },
      { cat: 'Борода и бритьё', items: [{ n: 'Моделирование усов и бороды', price: '45 BYN' }, { n: 'Бритьё опасной бритвой', price: '45 BYN' }] },
    ],
  },

  zloy: {
    name: 'Zloy', short: 'Zloy', kind: 'beauty', city: 'Минск', address: 'ул. Ежи Гедройца, 14',
    hours: 'До 21:00 (полный график — на карточке)', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 153-70-10', ig: 'https://instagram.com/barbershop_zloy', tg: 'https://t.me/zloy_barbershop',
    mapUrl: 'https://yandex.by/maps/org/zloy/233284579233/', accent: '#d23b2f', avatarLetter: 'Z',
    greeting: 'Здравствуйте! Я бот записи барбершопа Zloy на Гедройца, 14 — мастер, время и пожелание к стрижке.',
    masters: ['Жанна'],
    services: [
      { cat: 'Стрижки', items: [{ n: 'Мужская стрижка', price: '45 BYN' }, { n: 'Стрижка + воск', price: '55 BYN' }] },
      { cat: 'Уход', items: [{ n: 'Уход за лицом «Антистресс»', price: '25 BYN' }, { n: 'Уход за бородой', price: null }] },
    ],
  },

  kaktus: {
    name: 'Кактус', short: 'Кактус', kind: 'beauty', city: 'Минск', address: 'просп. Дзержинского, 123, этаж 1',
    hours: 'До 22:00 (полный график — на карточке)', work: [10, 22], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 110-68-32', ig: 'https://instagram.com/kaktus_barbershop_minsk', tg: 'https://t.me/KAKTYC_MINSK',
    mapUrl: 'https://yandex.by/maps/org/kaktus/60051008807/', bookingUrl: 'https://dikidi.net/1116824', bookingName: 'DIKIDI',
    accent: '#3f9e5a', avatarLetter: 'K',
    greeting: 'Здравствуйте! Я бот записи барбершопа «Кактус» на Дзержинского, 123 — выберите мастера и время.',
    masters: ['Алеся', 'Владислав', 'Анна'],
    services: [
      { cat: 'Стрижки', items: [{ n: 'Первая стрижка', price: '25 BYN' }, { n: 'Студенческая стрижка', price: '30 BYN' }, { n: '«Отец + сын»', price: '60 BYN' }] },
      { cat: 'Борода', items: [{ n: 'Стрижка + борода', price: '50 BYN' }] },
    ],
  },

  infiniti: {
    name: 'Инфинити', short: 'Инфинити', kind: 'beauty', city: 'Минск', address: 'просп. Рокоссовского, 113, пом. 5н',
    hours: 'До 20:00 (полный график — на карточке)', work: [9, 20], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 33 366-40-45', ig: 'https://instagram.com/salon2723', tg: null,
    mapUrl: 'https://yandex.by/maps/org/infiniti/1009233005/', accent: '#7a5cc7', avatarLetter: '∞',
    greeting: 'Здравствуйте! Я бот записи салона «Инфинити» на Рокоссовского, 113 — запишу в любое время, даже вечером.',
    masters: ['Алёна'],
    services: [
      { cat: 'Стрижки', items: [{ n: 'Женская стрижка', price: '7–15 BYN' }, { n: 'Мужская стрижка', price: 'от 7 BYN' }, { n: 'Детская стрижка', price: null }] },
      { cat: 'Ногти', items: [{ n: 'Маникюр', price: null }, { n: 'Педикюр', price: null }, { n: 'Наращивание ногтей', price: null }] },
      { cat: 'Волосы', items: [{ n: 'Окрашивание', price: null }, { n: 'Кератин', price: null }, { n: 'Укладка', price: null }] },
      { cat: 'Косметология', items: [{ n: 'Консультация косметолога', price: null }] },
    ],
  },

  shintyre: {
    name: 'Шинтайер', short: 'Шинтайер', kind: 'auto', city: 'Минск', address: 'ул. Ольшевского, 20/4',
    hours: 'Круглосуточно', work: [7, 23], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 344-54-45', ig: null, tg: null,
    mapUrl: 'https://yandex.by/maps/org/shintayyer/1071696401/', bookingUrl: 'https://timefree.by/company/shinomontazh-olshevskogo-204', bookingName: 'timefree',
    accent: '#f2b632', avatarLetter: 'Ш',
    greeting: 'Здравствуйте! Я бот шиномонтажа «Шинтайер» на Ольшевского, 20/4 — работаем круглосуточно, запишу на удобное время.',
    services: [
      { cat: 'Шиномонтаж', items: [{ n: 'Шиномонтаж легкового авто', price: null }, { n: 'Грузовой шиномонтаж', price: null }, { n: 'Ремонт порезов и проколов', price: null }] },
      { cat: 'Диски', items: [{ n: 'Правка дисков', price: null }, { n: 'Аргонная сварка дисков', price: null }] },
      { cat: 'Шины', items: [{ n: 'Подбор и продажа шин', price: null }] },
    ],
  },

  avtoshin: {
    name: 'АвтоШинМонтаж', short: 'АвтоШинМонтаж', kind: 'auto', city: 'Минск', address: 'ул. Ротмистрова, 52',
    hours: 'До 19:00 (полный график — на карточке)', work: [9, 19], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 777-21-43', ig: null, tg: null,
    mapUrl: 'https://yandex.by/maps/org/avtoshinmontazh/1908124429/', accent: '#2f80ed', avatarLetter: 'АШ',
    greeting: 'Здравствуйте! Я бот шиномонтажа на Ротмистрова, 52 — запишу на переобувку, даже когда мастер занят колесом.',
    services: [
      { cat: 'Шиномонтаж', items: [{ n: 'Переобувка', price: null }, { n: 'Балансировка', price: null }] },
    ],
  },

  shineone: {
    name: 'Shine. One', short: 'Shine. One', kind: 'auto', city: 'Минск', address: 'ул. Янковского, 35, корп. 1',
    hours: 'До 20:00 (полный график — на карточке)', work: [9, 20], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 306-77-70', ig: 'https://instagram.com/shin.yankovskogo.35', tg: 'https://t.me/+375293067770',
    mapUrl: 'https://yandex.by/maps/org/shine_one/207404081306/', accent: '#14b8a6', avatarLetter: 'S1',
    greeting: 'Здравствуйте! Я бот шиномонтажа Shine. One на Янковского, 35/1 — запишу и напомню за 2 часа.',
    quick: [{ t: '🛞 Забрать колёса с хранения', svc: 'Выдача шин с хранения', note: 'выберите время — комплект подготовят к вашему приезду.' }],
    services: [
      { cat: 'Шиномонтаж', items: [{ n: 'Переобувка 4 колёс', price: '60–120 BYN' }, { n: 'Грузовой шиномонтаж', price: null }, { n: 'Выездной шиномонтаж', price: null }] },
      { cat: 'Диски и шины', items: [{ n: 'Прокатка и правка дисков', price: null }, { n: 'Хранение шин', price: null }, { n: 'Утилизация шин', price: null }] },
      { cat: 'Кондиционер', items: [{ n: 'Заправка кондиционера', price: null }] },
    ],
  },

  chizhshina: {
    name: 'Шиномонтаж на Уборевича', short: 'Шиномонтаж', kind: 'auto', city: 'Минск', address: 'ул. Уборевича, у ост. «Чижовка-2»',
    hours: 'До 20:00 (полный график — на карточке)', work: [9, 20], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 657-81-21', ig: 'https://instagram.com/globaltreydsystem', tg: null,
    mapUrl: 'https://yandex.by/maps/org/shinomontazh/15662304063/', accent: '#e5484d', avatarLetter: 'Ш',
    greeting: 'Здравствуйте! Я бот шиномонтажа у остановки «Чижовка-2» — выберите свободное время, чтобы не ехать наугад.',
    quick: [{ t: '🛞 Забрать колёса с хранения', svc: 'Выдача шин с хранения', note: 'выберите время — комплект подготовят к вашему приезду.' }],
    services: [
      { cat: 'Шиномонтаж', items: [{ n: 'Комплексная переобувка 4 колёс', price: '58,5 BYN' }, { n: 'Балансировка', price: '32,5 BYN' }] },
      { cat: 'Ремонт', items: [{ n: 'Ремонт прокола', price: '26 BYN' }, { n: 'Горячая вулканизация', price: '82,5 BYN' }, { n: 'Правка диска', price: '50 BYN' }] },
      { cat: 'Хранение', items: [{ n: 'Хранение шин', price: '80 BYN' }] },
    ],
  },

  stilavto: {
    name: 'Стиль авто', short: 'Стиль авто', kind: 'auto', city: 'Минск', address: 'Слободская ул., 128, этаж 1',
    hours: 'До 21:00 (полный график — на карточке)', work: [9, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 101-80-01', ig: null, tg: null,
    mapUrl: 'https://yandex.by/maps/org/stil_avto/1397889684/', accent: '#6366f1', avatarLetter: 'СА',
    greeting: 'Здравствуйте! Я бот «Стиль авто» на Слободской, 128 — шиномонтаж и диски. Пришлите фото диска для предварительной оценки.',
    services: [
      { cat: 'Шиномонтаж', items: [{ n: 'Шиномонтаж', price: null }, { n: 'Балансировка', price: null }, { n: 'Ремонт прокола', price: null }, { n: 'Замена датчиков давления', price: null }] },
      { cat: 'Диски', items: [{ n: 'Правка дисков', price: null }, { n: 'Восстановление и покраска дисков', price: null }] },
      { cat: 'Хранение', items: [{ n: 'Хранение шин', price: null }] },
    ],
  },

  zhebraka: {
    name: 'Шиномонтаж на Жебрака, 26А', short: 'Шиномонтаж', kind: 'auto', city: 'Минск', address: 'ул. Академика Жебрака, 26А, бокс 3',
    hours: 'До 22:00 (полный график — на карточке)', work: [9, 22], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 387-77-73', ig: null, tg: null,
    mapUrl: 'https://yandex.by/maps/org/shinomontazh/156616555710/', accent: '#f97316', avatarLetter: 'Ш',
    greeting: 'Здравствуйте! Я бот шиномонтажа на Жебрака, 26А — запишу, пока мастер занят, и напомню за 2 часа.',
    services: [
      { cat: 'Шиномонтаж', items: [{ n: 'Шиномонтаж', price: null }] },
      { cat: 'Кондиционер', items: [{ n: 'Заправка автокондиционера', price: null }, { n: 'Ремонт автокондиционера', price: null }] },
      { cat: 'Сварка', items: [{ n: 'Сварочные работы', price: null }] },
    ],
  },
}

export const getConfig = slug => configs[slug] || configs.demo
