import { useState } from 'react';
import { addons } from '../data/burgers';
import { useCart } from '../context/CartContext';
import Price from './Price';

export default function BurgerModal({ burger, onClose }) {
  const { addItem } = useCart();
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const toggleAddon = (addon) => {
    setSelectedAddons((prev) =>
      prev.find((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    );
  };

  const addonsTotal = selectedAddons.reduce((s, a) => s + a.price, 0);
  const unitPrice = burger.price + addonsTotal;
  const total = unitPrice * quantity;

  const handleAdd = () => {
    addItem(burger, selectedAddons, quantity);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal bento-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Закрити">×</button>

        <div className="modal__grid">
          <img src={burger.image} alt={burger.name} className="modal__image" />

          <div className="modal__content">
            <h2>{burger.name}</h2>
            <p className="modal__desc">{burger.description}</p>

            <div className="modal__section">
              <h4>Інгредієнти</h4>
              <ul className="modal__ingredients">
                {burger.ingredients.map((ing) => (
                  <li key={ing}>{ing}</li>
                ))}
              </ul>
            </div>

            <div className="modal__section">
              <h4>Додатки</h4>
              <div className="modal__addons">
                {addons.map((addon) => (
                  <label key={addon.id} className="addon-chip">
                    <input
                      type="checkbox"
                      checked={selectedAddons.some((a) => a.id === addon.id)}
                      onChange={() => toggleAddon(addon)}
                    />
                    <span>{addon.name}</span>
                    <span className="addon-chip__price">+<Price amount={addon.price} /></span>
                  </label>
                ))}
              </div>
            </div>

            <div className="modal__footer">
              <div className="quantity-control">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                <span>{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <div className="modal__total">
                <span className="modal__total-label">Разом:</span>
                <Price amount={total} className="modal__total-price" />
              </div>
              <button className="btn btn--primary btn--full" onClick={handleAdd}>
                Додати в кошик
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
