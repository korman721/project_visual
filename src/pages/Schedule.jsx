import './Page.css';

export default function Schedule() {
  return (
    <div className="page-container">
      <h1 className="page-title">Расписание</h1>
      <p className="page-text">
        Занятия проходят в вечернее время и по выходным. Расписание обновляется 
        каждые две недели.
      </p>
      <ul className="page-list">
        <li>Понедельник — UI/UX Design (19:00–21:00)</li>
        <li>Среда — Продуктовый дизайн (19:00–21:00)</li>
        <li>Суббота — Воркшоп по дизайн-системам (12:00–15:00)</li>
      </ul>
    </div>
  );
}