import { useEffect, useRef } from 'react';

export default function Hero({ onNavigate }) {
  const titleRef = useRef(null);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return;
    const text = 'Polybius';
    el.innerHTML = '';
    [...text].forEach((ch, i) => {
      const span = document.createElement('span');
      span.textContent = ch;
      span.style.animationDelay = `${0.3 + i * 0.08}s`;
      el.appendChild(span);
    });
  }, []);

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img src="/parthenon_hero.png" alt="The Parthenon, Athens" />
      </div>
      <div className="hero-content">
        <div className="hero-meta">
          {[
            ['Type', 'Cryptography'],
            ['Origin', 'Ancient Greece'],
            ['Era', '200 BC'],
            ['Method', '5×5 Grid'],
            ['Tool', 'Java Package'],
          ].map(([label, value]) => (
            <div className="hero-meta-item" key={label}>
              <span className="hero-meta-label">{label}</span>
              <span className="hero-meta-value">{value}</span>
            </div>
          ))}
        </div>
        <div className="hero-title-wrap">
          <h1
            className="hero-title"
            ref={titleRef}
            title="Enter the Cipher Tool"
            onClick={() => onNavigate('cipher')}
          />
          <div className="hero-description">
            Seamless and historically immersive encryption experience for cryptography enthusiasts, blending ancient Greek methods with modern technology.
          </div>
        </div>
      </div>
    </section>
  );
}
