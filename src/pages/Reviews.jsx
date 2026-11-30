import './Page.css';

export default function Reviews() {
  return (
    <div className="page-container">
      <h1 className="page-title">Отзывы</h1>
      <p className="page-text">
        Более 500 студентов прошли наши курсы и нашли работу в дизайн-индустрии.
        Вот что они говорят о программе.
      </p>
      <ul className="page-list">
        <li>«Отличная структура курса, много практики» — Алексей</li>
        <li>«Наконец-то понял, как работает UX» — Дарья</li>
        <li>«Помогли собрать портфолио и найти работу» — Никита</li>
      </ul>
    </div>
  );
}