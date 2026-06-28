import { useState, useEffect } from 'react';

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMenu = () => {
    setMenuOpen(prev => {
      document.body.style.overflow = !prev ? 'hidden' : '';
      return !prev;
    });
  };

  const handleCipherClick = (e) => {
    e.preventDefault();
    closeMenu();
    onNavigate('cipher');
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <a href="#" className="nav-logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          ΠΟΛΥΒΙΟΣ
        </a>
        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#grid">The Square</a></li>
          <li><a href="#cta" onClick={handleCipherClick}>Try Cipher</a></li>
        </ul>
        <button className={`nav-burger${menuOpen ? ' active' : ''}`} onClick={toggleMenu} aria-label="Toggle Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-nav${menuOpen ? ' active' : ''}`}>
        <a href="#hero" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#grid" onClick={closeMenu}>The Square</a>
        <a href="#" onClick={handleCipherClick}>Try Cipher</a>
      </div>
    </>
  );
}
