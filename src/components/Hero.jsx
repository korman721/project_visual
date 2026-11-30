import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="tag">ПРОСТРАНСТВО ДЛЯ НОВОГО</span>
        <h1 className="title">Дизайн, который говорит за себя</h1>
        <p className="subtitle">
          Продуманный подход, ясная навигация и решения, которые помогают двигаться вперёд.
        </p>
        <button className="btn-primary learn-btn">Изучить</button>
      </div>
      <div className="hero-right">
        <div className="image-card">
          <div className="image-inner">
            <div className="circle-pink"></div>
            <div className="circle-white"></div>
          </div>
        </div>
      </div>
    </section>
  );
}