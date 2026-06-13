const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const burgers = [
  {
    id: 'classic-blu',
    name: 'Classic BLU',
    description: 'Класичний бургер з яловичою котлетою, свіжими овочами та фірмовим соусом BLU.',
    price: 189,
    image: '/images/classic-blu.jpg',
    ingredients: ['Булочка бріош', 'Яловича котлета 150г', 'Салат', 'Помідор', 'Цибуля', 'Соус BLU', 'Сир чеддер'],
    category: 'класичні',
    popular: true,
  },
  {
    id: 'double-blu',
    name: 'Double BLU',
    description: 'Подвійна яловича котлета для справжніх поціновувачів соковитих бургерів.',
    price: 249,
    image: '/images/double-blu.jpg',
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

const addons = [
  { id: 'extra-cheese', name: 'Додатковий сир', price: 25 },
  { id: 'extra-bacon', name: 'Додатковий бекон', price: 35 },
  { id: 'extra-patty', name: 'Додаткова котлета', price: 55 },
  { id: 'jalapeno', name: 'Халапеньо', price: 20 },
  { id: 'avocado', name: 'Авокадо', price: 30 },
  { id: 'fries', name: 'Картопля фрі', price: 45 },
];

const restaurant = {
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

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'BLUburg API' });
});

app.get('/api/burgers', (_req, res) => {
  res.json(burgers);
});

app.get('/api/burgers/:id', (req, res) => {
  const burger = burgers.find((b) => b.id === req.params.id);
  if (!burger) return res.status(404).json({ error: 'Бургер не знайдено' });
  res.json(burger);
});

app.get('/api/addons', (_req, res) => {
  res.json(addons);
});

app.get('/api/restaurant', (_req, res) => {
  res.json(restaurant);
});

function getPrivatBankDate(date = new Date()) {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

app.get('/api/exchange-rates', async (req, res) => {
  const date = req.query.date || getPrivatBankDate();

  try {
    const url = `https://api.privatbank.ua/p24api/exchange_rates?date=${encodeURIComponent(date)}`;
    const response = await fetch(url);

    if (!response.ok) {
      return res.status(502).json({ error: 'Помилка отримання курсу від ПриватБанку' });
    }

    const data = await response.json();
    res.json(data);
  } catch {
    res.status(502).json({ error: 'Не вдалось підключитись до API ПриватБанку' });
  }
});

app.post('/api/orders', (req, res) => {
  const { customerName, phone, items, pickupType, pickupTime, comment, total } = req.body;

  if (!customerName || !phone || !items?.length) {
    return res.status(400).json({ error: 'Заповніть обовʼязкові поля' });
  }

  const order = {
    id: `ORD-${Date.now()}`,
    customerName,
    phone,
    items,
    pickupType,
    pickupTime,
    comment: comment || '',
    total,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  console.log('📦 Нове замовлення:', order);
  res.status(201).json({ success: true, order });
});

const clientDist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDist));
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🍔 BLUburg API працює на http://localhost:${PORT}`);
});
