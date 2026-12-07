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
  3. kind: 'beauty'  — услуга → мастер → дата → время → контакт.
     kind: 'auto'    — услуга → марка/модель → дата → время → контакт, плюс «Фото-заявка».
                       problem: true — кнопка «🩺 Описать проблему»: симптом → фото (необязательно) → время.
     kind: 'wash'    — мойка → слот. loyalty: { n: 10, text } — только если бонус реально есть.
     kind: 'pet'     — собака/кошка → порода (текстом или размер) → услуга → грумер → время. services[].pet: 'dog'|'cat'.
     kind: 'studio'  — зал → длительность (items[].fixed — пакет в часах) → окно, в которое помещается бронь. arrival — как пройти.
     kind: 'fitness' — занятие → (уровень, если items[].level) → тренер → время. onboard — текст новичку, appNote — про приложение.
     Общие опции: services[].masters — свои мастера для категории ([] — без выбора), pinMaster — закрепить мастера за абонементом,
     prepay — текст о предоплате, priceNote — доп. строка к прайсу.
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

  /* ===================== Партия 9 (данные: карточки Яндекса, проверено 06.12.2026) =====================
     work — только для условных демо-окон (полный график на карточках скрыт). Цены — только опубликованные; masters — только имена из отзывов. */

  loveyourself: {
    name: 'Love yourself', short: 'Love yourself', kind: 'beauty', city: 'Минск', address: 'Мястровская ул., 8',
    hours: 'До 22:00 (полный график — на карточке)', work: [10, 22], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 860-92-68', ig: 'https://instagram.com/loveyourself_minsk', tg: 'https://t.me/loveyourself_minsk',
    mapUrl: 'https://yandex.by/maps/org/love_yourself/123109503839/', accent: '#c7798f', avatarLetter: 'LY',
    greeting: 'Здравствуйте! Я бот записи Love yourself на Мястровской, 8 — массаж и косметология. Выберите мастера и время, а по абонементу закреплю за вами «своего» мастера.',
    masters: ['Ольга', 'Мария'], pinMaster: true,
    services: [
      { cat: 'Массаж лица', items: [{ n: 'Скульптурно-буккальный массаж лица', price: '170 BYN', dur: '90 мин' }, { n: 'Глубокий / скульптурный массаж лица с ШВЗ', price: '160 BYN' }] },
      { cat: 'Массаж тела', items: [{ n: 'Антицеллюлитный массаж', price: null }] },
      { cat: 'Косметология', items: [{ n: 'Карбокситерапия', price: '140 BYN' }] },
    ],
  },

  gladko: {
    name: 'Gladko', short: 'Gladko', kind: 'beauty', city: 'Минск', address: 'Ложинская ул., 5, этаж 1 (м. Уручье)',
    hours: 'До 20:00 (полный график — на карточке)', work: [9, 20], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 44 570-35-00', ig: 'https://instagram.com/gladko_by', tg: 'https://t.me/gladkoby',
    mapUrl: 'https://yandex.by/maps/org/gladko/114052633586/', accent: '#e08a9b', avatarLetter: 'G',
    greeting: 'Здравствуйте! Я бот записи Gladko на Ложинской, 5 — шугаринг, воск, LPG и эндосфера. Запишу без звонков.',
    masters: ['Маргарита', 'Катерина'],
    services: [
      { cat: 'Депиляция', items: [{ n: 'Шугаринг', price: null }, { n: 'Восковая депиляция', price: null }] },
      { cat: 'Коррекция фигуры', items: [{ n: 'LPG-массаж', price: null }, { n: 'Вакуумный массаж', price: null }, { n: 'Эндосфера', price: null }] },
      { cat: 'Брови, ресницы, губы', items: [{ n: 'Окрашивание бровей / ресниц', price: null }, { n: 'Перманент губ', price: null }] },
    ],
  },

  blackeyes: {
    name: 'Black Eyes', short: 'Black Eyes', kind: 'beauty', city: 'Минск', address: 'ул. Петра Румянцева, 1, цокольный этаж',
    hours: 'До 21:00 (полный график — на карточке)', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 25 977-71-31', ig: 'https://instagram.com/black.eyes.minsk', tg: 'https://t.me/black.eyesss',
    mapUrl: 'https://yandex.by/maps/org/black_eyes/103496052425/', accent: '#a07cc5', avatarLetter: 'BE',
    greeting: 'Здравствуйте! Я бот записи Black Eyes на Румянцева, 1 — брови и ресницы, а ещё запись на курсы наращивания.',
    masters: ['Анастасия', 'Полина'],
    prepay: 'Салон берёт предоплату при записи — в настоящем боте оплата пройдёт прямо здесь, а запись подтвердится автоматически.',
    quick: [{ t: '🎓 Курсы наращивания', svc: 'Консультация по курсу наращивания ресниц', note: 'выберите удобное время — администратор расскажет о программе и ближайшем потоке.' }],
    services: [
      { cat: 'Ресницы', masters: ['Анастасия'], items: [{ n: 'Ламинирование ресниц', price: '70 BYN' }, { n: 'Наращивание Топ 1D (классика)', price: '90 BYN' }, { n: 'Наращивание 2D', price: null }] },
      { cat: 'Брови', masters: ['Полина'], items: [{ n: 'Долговременная укладка бровей', price: '60 BYN' }, { n: 'Коррекция и окрашивание бровей', price: null }] },
    ],
  },

  nonstopnails: {
    name: 'Non. Stop. Nails', short: 'Non. Stop. Nails', kind: 'beauty', city: 'Минск', address: 'Комсомольская ул., 29',
    hours: 'До 21:00 (полный график — на карточке)', work: [10, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 682-22-28', ig: 'https://instagram.com/non.stop.nails_minsk', tg: 'https://t.me/NonStopNail',
    mapUrl: 'https://yandex.by/maps/org/non_stop_nails/197620360701/', accent: '#e4572e', avatarLetter: 'NSN',
    greeting: 'Здравствуйте! Я бот записи Non. Stop. Nails на Комсомольской, 29 — ногти, брови и ресницы. Новым клиентам −10%.',
    masters: ['Анастасия', 'Мария'],
    quick: [{ t: '👐 Маникюр + педикюр в 4 руки', svc: 'Маникюр + педикюр в 4 руки (одним слотом)', note: 'обе услуги одним слотом, два мастера одновременно.' }],
    services: [
      { cat: 'Ногти', items: [{ n: 'Классический маникюр с покрытием', price: 'от 25 BYN' }, { n: 'Педикюр', price: null }] },
      { cat: 'Брови и ресницы', items: [{ n: 'Ламинирование ресниц + окрашивание + коррекция бровей', price: '90 BYN' }, { n: 'Брови: ботокс + окрашивание + коррекция', price: '65 BYN' }, { n: 'Ламинирование ресниц + кератин + окрашивание', price: '65 BYN' }] },
    ],
  },

  escobar: {
    name: 'PFM Escobar', short: 'Escobar', kind: 'beauty', city: 'Минск', address: 'Нёманская ул., 20, вход со двора',
    hours: '10:00–22:00 (полный график — на карточке)', work: [10, 22], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 667-09-06', ig: 'https://instagram.com/pfm_escobar', tg: 'https://t.me/dasylva_escobar',
    mapUrl: 'https://yandex.by/maps/org/pfm_eskobar/98993733688/', bookingUrl: 'https://dikidi.net/1714023', bookingName: 'DIKIDI',
    accent: '#c08a3e', avatarLetter: 'E',
    greeting: 'Здравствуйте! Я бот записи барбершопа PFM Escobar на Нёманской, 20 (вход со двора) — выберите барбера и время.',
    masters: ['Павел'],
    services: [
      { cat: 'Стрижки', items: [{ n: 'Стрижка', price: '50 BYN' }, { n: 'Удлинённая мужская стрижка', price: '60 BYN' }, { n: 'Детская стрижка', price: '40 BYN' }] },
      { cat: 'Борода', items: [{ n: 'Стрижка + борода', price: '80 BYN' }, { n: 'Оформление бороды', price: '40 BYN' }] },
    ],
  },

  wegroom: {
    name: 'Wegroom', short: 'Wegroom', kind: 'pet', city: 'Минск', address: 'ул. Михаила Савицкого, 12',
    hours: 'До 20:00 (полный график — на карточке)', work: [10, 20], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 306-55-12', ig: 'https://instagram.com/wegroom_minsk', tg: 'https://t.me/+375293065512',
    mapUrl: 'https://yandex.by/maps/org/wegroom/183815497790/', accent: '#2bb3a3', avatarLetter: 'W',
    greeting: 'Здравствуйте! Я бот груминг-салона Wegroom на Савицкого, 12 — собаки и кошки. Скажите, кто у вас и какая порода, и подберём время.',
    masters: ['Кристина', 'Лариса'],
    services: [
      { cat: 'Стрижка собак', pet: 'dog', items: [{ n: 'Комплексная стрижка под машинку', price: '64 BYN (австрал. шелковый терьер), 72 BYN (амер. кокер-спаниель)' }] },
      { cat: 'Линька', pet: 'dog', items: [{ n: 'Комплекс с экспресс-линькой', price: '72 BYN (американский бульдог)' }] },
      { cat: 'Для кошек', pet: 'cat', items: [{ n: 'Стрижка когтей', price: null }, { n: 'Мытьё', price: null }] },
    ],
  },

  vmdetail: {
    name: 'VM Detail · Автомойка', short: 'VM Detail', kind: 'wash', city: 'Минск', address: 'ул. Ванеева, 42/10',
    hours: 'До 21:00 (полный график — на карточке)', work: [9, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 184-44-46', ig: 'https://instagram.com/vm_detail_minsk', tg: 'https://t.me/+375291844446',
    mapUrl: 'https://yandex.by/maps/org/avtomoyka/232809679941/', accent: '#1e88e5', avatarLetter: 'VM',
    greeting: 'Здравствуйте! Я бот автомойки VM Detail на Ванеева, 42/10 — выберите мойку и свободный слот, без очереди. Считаю бонус: 10-я мойка −50%.',
    loyalty: { n: 10, text: 'Каждая 10-я мойка — скидка 50%.' },
    services: [
      { cat: 'Мойка', items: [{ n: 'Мойка кузова (ручная, сушка, воск)', price: '26 BYN' }, { n: 'Мойка без сушки', price: '15 BYN' }, { n: 'Комплексная уборка', price: '45 BYN' }] },
      { cat: 'Детейлинг', items: [{ n: 'Полировка фар', price: '60 BYN' }, { n: 'Химчистка кузова (битум, металл. вкрапления)', price: '120 BYN' }, { n: 'Твёрдый воск', price: 'от 200 BYN' }] },
    ],
  },

  fixator: {
    name: 'СТО Фиксатор', short: 'Фиксатор', kind: 'auto', problem: true, city: 'Минский р-н', address: 'Новодворский с/с, ГСПК «Янка»',
    hours: 'График — уточняйте по телефону', work: [9, 19], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 33 661-72-70', ig: 'https://instagram.com/fixator.minsk', tg: 'https://t.me/+375336617270',
    mapUrl: 'https://yandex.by/maps/org/sto_fiksator/182968316012/', accent: '#ef6c00', avatarLetter: 'F',
    greeting: 'Здравствуйте! Я бот СТО «Фиксатор» — опишите, что беспокоит, приложите фото, и выберите время. Мастер посмотрит заявку заранее.',
    services: [
      { cat: 'Диагностика', items: [{ n: 'Компьютерная диагностика', price: null }, { n: 'Диагностика подвески и рулевого', price: null }] },
      { cat: 'Ремонт', items: [{ n: 'Подвеска', price: null }, { n: 'Тормоза, проточка дисков', price: null }, { n: 'Трансмиссия и сцепление', price: null }, { n: 'ГРМ, ГБЦ', price: null }, { n: 'Глушитель', price: null }] },
      { cat: 'ТО и прочее', items: [{ n: 'ТО, замена масла', price: null }, { n: 'Промывка печки (−10%)', price: null }, { n: 'Пескоструй', price: null }] },
    ],
  },

  lightstudio: {
    name: 'Light Studio', short: 'Light Studio', kind: 'studio', city: 'Минск', address: 'Кальварийская ул., 33/5, этаж 2',
    hours: 'До 21:00 (полный график — на карточке)', work: [9, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 29 130-50-00', ig: 'https://instagram.com/lightstudiominsk', tg: null,
    mapUrl: 'https://yandex.by/maps/org/light_studio/132312442902/', accent: '#f5b800', avatarLetter: 'L',
    greeting: 'Здравствуйте! Я бот брони Light Studio на Кальварийской, 33/5 — выберите зал, сколько часов нужно, и свободное окно.',
    arrival: 'Кальварийская, 33/5, 2-й этаж. Парковка бесплатная. Администратор встретит к началу брони — бот напомнит и ему.',
    services: [
      { cat: 'Залы', items: [{ n: 'Зал Cyclorama', price: '120 BYN', dur: '1,5 ч' }, { n: 'Зал Light', price: '140 BYN', dur: '2 ч' }, { n: 'Зал Simple', price: '120 BYN', dur: '2 ч' }] },
      { cat: 'Пакеты', items: [{ n: 'Welcome-зона', price: '120 BYN', dur: '2 ч', fixed: 2 }, { n: 'Киновечер', price: '150 BYN', dur: '3 ч', fixed: 3 }] },
    ],
    priceNote: 'Дополнительно: аренда фотоаппарата — стоимость у администратора.',
  },

  fivefit: {
    name: '5five Fitness', short: '5five', kind: 'fitness', city: 'Минск', address: 'ул. Дунина-Марцинкевича, 3, этаж 2',
    hours: 'До 21:00 (на другой версии карточки — до 23:00; уточняйте)', work: [9, 21], days: [1, 2, 3, 4, 5, 6, 7],
    phone: '+375 44 505-85-85', ig: 'https://instagram.com/5five.fitness', tg: 'https://t.me/fivefitness5',
    mapUrl: 'https://yandex.by/maps/org/5five_fitness/209447701693/', accent: '#e53935', avatarLetter: '5',
    greeting: 'Здравствуйте! Я бот 5five Fitness на Дунина-Марцинкевича, 3 — запишу на пробное занятие или тренировку с тренером.',
    masters: ['Екатерина', 'Алёна'],
    onboard: 'Клуб — на 2-м этаже, Дунина-Марцинкевича, 3. Тренер будет знать, что вы новичок, и подберёт нагрузку. Вопросы до занятия — пишите сюда, перешлю администратору.',
    appNote: '📱 Запись на групповые остаётся в приложении клуба — бот закрывает пробное занятие, вопросы новичков и напоминания.',
    priceNote: '**Абонементы**\n• «Старт» — 129 BYN\n• Безлимит дневной — 149 BYN/мес, полный — 179 BYN/мес\n• PRIME 3 мес — 420 BYN\n• 4 посещения — 100 BYN, 8 посещений — 160 BYN',
    services: [
      { cat: 'Первый визит', masters: [], items: [{ n: 'Пробное занятие', price: '15 BYN', level: true }] },
      { cat: 'Разовое', masters: [], items: [{ n: 'Разовое посещение', price: '30 BYN', level: true }] },
      { cat: 'С тренером', items: [{ n: 'Персональная тренировка', price: '45 BYN', level: true }, { n: 'Сплит-тренировка', price: '70 BYN', level: true }] },
    ],
  },
}

export const getConfig = slug => configs[slug] || configs.demo
