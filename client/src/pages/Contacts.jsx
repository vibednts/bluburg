import { restaurant } from '../data/burgers';

export default function Contacts() {
  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10500!2d${restaurant.coordinates.lng}!3d${restaurant.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDnCsDA3JzE0LjIiTiAyNMKwNDMnMzEuMSJF!5e0!3m2!1suk!2sua!4v1`;

  return (
    <main className="page-contacts">
      <div className="container">
        <div className="page-header">
          <h1>Контакти</h1>
          <p>Знайдіть нас у Галичі або звʼяжіться з нами</p>
        </div>

        <div className="contacts-grid">
          <div className="contacts-info">
            <div className="contact-card bento-card">
              <span className="contact-card__icon">📍</span>
              <h3>Адреса</h3>
              <p>{restaurant.address}</p>
            </div>

            <div className="contact-card bento-card">
              <span className="contact-card__icon">📞</span>
              <h3>Телефон</h3>
              <a href={`tel:${restaurant.phone.replace(/\s/g, '')}`}>{restaurant.phone}</a>
            </div>

            <div className="contact-card bento-card">
              <span className="contact-card__icon">✉️</span>
              <h3>Email</h3>
              <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
            </div>

            <div className="contact-card bento-card">
              <span className="contact-card__icon">🕐</span>
              <h3>Графік роботи</h3>
              <p>{restaurant.hours.weekdays}</p>
              <p>{restaurant.hours.weekend}</p>
            </div>
          </div>

          <div className="contacts-map bento-card">
            <iframe
              title="BLUburg на карті — Галич"
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0, borderRadius: 'inherit', minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
