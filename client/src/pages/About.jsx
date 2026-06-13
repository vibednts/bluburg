import { restaurant } from '../data/burgers';

export default function About() {
  return (
    <main className="page-about">
      <div className="container">
        <div className="page-header">
          <h1>Про BLUburg</h1>
          <p>Історія, філософія та цінності нашої бургерної</p>
        </div>

        <div className="about-hero bento-card">
          <div className="about-hero__text">
            <h2>Звідки прийшла ідея?</h2>
            <p>
              BLUburg народився з простої думки: у Галичі заслуговує на справжню
              бургерну, де кожен бургер — це маленький шедевр. Назва поєднує
              «BLU» — колір неба над Прикарпаттям — і «burg» від burger. Ми
              відкрили двері, щоб дарувати гостям смак, який запамʼятовується.
            </p>
            <p>
              Ідея виникла після подорожей містами України, де ми шукали
              бургер, який поєднує якість інгредієнтів, чесну ціну та затишну
              атмосферу. Так зʼявився BLUburg — бургерна, створена з любовʼю
              до своєї землі.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=400&fit=crop"
            alt="Бургер BLUburg"
            className="about-hero__image"
          />
        </div>

        <div className="about-grid">
          <div className="about-card bento-card">
            <span className="about-card__icon">🍳</span>
            <h3>Як ми готуємо</h3>
            <p>
              Котлети смажимо на грилі при температурі 200°C — це дає
              хрустку скоринку та соковину всередині. Булочки бріош
              випікаємо щодня. Овочі миємо та нарізаємо безпосередньо перед
              збиранням бургера. Жодних напівфабрикатів.
            </p>
          </div>

          <div className="about-card bento-card">
            <span className="about-card__icon">🌿</span>
            <h3>Звідки продукти</h3>
            <p>
              Мʼясо — від локальних фермерів Івано-Франківської області.
              Овочі — з ринків Галича та навколишніх сіл. Сир та молочні
              продукти — від перевірених виробників Прикарпаття. Ми
              підтримуємо місцевих постачальників.
            </p>
          </div>

          <div className="about-card bento-card">
            <span className="about-card__icon">💙</span>
            <h3>Наша філософія</h3>
            <p>
              Прозорість, якість і повага до гостя. Ми не приховуємо склад
              страв, не економимо на інгредієнтах і завжди готуємо так, ніби
              бургер замовляємо для себе. BLUburg — це не просто їжа, це
              досвід.
            </p>
          </div>

          <div className="about-card bento-card about-card--highlight">
            <h3>Цифри BLUburg</h3>
            <div className="about-stats">
              <div className="about-stat">
                <span className="about-stat__num">6</span>
                <span className="about-stat__label">видів бургерів</span>
              </div>
              <div className="about-stat">
                <span className="about-stat__num">100%</span>
                <span className="about-stat__label">свіжі інгредієнти</span>
              </div>
              <div className="about-stat">
                <span className="about-stat__num">15 хвилин</span>
                <span className="about-stat__label">середній час приготування</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-location bento-card">
          <h3>Ми в Галичі</h3>
          <p>{restaurant.address}</p>
          <p className="about-location__note">
            Завітайте до нас або замовляйте онлайн з самовивозом — ми завжди раді вас бачити!
          </p>
        </div>
      </div>
    </main>
  );
}
