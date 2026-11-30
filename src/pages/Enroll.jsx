import './Page.css';

export default function Enroll() {
  return (
    <div className="page-container">
      <h1 className="page-title">Запись на курс</h1>
      <p className="page-text">
        Оставь заявку, и мы свяжемся с тобой в течение одного рабочего дня. 
        Расскажем о формате обучения и поможем выбрать подходящую программу.
      </p>
      <ul className="page-list">
        <li>Шаг 1 — Оставь заявку</li>
        <li>Шаг 2 — Пройди короткое интервью</li>
        <li>Шаг 3 — Начни обучение</li>
      </ul>
    </div>
  );
}