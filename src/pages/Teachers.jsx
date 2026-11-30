import './Page.css';

export default function Teachers() {
  return (
    <div className="page-container">
      <h1 className="page-title">Преподаватели</h1>
      <p className="page-text">
        Наши наставники — практикующие дизайнеры из крупных продуктовых команд. 
        Они делятся реальным опытом, а не только теорией.
      </p>
      <ul className="page-list">
        <li>Анна Смирнова — Lead Designer, 8 лет опыта</li>
        <li>Игорь Петров — Product Designer, 6 лет опыта</li>
        <li>Мария Козлова — UX Researcher, 5 лет опыта</li>
      </ul>
    </div>
  );
}