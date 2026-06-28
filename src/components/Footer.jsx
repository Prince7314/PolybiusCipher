export default function Footer({ onNavigate }) {
  const handleLandingLink = (e, hash) => {
    e.preventDefault();
    onNavigate('landing');
    setTimeout(() => {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">ΠΟΛΥΒΙΟΣ</div>
        <ul className="footer-links">
          <li><a href="#hero" onClick={(e) => handleLandingLink(e, '#hero')}>Home</a></li>
          <li><a href="#about" onClick={(e) => handleLandingLink(e, '#about')}>About</a></li>
          <li><a href="#grid" onClick={(e) => handleLandingLink(e, '#grid')}>The Square</a></li>
          <li><a href="#" onClick={(e) => { e.preventDefault(); onNavigate('cipher'); }}>Cipher Tool</a></li>
        </ul>
      </div>
      <div className="footer-divider" />
      <div className="footer-bottom">
        <span className="footer-copy">© 2026 POLYBIUS CIPHER — ALL RIGHTS RESERVED</span>
        <span className="footer-credit">Inspired by Ancient Greek Cryptography</span>
      </div>
    </footer>
  );
}
