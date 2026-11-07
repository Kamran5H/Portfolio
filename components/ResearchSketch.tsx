/**
 * Conceptual water-splitting sketch for the MPhil card: a MOF-coated anode
 * evolving O₂ (OER) and a cathode evolving H₂ (HER), with a schematic
 * polarisation curve. Illustrative only — no measured data.
 */
export default function ResearchSketch() {
  const o2 = [
    [70, 0],
    [86, 1.1],
    [60, 2.2],
    [94, 0.6],
    [76, 1.7],
  ];
  const h2 = [
    [222, 0.3],
    [236, 1.4],
    [214, 2.4],
    [244, 0.9],
    [228, 2],
    [250, 2.8],
  ];
  return (
    <figure className="research-sketch">
      <svg viewBox="0 0 420 150" role="img" aria-labelledby="sketch-title">
        <title id="sketch-title">
          Illustrative water-splitting cell: oxygen evolution at a MOF-coated
          anode, hydrogen evolution at the cathode, and a schematic polarisation
          curve.
        </title>
        {/* electrolyte */}
        <path d="M30 40h250v96H30z" className="sketch-cell" />
        <path d="M30 58h250" className="sketch-meniscus" />
        {/* anode with MOF lattice */}
        <rect
          x="58"
          y="22"
          width="44"
          height="100"
          rx="3"
          className="sketch-electrode"
        />
        {[0, 1, 2, 3].map((r) =>
          [0, 1].map((c) => (
            <g key={`${r}-${c}`}>
              <circle
                cx={70 + c * 20}
                cy={70 + r * 14}
                r="3.4"
                className={
                  r === 2 && c === 1
                    ? "sketch-ce"
                    : c
                      ? "sketch-co"
                      : "sketch-ni"
                }
              />
            </g>
          )),
        )}
        <path
          d="M70 70v42M90 70v42M70 77h20M70 91h20M70 105h20"
          className="sketch-linker"
        />
        {/* cathode */}
        <rect
          x="208"
          y="22"
          width="44"
          height="100"
          rx="3"
          className="sketch-electrode"
        />
        {o2.map(([x, d], i) => (
          <circle
            key={`o${i}`}
            cx={x}
            cy="66"
            r={3 + (i % 2)}
            className="sketch-bubble"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
        {h2.map(([x, d], i) => (
          <circle
            key={`h${i}`}
            cx={x}
            cy="66"
            r={2 + (i % 2)}
            className="sketch-bubble sketch-bubble-h"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
        <text x="80" y="16" className="sketch-label" textAnchor="middle">
          OER · O₂
        </text>
        <text x="230" y="16" className="sketch-label" textAnchor="middle">
          HER · H₂
        </text>
        <text x="155" y="100" className="sketch-label" textAnchor="middle">
          H₂O
        </text>
        {/* polarisation curve */}
        <path d="M304 128V34M304 128h96" className="sketch-axis" />
        <path
          d="M308 124c40 0 52-2 64-14s16-40 24-74"
          className="sketch-curve"
        />
        <path
          d="M308 124c30 0 40-2 50-14s14-40 20-74"
          className="sketch-curve sketch-curve-ce"
        />
        <text x="398" y="142" className="sketch-label" textAnchor="end">
          E
        </text>
        <text x="298" y="40" className="sketch-label" textAnchor="end">
          j
        </text>
      </svg>
      <figcaption>
        Conceptual sketch, not measured data. The dashed curve shows how a shift
        in onset potential would appear on a polarisation plot.
      </figcaption>
    </figure>
  );
}
