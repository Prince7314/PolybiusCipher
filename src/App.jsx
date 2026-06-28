import { useState, useCallback } from 'react';
import Loader from './components/Loader.jsx';
import Particles from './components/Particles.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import PolybiusGrid from './components/PolybiusGrid.jsx';
import CTA from './components/CTA.jsx';
import CipherTool from './components/CipherTool.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [page, setPage] = useState('landing');

  const navigate = useCallback((target) => {
    setPage(target);
    window.scrollTo(0, 0);
    document.body.style.overflow = '';
  }, []);

  return (
    <>
      <Loader />
      <Particles />

      {page === 'landing' && (
        <>
          <Navbar onNavigate={navigate} />
          <main className="landing-page">
            <Hero onNavigate={navigate} />
            <About />
            <div className="greek-pattern" />
            <PolybiusGrid />
            <div className="greek-pattern" />
            <CTA onNavigate={navigate} />
          </main>
        </>
      )}

      {page === 'cipher' && (
        <CipherTool onBack={() => navigate('landing')} />
      )}

      <Footer onNavigate={navigate} />
    </>
  );
}
