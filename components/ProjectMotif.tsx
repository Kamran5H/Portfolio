import type { ReactNode } from "react";

/**
 * One original line drawing per project (viewBox 360×150, content between the
 * rules at y=20 and y=130). `s` is the active workflow stage (0–2) and moves
 * the accent through the drawing, so each stage button visibly changes the
 * illustration. All colours come from theme tokens via the graphic-* classes.
 */
const node = (s: number, i: number) =>
  s === i ? "graphic-active-node" : "graphic-node";
const sheet = (s: number, i: number) =>
  s === i ? "graphic-sheet" : "graphic-sheet-back";
const Label = ({
  x,
  y,
  t,
  end,
}: {
  x: number;
  y: number;
  t: string;
  end?: boolean;
}) => (
  <text
    x={x}
    y={y}
    className="graphic-label"
    textAnchor={end ? "end" : "start"}
  >
    {t}
  </text>
);
const Check = ({ x, y, on }: { x: number; y: number; on: boolean }) => (
  <>
    <circle
      cx={x}
      cy={y}
      r="13"
      className={on ? "graphic-active-node" : "graphic-disc"}
    />
    <path
      d={`m${x - 6} ${y} 4 4 8-9`}
      className={on ? "graphic-stroke-inverse" : "graphic-stroke"}
    />
  </>
);
const Window = ({
  x,
  y,
  w,
  h,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
}) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="5" className="graphic-sheet" />
    <path d={`M${x} ${y + 15}h${w}`} className="graphic-rule" />
    {[0, 1, 2].map((i) => (
      <circle
        key={i}
        cx={x + 10 + i * 8}
        cy={y + 7.5}
        r="2.2"
        className="graphic-disc"
      />
    ))}
  </>
);

