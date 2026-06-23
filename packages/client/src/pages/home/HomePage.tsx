import './HomePage.css';

interface HomePageProps {
  onCreateNew: () => void;
}

export default function HomePage({ onCreateNew }: HomePageProps) {
  return (
    <div className="home-page">
      <header className="home-nav">
        <div className="home-logo">
          <span className="home-logo-icon">🎨</span>
          <span className="home-logo-text">CardLab</span>
        </div>
        <button className="home-nav-cta" onClick={onCreateNew}>Get started</button>
      </header>

      <section className="home-hero">
        <div className="home-hero-badge">✨ Create beautiful cards for every occasion</div>
        <h1 className="home-hero-title">
          Design cards that make moments{' '}
          <span className="home-hero-accent">extra special</span>
        </h1>
        <p className="home-hero-subtitle">
          Create stunning birthday cards, wedding invitations, New Year greetings and more
          with our easy-to-use editor. No design skills needed.
        </p>
        <div className="home-hero-actions">
          <button className="home-btn-primary" onClick={onCreateNew}>
            Create new Card →
          </button>
        </div>
        <div className="home-trust">
          <span>✓ Free to start</span>
          <span>✓ No credit card needed</span>
          <span>✓ Save &amp; edit anytime</span>
        </div>
      </section>
    </div>
  );
}
