import { useState } from 'react';
import { useBurgers } from '../context/BurgersContext';
import BurgerCard from '../components/BurgerCard';

export default function Menu() {
  const { burgers, loading } = useBurgers();
  const [activeCategory, setActiveCategory] = useState('всі');

  const categories = ['всі', ...new Set(burgers.map((b) => b.category))];

  const filtered =
    activeCategory === 'всі'
      ? burgers
      : burgers.filter((b) => b.category === activeCategory);

  return (
    <main className="page-menu">
      <div className="container">
        <div className="page-header">
          <h1>Меню</h1>
          <p>Оберіть свій ідеальний бургер — кожен готується свіжо після замовлення</p>
        </div>

        <div className="category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--gray-500)' }}>Завантаження меню...</p>
        ) : (
          <div className="menu-grid">
            {filtered.map((burger) => (
              <BurgerCard key={burger.id} burger={burger} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