export const MOTIFS: Record<string, (s: number) => ReactNode> = {
  /* sources → relevance filter → citation record */
  "articles-downloader": (s) => (
    <>
      {[38, 66, 94].map((y, i) => (
        <g key={y}>
          <rect
            x="34"
            y={y - 11}
            width="78"
            height="22"
            rx="11"
            className="graphic-sheet"
          />
          <circle
            cx="48"
            cy={y}
            r="4.5"
            className={s === 0 ? "graphic-active-node" : "graphic-node"}
          />
          <path d={`M58 ${y}h${[40, 30, 36][i]}`} className="graphic-stroke" />
          <path
            d={`M112 ${y}C140 ${y} 140 75 166 75`}
            className="graphic-stroke graphic-faint"
          />
        </g>
      ))}
      <path
        d="M166 52h44l-14 24v22l-16 8V76z"
        className={s === 1 ? "graphic-fill-accent" : "graphic-sheet"}
      />
      <path d="M210 75h28" className="graphic-stroke" />
      <rect
        x="238"
        y="34"
        width="70"
        height="84"
        rx="3"
        className="graphic-sheet"
      />
      <path d="M250 50h46M250 62h38M250 74h44" className="graphic-stroke" />
      <path d="M250 92h24" className="graphic-accent" />
      <Check x={308} y={36} on={s === 2} />
      <Label x={34} y={124} t="9 SOURCES" />
      <Label x={308} y={124} t=".bib .ris" end />
    </>
  ),

  /* speech bubbles gathered under a campus pediment */
  "qau-kalam": (s) => (
    <>
      <path
        d="M232 52 280 30l48 22z"
        className={s === 2 ? "graphic-fill-accent" : "graphic-sheet"}
      />
      <path
        d="M236 52h88M242 56v52M262 56v52M298 56v52M318 56v52M232 110h96"
        className="graphic-stroke"
      />
      <rect
        x="40"
        y="34"
        width="96"
        height="34"
        rx="12"
        className={sheet(s, 0)}
      />
      <path d="M56 68l-6 12 18-12" className="graphic-sheet" />
      <path d="M54 46h66M54 56h44" className="graphic-stroke" />
      <rect
        x="110"
        y="78"
        width="96"
        height="34"
        rx="12"
        className={sheet(s, 1)}
      />
      <path d="M190 112l6 12-18-12" className="graphic-sheet" />
      <path d="M124 90h66M124 100h40" className="graphic-stroke" />
      <circle cx="160" cy="44" r="9" className={node(s, 0)} />
      <circle cx="94" cy="98" r="9" className={node(s, 1)} />
    </>
  ),

  /* sun rising over a three-item day */
  "subah-taskbook": (s) => (
    <>
      <defs>
        <clipPath id="subah-sky">
          <rect x="40" y="20" width="160" height="70" />
        </clipPath>
      </defs>
      <g clipPath="url(#subah-sky)">
        <circle
          cx="120"
          cy={96 - s * 18}
          r="26"
          className="graphic-fill-accent"
        />
        {[-150, -120, -90, -60, -30].map((a) => (
          <path
            key={a}
            d={`M${120 + 34 * Math.cos((a * Math.PI) / 180)} ${96 - s * 18 + 34 * Math.sin((a * Math.PI) / 180)}l${8 * Math.cos((a * Math.PI) / 180)} ${8 * Math.sin((a * Math.PI) / 180)}`}
            className="graphic-gold"
          />
        ))}
      </g>
      <path d="M40 90h160" className="graphic-stroke" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect
            x="222"
            y={38 + i * 26}
            width="12"
            height="12"
            rx="2"
            className={i <= s ? "graphic-active-node" : "graphic-sheet"}
          />
          <path
            d={`M244 ${44 + i * 26}h${[70, 56, 80][i]}`}
            className={
              i <= s ? "graphic-stroke graphic-faint" : "graphic-stroke"
            }
          />
        </g>
      ))}
      <Label x={40} y={112} t="TODAY → TOMORROW" />
    </>
  ),

  /* config file → structured review outline */
  reviewforge: (s) => (
    <>
      <rect
        x="46"
        y="32"
        width="92"
        height="88"
        rx="3"
        className={sheet(s, 0)}
      />
      <Label x={56} y={48} t="review.yaml" />
      <path
        d="M56 62h20m6 0h34M64 74h24m6 0h22M64 86h30m6 0h14M56 98h18m6 0h40"
        className="graphic-stroke"
      />
      <circle
        cx="180"
        cy="76"
        r="18"
        className={s === 1 ? "graphic-fill-accent" : "graphic-sheet"}
      />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <path
          key={a}
          d={`M${180 + 18 * Math.cos((a * Math.PI) / 180)} ${76 + 18 * Math.sin((a * Math.PI) / 180)}l${6 * Math.cos((a * Math.PI) / 180)} ${6 * Math.sin((a * Math.PI) / 180)}`}
          className="graphic-stroke"
        />
      ))}
      <path d="M138 76h16m52 0h16" className="graphic-stroke" />
      <rect
        x="222"
        y="28"
        width="96"
        height="96"
        rx="3"
        className={sheet(s, 2)}
      />
      <path d="M234 44h40" className="graphic-accent" />
      <path
        d="M234 58h70M244 68h58M244 78h50M234 92h70M244 102h46M244 112h56"
        className="graphic-stroke"
      />
    </>
  ),

  /* open lab notebook with a flask sketch */
  "research-daybook": (s) => (
    <>
      <path
        d="M180 36c-30-10-70-10-110 0v86c40-10 80-10 110 0z"
        className={sheet(s, 0)}
      />
      <path
        d="M180 36c30-10 70-10 110 0v86c-40-10-80-10-110 0z"
        className={sheet(s, 1)}
      />
      <path d="M180 36v86" className="graphic-stroke" />
      <path
        d="M86 54h72M86 66h60M86 78h70M86 90h48"
        className="graphic-stroke"
      />
      <path
        d="M226 50v18l-16 28h44l-16-28V50m-16 0h16"
        className="graphic-stroke"
      />
      <path
        d="M215 88h34l-5-9h-24z"
        className={s === 2 ? "graphic-fill-accent" : "graphic-disc"}
      />
      <rect
        x="276"
        y="26"
        width="18"
        height="30"
        rx="2"
        className="graphic-fill-gold"
      />
      <Label x={86} y={108} t="DAY 128" />
    </>
  ),

  /* periodic lattice cube, locked */
  "private-comp-chem": (s) => {
    const f = [
      [130, 40],
      [210, 40],
      [210, 110],
      [130, 110],
    ];
    const b = f.map(([x, y]) => [x + 36, y - 14]);
    return (
      <>
        <path
          d={`M${f.map((p) => p.join(" ")).join("L")}Z`}
          className="graphic-stroke"
        />
        <path
          d={`M${b.map((p) => p.join(" ")).join("L")}Z`}
          className="graphic-stroke graphic-faint"
        />
        {f.map(([x, y], i) => (
          <path
            key={i}
            d={`M${x} ${y}L${b[i][0]} ${b[i][1]}`}
            className="graphic-stroke graphic-faint"
          />
        ))}
        {[...f, ...b].map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i < 4 ? 7 : 5}
            className={i % 3 === s ? "graphic-active-node" : "graphic-node"}
          />
        ))}
        <circle cx="188" cy="68" r="10" className="graphic-fill-gold" />
        <rect
          x="276"
          y="70"
          width="34"
          height="28"
          rx="4"
          className="graphic-sheet"
        />
        <path d="M282 70v-9a11 11 0 0 1 22 0v9" className="graphic-stroke" />
        <circle cx="293" cy="84" r="3" className="graphic-node" />
        <Label x={276} y={116} t="PRIVATE" />
      </>
    );
  },

  /* product → magnifier → website */
  "source-genius": (s) => (
    <>
      <path d="M50 58l30-14 30 14v40l-30 14-30-14z" className={sheet(s, 0)} />
      <path d="M50 58l30 14 30-14M80 72v40" className="graphic-stroke" />
      <circle
        cx="176"
        cy="70"
        r="22"
        className={s === 1 ? "graphic-fill-accent" : "graphic-sheet"}
      />
      <path d="M192 86l16 16" className="graphic-accent" />
      <path d="M116 78h34M226 78h22" className="graphic-stroke graphic-faint" />
      <Window x={248} y={40} w={80} h={70} />
      <circle
        cx="288"
        cy="80"
        r="16"
        className={s === 2 ? "graphic-active-node" : "graphic-stroke"}
        fill="none"
      />
      <path
        d="M272 80h32M288 64c-8 10-8 22 0 32m0-32c8 10 8 22 0 32"
        className="graphic-stroke"
      />
    </>
  ),

  /* browser with a docked side panel */
  "source-genius-ext": (s) => (
    <>
      <Window x={60} y={30} w={240} h={96} />
      <rect
        x="226"
        y="45"
        width="74"
        height="81"
        className={s === 1 ? "graphic-disc" : "graphic-sheet-back"}
      />
      <path d="M76 62h100M76 74h120M76 86h80" className="graphic-stroke" />
      <rect
        x="76"
        y="98"
        width="46"
        height="16"
        rx="3"
        className={s === 0 ? "graphic-fill-accent" : "graphic-sheet"}
      />
      {[60, 78, 96].map((y, i) => (
        <g key={y}>
          <circle cx="240" cy={y} r="4" className={node(s, i)} />
          <path d={`M250 ${y}h${[36, 28, 40][i]}`} className="graphic-stroke" />
        </g>
      ))}
      <Label x={296} y={120} t="MV3" end />
    </>
  ),

  /* sweep: cache, cookies, history fading out */
  "auto-clear": (s) => (
    <>
      <Window x={70} y={32} w={150} h={92} />
      {[0, 1, 2].map((i) => (
        <g key={i} className={i < s + 1 ? "graphic-faint" : undefined}>
          <circle cx={100 + i * 45} cy="78" r="13" className="graphic-sheet" />
          <circle cx={96 + i * 45} cy="74" r="2" className="graphic-node" />
          <circle cx={104 + i * 45} cy="82" r="2" className="graphic-node" />
        </g>
      ))}
      <path d="M100 104h90" className="graphic-stroke" />
      <path d="M262 58a28 28 0 1 1-10 30" className="graphic-accent" />
      <path d="M262 46v14h-14" className="graphic-stroke" />
      <circle cx="280" cy="78" r="6" className="graphic-active-node" />
      <Label x={252} y={124} t="ONE CLICK" />
    </>
  ),

  /* two catalogues, matched pairs */
  "tiktok-hunter": (s) => (
    <>
      <rect
        x="48"
        y="30"
        width="86"
        height="96"
        rx="4"
        className="graphic-sheet"
      />
      <rect
        x="226"
        y="30"
        width="86"
        height="96"
        rx="4"
        className="graphic-sheet"
      />
      <Label x={58} y={46} t="AMAZON" />
      <Label x={236} y={46} t="SHOP" />
      {[60, 82, 104].map((y, i) => (
        <g key={y}>
          <rect
            x="58"
            y={y - 6}
            width="12"
            height="12"
            rx="2"
            className={node(s, i)}
          />
          <path d={`M76 ${y}h44`} className="graphic-stroke" />
          <rect
            x="290"
            y={y - 6}
            width="12"
            height="12"
            rx="2"
            className={node(s, i)}
          />
          <path d={`M240 ${y}h44`} className="graphic-stroke" />
        </g>
      ))}
      {[
        [60, 82],
        [82, 104],
        [104, 60],
      ].map(([a, b], i) => (
        <path
          key={i}
          d={`M134 ${a}C180 ${a} 180 ${b} 226 ${b}`}
          className={
            i === s ? "graphic-accent" : "graphic-stroke graphic-faint"
          }
        />
      ))}
    </>
  ),

  /* threaded rows feeding a table */
  "brand-scrapers": (s) => (
    <>
      {[0, 1, 2, 3].map((i) => (
        <path
          key={i}
          d={`M40 ${46 + i * 20}h70`}
          className={
            i % 3 === s ? "graphic-accent" : "graphic-stroke graphic-faint"
          }
        />
      ))}
      <path d="M110 46v60" className="graphic-stroke" />
      <rect
        x="140"
        y="34"
        width="180"
        height="88"
        rx="3"
        className="graphic-sheet"
      />
      <path
        d="M140 52h180M140 70h180M140 88h180M140 106h180M190 34v88M250 34v88"
        className="graphic-rule"
      />
      <rect
        x={[140, 190, 250][s]}
        y="34"
        width={[50, 60, 70][s]}
        height="88"
        className="graphic-disc"
      />
      <Label x={146} y={47} t="ASIN" />
      <Label x={196} y={47} t="BRAND" />
      <Label x={256} y={47} t="KEEPA" />
    </>
  ),

  /* gauge plus memory bars */
  "chrome-monitor": (s) => (
    <>
      <path d="M60 104a54 54 0 0 1 108 0" className="graphic-stroke" />
      <path d="M60 104a54 54 0 0 1 30-48" className="graphic-accent" />
      <path
        d={`M114 104L${114 + 40 * Math.cos(Math.PI * (1.15 + s * 0.3))} ${104 + 40 * Math.sin(Math.PI * (1.15 + s * 0.3))}`}
        className="graphic-stroke"
      />
      <circle cx="114" cy="104" r="6" className="graphic-active-node" />
      {[46, 72, 36, 88, 58].map((h, i) => (
        <rect
          key={i}
          x={210 + i * 22}
          y={120 - h}
          width="14"
          height={h}
          rx="2"
          className={i === s + 1 ? "graphic-fill-accent" : "graphic-sheet"}
        />
      ))}
      <Label x={210} y={30} t="PROFILES · MEMORY" />
    </>
  ),

  /* Nastaliq on a framed wasli sheet */
  "urdu-poetry-studio": (s) => (
    <>
      <rect
        x="92"
        y="28"
        width="176"
        height="96"
        rx="2"
        className="graphic-sheet"
      />
      <rect
        x="100"
        y="36"
        width="160"
        height="80"
        rx="1"
        className="graphic-stroke"
        fill="none"
      />
      {[
        [100, 36],
        [260, 36],
        [100, 116],
        [260, 116],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="4"
          className={s === 2 ? "graphic-active-node" : "graphic-fill-gold"}
        />
      ))}
      <text
        x="180"
        y="86"
        textAnchor="middle"
        className="graphic-urdu"
        lang="ur"
      >
        {["خیال", "غزل", "سخن"][s]}
      </text>
      <Label x={268} y={140} t="4K" end />
    </>
  ),

  /* first GUI window with a fitted trend */
  "early-coding": (s) => (
    <>
      <Window x={70} y={28} w={220} h={98} />
      <path d="M92 112h180M92 112V52" className="graphic-stroke" />
      {[
        [104, 104],
        [124, 98],
        [140, 90],
        [160, 86],
        [178, 78],
        [198, 72],
        [218, 64],
        [240, 60],
        [258, 54],
      ].map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r="3"
          className={i % 3 === s ? "graphic-active-node" : "graphic-node"}
        />
      ))}
      <path d="M96 108L266 50" className="graphic-accent" />
      <Label x={272} y={124} t="b.p." end />
    </>
  ),

  /* terminal + approval gate */
  "ai-coding": (s) => (
    <>
      <Window x={40} y={30} w={170} h={96} />
      <Label x={52} y={64} t="$ agent run" />
      <Label x={52} y={80} t="> edit app.js" />
      <Label x={52} y={96} t="? npm test [y/N]" />
      <rect
        x="52"
        y="104"
        width="8"
        height="12"
        className={s === 0 ? "graphic-fill-accent" : "graphic-disc"}
      />
      <path d="M210 78h34" className="graphic-stroke" />
      <path
        d="M270 52l26 26-26 26-26-26z"
        className={s === 1 ? "graphic-fill-accent" : "graphic-sheet"}
      />
      <Label x={270} y={82} t="HITL" />
      <path d="M296 78h24" className="graphic-stroke" />
      <Check x={326} y={78} on={s === 2} />
    </>
  ),

  /* film strip and timeline */
  videostudio: (s) => (
    <>
      <rect
        x="40"
        y="34"
        width="280"
        height="62"
        rx="3"
        className="graphic-sheet"
      />
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i}>
          <rect
            x={46 + i * 20}
            y="38"
            width="8"
            height="5"
            className="graphic-disc"
          />
          <rect
            x={46 + i * 20}
            y="87"
            width="8"
            height="5"
            className="graphic-disc"
          />
        </g>
      ))}
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={56 + i * 90}
          y="48"
          width="80"
          height="34"
          rx="2"
          className={sheet(s, i)}
        />
      ))}
      <path
        d={`M${88 + s * 90} 56l16 9-16 9z`}
        className="graphic-fill-accent"
      />
      <path d="M40 116h280" className="graphic-stroke" />
      <circle cx={96 + s * 90} cy="116" r="6" className="graphic-active-node" />
    </>
  ),

  /* chief-of-staff: a centre with orbiting duties */
  aura: (s) => (
    <>
      <ellipse
        cx="180"
        cy="76"
        rx="120"
        ry="44"
        className="graphic-stroke graphic-faint"
        fill="none"
      />
      <ellipse
        cx="180"
        cy="76"
        rx="70"
        ry="26"
        className="graphic-stroke graphic-faint"
        fill="none"
      />
      <circle cx="180" cy="76" r="16" className="graphic-fill-accent" />
      {[
        [60, 76, "TASKS"],
        [250, 52, "MAIL"],
        [266, 108, "CAL"],
      ].map(([x, y, t], i) => (
        <g key={String(t)}>
          <circle cx={Number(x)} cy={Number(y)} r="10" className={node(s, i)} />
          <Label x={Number(x) + 14} y={Number(y) + 4} t={String(t)} />
        </g>
      ))}
      <rect
        x="276"
        y="22"
        width="38"
        height="20"
        rx="4"
        className="graphic-sheet"
      />
      <Label x={282} y={36} t="PRIV" />
    </>
  ),

  /* envelopes sorted into trays */
  "gmail-zenith": (s) => (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 8} ${30 + i * 10})`}>
          <rect width="70" height="44" rx="3" className="graphic-sheet" />
          <path d="M0 2l35 22 35-22" className="graphic-stroke" />
        </g>
      ))}
      <path d="M134 74h40" className="graphic-stroke" />
      <path d="M196 74l-18-10v20z" className="graphic-fill-accent" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <path
            d={`M214 ${40 + i * 30}v18h96v-18`}
            className={s === i ? "graphic-accent" : "graphic-stroke"}
          />
          <Label x={222} y={52 + i * 30} t={["KEEP", "ARCHIVE", "CLEAN"][i]} />
        </g>
      ))}
    </>
  ),

  /* platter + duplicate detection */
  "disk-cleaner": (s) => (
    <>
      <circle cx="110" cy="76" r="50" className="graphic-sheet" />
      <circle cx="110" cy="76" r="32" className="graphic-stroke" fill="none" />
      <circle cx="110" cy="76" r="8" className="graphic-node" />
      <path
        d={`M110 76L${110 + 50 * Math.cos(-0.6 - s)} ${76 + 50 * Math.sin(-0.6 - s)}A50 50 0 0 1 ${110 + 50 * Math.cos(-s)} ${76 + 50 * Math.sin(-s)}Z`}
        className="graphic-fill-accent"
      />
      <rect
        x="208"
        y="40"
        width="52"
        height="64"
        rx="3"
        className="graphic-sheet"
      />
      <rect
        x={226 + s * 8}
        y={50 + s * 4}
        width="52"
        height="64"
        rx="3"
        className="graphic-sheet-back"
      />
      <path d="M220 58h28M220 70h22" className="graphic-stroke" />
      <Label x={208} y={126} t="SIZE → HASH → SHA-256" />
    </>
  ),

  /* grid of contacts, some set aside */
  "facebook-cleaner": (s) =>
    Array.from({ length: 15 }, (_, i) => {
      const x = 90 + (i % 5) * 45;
      const y = 40 + Math.floor(i / 5) * 36;
      const flagged = [
        [2, 11],
        [2, 11, 4, 13],
        [2, 11, 4, 13, 6, 8],
      ][s].includes(i);
      return (
        <g key={i} className={flagged ? "graphic-faint" : undefined}>
          <circle
            cx={x}
            cy={y}
            r="13"
            className={i === 7 + s ? "graphic-active-node" : "graphic-sheet"}
          />
          <circle cx={x} cy={y - 3} r="4" className="graphic-node" />
          {flagged && (
            <path d={`M${x - 10} ${y + 10}l20-20`} className="graphic-accent" />
          )}
        </g>
      );
    }),

  /* segmented parallel download */
  "quidian-media-downloader": (s) => (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect
            x="60"
            y={36 + i * 20}
            width="190"
            height="9"
            rx="4.5"
            className="graphic-sheet-back"
          />
          <rect
            x="60"
            y={36 + i * 20}
            width={[150, 110, 170, 90][i] * (0.45 + s * 0.27)}
            height="9"
            rx="4.5"
            className="graphic-fill-accent"
          />
        </g>
      ))}
      <path d="M290 40v46m-14-14 14 14 14-14" className="graphic-stroke" />
      <rect
        x="270"
        y="96"
        width="40"
        height="22"
        rx="3"
        className={s === 2 ? "graphic-fill-gold" : "graphic-sheet"}
      />
      <Label x={60} y={124} t="aria2c × 4 · ffmpeg" />
    </>
  ),

  /* rigid zig-zag text smoothing into a natural line */
  "humanizer-pro": (s) => (
    <>
      <path
        d="M40 60l14-16 14 16 14-16 14 16 14-16 14 16 14-16 14 16"
        className="graphic-stroke"
      />
      <path
        d="M190 60c18-22 30 14 48-4s28-12 42 2 24-6 40-10"
        className={s >= 1 ? "graphic-accent" : "graphic-stroke graphic-faint"}
      />
      <path d="M170 60h10" className="graphic-stroke" />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={40 + i * 96}
          y="92"
          width="84"
          height="24"
          rx="4"
          className={sheet(s, i)}
        />
      ))}
      <Label x={48} y={108} t="DRAFT" />
      <Label x={144} y={108} t="REWRITE" />
      <Label x={240} y={108} t="SCORE" />
    </>
  ),
};

export function hasMotif(id?: string) {
  return Boolean(id && MOTIFS[id]);
}
