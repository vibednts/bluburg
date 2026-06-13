import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Price from './Price';

export default function BurgerCarousel({ burgers }) {
  const [current, setCurrent] = useState(0);
  const items = burgers.filter((b) => b.popular);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [items.length]);

  if (!items.length) return null;

  const burger = items[current];

  return (
    <section className="carousel-section">
      <div className="container">
        <div className="section-header">
          <h2>Наші бургери</h2>
          <p>Найпопулярніші позиції від BLUburg</p>
        </div>

        <div className="carousel bento-card">
          <div className="carousel__slide">
            <img src={burger.image} alt={burger.name} className="carousel__image" />
            <div className="carousel__info">
              <span className="carousel__badge">Хіт продажів</span>
              <h3>{burger.name}</h3>
              <p>{burger.description}</p>
              <div className="carousel__bottom">
                <Price amount={burger.price} className="carousel__price" />
                <Link to="/menu" className="btn btn--primary">Переглянути меню</Link>
              </div>
            </div>
          </div>

          <div className="carousel__dots">
            {items.map((_, i) => (
              <button
                key={i}
                className={`carousel__dot ${i === current ? 'active' : ''}`}
                onClick={() => setCurrent(i)}
                aria-label={`Слайд ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
