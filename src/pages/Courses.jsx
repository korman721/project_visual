import './Page.css';

export default function Courses() {
  return (
    <div className="page-container">
      <h1 className="page-title">Наши курсы</h1>
      <p className="page-text">
        Мы предлагаем программы обучения для дизайнеров любого уровня — от базового 
        UX/UI до продвинутого продуктового дизайна.
      </p>
      <ul className="page-list">
        <li>UI/UX Design — 3 месяца</li>
        <li>Продуктовый дизайн — 4 месяца</li>
        <li>Дизайн-системы — 2 месяца</li>
      </ul>
    </div>
  );
}