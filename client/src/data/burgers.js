export const burgers = [
  {
    id: 'classic-blu',
    name: 'Classic BLU',
    description: 'Класичний бургер з яловичою котлетою, свіжими овочами та фірмовим соусом BLU.',
    price: 189,
    image: 'https://images.unsplash.com/photo-1610970878459-a0e464d7592b?w=600&h=400&fit=crop',
    ingredients: ['Булочка бріош', 'Яловича котлета 150г', 'Салат', 'Помідор', 'Цибуля', 'Соус BLU', 'Сир чеддер'],
    category: 'класичні',
    popular: true,
  },
  {
    id: 'double-blu',
    name: 'Double BLU',
    description: 'Подвійна яловича котлета для справжніх поціновувачів соковитих бургерів.',
    price: 249,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=400&fit=crop',
    ingredients: ['Булочка бріош', '2× яловича котлета', 'Салат', 'Помідор', 'Бекон', 'Соус BLU', 'Сир чеддер'],
    category: 'класичні',
    popular: true,
  },
  {
    id: 'chicken-blu',
    name: 'Chicken BLU',
    description: 'Хрустка куряча котлета з медово-гірчичним соусом та авокадо.',
    price: 179,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600&h=400&fit=crop',
    ingredients: ['Булочка бріош', 'Куряча котлета', 'Авокадо', 'Салат', 'Помідор', 'Медово-гірчичний соус'],
    category: 'курячі',
    popular: false,
  },
  {
    id: 'bbq-blu',
    name: 'BBQ BLU',
    description: 'Копчений BBQ-смак з карамелізованою цибулею та хрустким беконом.',
    price: 219,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop',
    ingredients: ['Булочка бріош', 'Яловича котлета', 'Бекон', 'Карамелізована цибуля', 'Соус BBQ', 'Сир чеддер'],
    category: 'класичні',
    popular: true,
  },
  {
    id: 'spicy-blu',
    name: 'Spicy BLU',
    description: 'Гострий бургер з перцем халапеньо та соусом шрірача для сміливих.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&h=400&fit=crop',
    ingredients: ['Булочка бріош', 'Яловича котлета', 'Халапеньо', 'Соус шрірача', 'Салат', 'Сир чеддер'],
    category: 'гострі',
    popular: false,
  },
  {
    id: 'veggie-blu',
    name: 'Veggie BLU',
    description: 'Вегетаріанський бургер з котлетою з нуту та запеченими овочами.',
    price: 169,
    image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&h=400&fit=crop',
    ingredients: ['Булочка бріош', 'Котлета з нуту', 'Запечені овочі', 'Салат', 'Соус BLU веган'],
    category: 'вегетаріанські',
    popular: false,
  },
];

export const addons = [
  { id: 'extra-cheese', name: 'Додатковий сир', price: 25 },
  { id: 'extra-bacon', name: 'Додатковий бекон', price: 35 },
  { id: 'extra-patty', name: 'Додаткова котлета', price: 55 },
  { id: 'jalapeno', name: 'Халапеньо', price: 20 },
  { id: 'avocado', name: 'Авокадо', price: 30 },
  { id: 'fries', name: 'Картопля фрі', price: 45 },
];

export const restaurant = {
  name: 'BLUburg',
  tagline: 'Смак синього неба на тарілці',
  address: 'вул. Галицька, 12, м. Галич, Івано-Франківська область',
  phone: '+38 (03472) 2-34-56',
  email: 'hello@bluburg.ua',
  hours: {
    weekdays: 'Пн–Пт: 11:00 – 22:00',
    weekend: 'Сб–Нд: 10:00 – 23:00',
  },
  coordinates: { lat: 49.1206, lng: 24.7253 },
};

export const advantages = [
  {
    title: 'Свіжі інгредієнти',
    text: 'Щодня доставляємо овочі та мʼясо від перевірених постачальників Прикарпаття.',
    icon: '🥬',
  },
  {
    title: 'Готуємо на місці',
    text: 'Кожен бургер збирається після замовлення — жодних заготовок з вчора.',
    icon: '🔥',
  },
  {
    title: 'Фірмовий соус BLU',
    text: 'Авторський рецепт соусу, який робить наш смак неповторним.',
    icon: '💙',
  },
  {
    title: 'Швидкий самовивіз',
    text: 'Замовляйте онлайн і забирайте готове замовлення без черг.',
    icon: '⚡',
  },
];

export const whyUs = [
  'Локальні продукти від фермерів Івано-Франківщини',
  'Власна рецептура соусів та булочок бріош',
  'Прозоре меню з повним складом кожного бургера',
  'Зручне онлайн-замовлення з вибором часу самовивозу',
];
