import ScrollReveal from './ScrollReveal.jsx';

export default function About() {
  return (
    <section className="about" id="about">
      <ScrollReveal className="about-content" direction="left">
        <h2 className="section-title">About<br /><span className="accent">⊕</span> Project</h2>
        <p className="about-text">
          This project was conceived as a way to make ancient cryptography accessible to everyone, blending technology with cultural heritage.
        </p>
        <p className="about-text">
          The Polybius Square Cipher was invented by the Greek historian Polybius in the 2nd century BC. It converts each letter into a pair of numbers using a 5×5 grid, enabling secret communication across vast distances.
        </p>
        <p className="about-text">
          Creating a balance between a modern, clean interface and the need to respect the historical and cultural context of this ancient art form.
        </p>
      </ScrollReveal>
      <ScrollReveal className="about-image" direction="right">
        <img src="/greek_bust.png" alt="Ancient Greek Scholar" />
        <span className="image-label">Ancient Wisdom</span>
      </ScrollReveal>
    </section>
  );
}
