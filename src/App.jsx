import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Courses from './pages/Courses';
import Teachers from './pages/Teachers';
import Schedule from './pages/Schedule';
import Reviews from './pages/Reviews';
import Enroll from './pages/Enroll';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('Главная');

  const renderContent = () => {
    switch (currentPage) {
      case 'Главная':
        return (
          <>
            <Hero />
            <Features />
          </>
        );
      case 'Курсы':
        return <Courses />;
      case 'Преподаватели':
        return <Teachers />;
      case 'Расписание':
        return <Schedule />;
      case 'Отзывы':
        return <Reviews />;
      case 'Запись':
        return <Enroll />;
      default:
        return (
          <>
            <Hero />
            <Features />
          </>
        );
    }
  };

  return (
    <div className="app-container">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="main-content">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;