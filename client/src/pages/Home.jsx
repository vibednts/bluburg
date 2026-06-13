import { Link } from 'react-router-dom';
import { advantages, whyUs, restaurant } from '../data/burgers';
import { useBurgers } from '../context/BurgersContext';
import BurgerCarousel from '../components/BurgerCarousel';

// Збільшуй версію після заміни файлу hero-burger.jpg — інакше браузер покаже стару кешовану картинку
const HERO_IMAGE = `https://lh3.googleusercontent.com/d/1bMstOeFvKBGlmIRotHyPNI03drAXYUBz`;

export default function Home() {
  const { burgers } = useBurgers();

  return (
    <main>
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content bento-card">
            <span className="hero__label">Бургерна · Галич</span>
            <h1 className="hero__title">
              <span className="hero__blu">BLU</span>burg
            </h1>
            <p className="hero__subtitle">{restaurant.tagline}</p>
            <p className="hero__text">
              Соковиті бургери з яловичими та курячими котлетами, авторські соуси
              та свіжі овочі — все це в серці Галича. Замовляйте онлайн і забирайте
              готове замовлення без черг.
            </p>
            <div className="hero__actions">
              <Link to="/menu" className="btn btn--primary btn--lg">Переглянути меню</Link>
              <Link to="/about" className="btn btn--outline btn--lg">Дізнатись більше</Link>
            </div>
          </div>
          <div className="hero__visual bento-card">
            <img
              src={HERO_IMAGE}
              alt="Бургер BLUburg"
              className="hero__image"
            />
          </div>
        </div>
      </section>

      <section className="advantages-section">
        <div className="container">
          <div className="section-header">
            <h2>Наші переваги</h2>
            <p>Чому гості повертаються до BLUburg знову і знову</p>
          </div>
          <div className="advantages-grid">
            {advantages.map((item, i) => (
              <div key={item.title} className={`advantage-card bento-card ${i === 0 ? 'advantage-card--wide' : ''}`}>
                <span className="advantage-card__icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gallery-section">
        <div className="container">
          <div className="gallery-grid">
            {burgers.slice(0, 4).map((burger) => (
              <div key={burger.id} className="gallery-item bento-card">
                <img src={burger.image} alt={burger.name} loading="lazy" />
                <div className="gallery-item__overlay">
                  <span>{burger.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BurgerCarousel burgers={burgers} />

      <section className="why-section">
        <div className="container">
          <div className="why-grid">
            <div className="why-content bento-card">
              <h2>Чому обирають BLUburg?</h2>
              <ul className="why-list">
                {whyUs.map((item) => (
                  <li key={item}>
                    <span className="why-check">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/menu" className="btn btn--primary">Замовити зараз</Link>
            </div>
            <div className="why-image bento-card">
              <img
                src="https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=600&h=500&fit=crop"
                alt="Кухня BLUburg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="contacts-preview">
        <div className="container">
          <div className="contacts-preview__grid">
            <div className="contacts-preview__card bento-card">
              <h3>📍 Адреса</h3>
              <p>{restaurant.address}</p>
            </div>
            <div className="contacts-preview__card bento-card">
              <h3>📞 Телефон</h3>
              <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a>
            </div>
            <div className="contacts-preview__card bento-card">
              <h3>🕐 Графік</h3>
              <p>{restaurant.hours.weekdays}</p>
              <p>{restaurant.hours.weekend}</p>
            </div>
            <Link to="/contacts" className="contacts-preview__card bento-card contacts-preview__cta">
              <h3>Контакти →</h3>
              <p>Карта, email та детальна інформація</p>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
