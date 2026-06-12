import { Link } from 'react-router-dom';
import { restaurant } from '../data/burgers';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <div className="footer__logo">
            <span className="header__logo-blu">BLU</span>
            <span className="header__logo-burg">burg</span>
          </div>
          <p className="footer__tagline">{restaurant.tagline}</p>
        </div>

        <div className="footer__col">
          <h4>Навігація</h4>
          <Link to="/">Головна</Link>
          <Link to="/menu">Меню</Link>
          <Link to="/about">Про нас</Link>
          <Link to="/contacts">Контакти</Link>
        </div>

        <div className="footer__col">
          <h4>Контакти</h4>
          <p>{restaurant.address}</p>
          <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a>
          <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
        </div>

        <div className="footer__col">
          <h4>Графік роботи</h4>
          <p>{restaurant.hours.weekdays}</p>
          <p>{restaurant.hours.weekend}</p>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          <p>© {new Date().getFullYear()} BLUburg. Всі права захищені.</p>
        </div>
      </div>
    </footer>
  );
}
