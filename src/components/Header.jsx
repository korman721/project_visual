import './Header.css';

const navItems = ['Главная', 'Курсы', 'Преподаватели', 'Расписание', 'Отзывы', 'Запись'];

export default function Header({ currentPage, setCurrentPage }) {
  return (
    <header className="header">
      <div className="logo">EDU / LAB</div>
      <nav className="nav">
        {navItems.map((item) => (
          <button
            key={item}
            className={`nav-link ${currentPage === item ? 'active' : ''}`}
            onClick={() => setCurrentPage(item)}
          >
            {item}
          </button>
        ))}
      </nav>
      <button className="btn btn-primary start-btn" onClick={() => setCurrentPage('Запись')}>
        Начать
      </button>
    </header>
  );
}