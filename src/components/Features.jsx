import './Features.css';

const features = [
  { id: '01', title: 'Идея' },
  { id: '02', title: 'Подход' },
  { id: '03', title: 'Результат' },
];

export default function Features() {
  return (
    <section className="features">
      {features.map((item) => (
        <div key={item.id} className="feature-card">
          <span className="feature-id">{item.id}</span>
          <span className="feature-title">{item.title}</span>
        </div>
      ))}
    </section>
  );
}