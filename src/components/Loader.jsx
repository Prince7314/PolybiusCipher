import { useEffect, useState } from 'react';

export default function Loader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`page-loader${hidden ? ' hidden' : ''}`}>
      <div className="loader-columns">
        <div className="loader-col" />
        <div className="loader-col" />
        <div className="loader-col" />
        <div className="loader-col" />
        <div className="loader-col" />
      </div>
      <div className="loader-text">Polybius</div>
    </div>
  );
}
