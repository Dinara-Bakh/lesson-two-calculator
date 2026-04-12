import PixelSnow from './PixelSnow.jsx';

export default function App() {
  return (
    <>
      <div className="bg-stage" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <header className="site-header">
        <a href="/" className="site-logo">
          Семья & Бюджет
        </a>
        <nav className="site-nav" aria-label="Основное меню">
          <a href="/" className="is-active">
            Главная
          </a>
          <a href="/converter.html">Конвертер</a>
          <a href="/budget.html">Учёт</a>
        </nav>
      </header>

      <main className="page-shell">
        <section className="landing-hero landing-hero--snow">
          <div className="landing-hero-visual" style={{ width: '100%', height: '600px', position: 'relative' }}>
            <PixelSnow
              color="#ffffff"
              flakeSize={0.01}
              minFlakeSize={1.25}
              pixelResolution={200}
              speed={1.25}
              density={0.3}
              direction={125}
              brightness={1}
              depthFade={8}
              farPlane={20}
              gamma={0.4545}
              variant="square"
            />
          </div>
          <div className="landing-hero-content">
            <h1>Деньги под контролем — без лишних приложений</h1>
            <p className="lead">
              Простой веб-инструмент для семьи: актуальные курсы валют с графиком и личный учёт доходов и
              расходов. Всё работает в браузере; данные бюджета хранятся только у вас на устройстве.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="/converter.html">
                Открыть конвертер
              </a>
              <a className="btn btn-ghost" href="/budget.html">
                Вести учёт
              </a>
            </div>
          </div>
        </section>

        <p className="section-title">Возможности</p>
        <div className="feature-grid">
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">
              💱
            </span>
            <h2>Конвертер валют</h2>
            <p>
              Мгновенный пересчёт при вводе, обмен валют одной кнопкой, история курса за 30 дней на графике
              (для поддерживаемых пар).
            </p>
            <a className="btn btn-ghost" href="/converter.html">
              Перейти
            </a>
          </article>
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">
              📒
            </span>
            <h2>Учёт доходов и расходов</h2>
            <p>
              Добавляйте операции, смотрите баланс и сводку. Экспорт и импорт JSON — чтобы не потерять данные
              при смене браузера.
            </p>
            <a className="btn btn-ghost" href="/budget.html">
              Перейти
            </a>
          </article>
          <article className="feature-card">
            <span className="feature-icon" aria-hidden="true">
              🔒
            </span>
            <h2>Без регистрации</h2>
            <p>
              Сайт статический: откройте файлы локально или разместите на любом хостинге статики. Курсы
              подгружаются с публичных API.
            </p>
            <a className="btn btn-ghost" href="#howto">
              Как запустить
            </a>
          </article>
        </div>

        <footer className="site-footer" id="howto">
          <p>
            Проект в репозитории: откройте <code>index.html</code> в браузере или поднимите любой статический
            сервер.
          </p>
          <p>Курсы: Exchange Rate API и Frankfurter · только для личного использования</p>
        </footer>
      </main>
    </>
  );
}
