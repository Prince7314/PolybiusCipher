import ScrollReveal from './ScrollReveal.jsx';

export default function CTA({ onNavigate }) {
  return (
    <section className="cta-section" id="cta">
      <ScrollReveal><h2 className="cta-title">Begin Your Journey</h2></ScrollReveal>
      <ScrollReveal>
        <p className="cta-subtitle">
          Step into the world of ancient cryptography. Encrypt and decrypt messages using the legendary Polybius Square cipher.
        </p>
      </ScrollReveal>
      <ScrollReveal>
        <a
          href="#"
          className="btn-primary"
          onClick={(e) => { e.preventDefault(); onNavigate('cipher'); }}
        >
          <span>Enter The Cipher</span>
          <svg className="btn-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </ScrollReveal>
    </section>
  );
}
