import { useState } from 'react';
import { useCart } from '../context/CartContext';
import BurgerModal from './BurgerModal';

export default function BurgerCard({ burger }) {
  const { addItem } = useCart();
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <article className="burger-card bento-card">
        <div className="burger-card__image-wrap">
          <img src={burger.image} alt={burger.name} className="burger-card__image" loading="lazy" />
          {burger.popular && <span className="burger-card__badge">Хіт</span>}
        </div>
        <div className="burger-card__body">
          <h3 className="burger-card__name">{burger.name}</h3>
          <p className="burger-card__desc">{burger.description}</p>
          <div className="burger-card__footer">
            <span className="burger-card__price">{burger.price} ₴</span>
            <div className="burger-card__actions">
              <button className="btn btn--outline btn--sm" onClick={() => setShowModal(true)}>
                Деталі
              </button>
              <button className="btn btn--primary btn--sm" onClick={() => addItem(burger)}>
                Купити
              </button>
            </div>
          </div>
        </div>
      </article>

      {showModal && (
        <BurgerModal burger={burger} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
