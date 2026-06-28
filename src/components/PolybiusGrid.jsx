import ScrollReveal from './ScrollReveal.jsx';

export default function PolybiusGrid() {
  const rows = [
    ['A', 'B', 'C', 'D', 'E'],
    ['F', 'G', 'H', 'I/J', 'K'],
    ['L', 'M', 'N', 'O', 'P'],
    ['Q', 'R', 'S', 'T', 'U'],
    ['V', 'W', 'X', 'Y', 'Z'],
  ];

  return (
    <section className="polybius-grid-section" id="grid">
      <ScrollReveal><h2 className="grid-section-title">The Polybius Square</h2></ScrollReveal>
      <ScrollReveal>
        <p className="grid-section-sub">
          The cipher encodes letters into coordinate pairs using this classical 5×5 grid. Note that I and J share the same position.
        </p>
      </ScrollReveal>
      <ScrollReveal>
        <div className="polybius-table-wrap">
          <table className="polybius-table">
            <thead>
              <tr>
                <th className="corner" />
                {[1,2,3,4,5].map(n => <th key={n}>{n}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri}>
                  <th>{ri + 1}</th>
                  {row.map((cell, ci) => <td key={ci}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ScrollReveal>
    </section>
  );
}
