"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { CattleLab, PellLab } from "./quadratic-labs";

type EuclidRow = { a: number; b: number; q: number; r: number };

const chapters = [
  { title: "The algorithm hidden in a rectangle", topic: "Euclid · Bézout · Diophantine equations", accent: "teal", blurb: "Turn repeated division into a proof-producing machine." },
  { title: "Every integer has an address", topic: "Unique factorization · √2 irrational · Eratosthenes", accent: "gold", blurb: "Use prime exponents for proof, then uncover primes with the sieve." },
  { title: "Fractions inside fractions", topic: "Euclid · Convergents · Matrices", accent: "coral", blurb: "Read Bézout coefficients from convergents and prove how well they approximate a number." },
  { title: "Arithmetic on a clock", topic: "Extended gcd · CRT · Interpolation", accent: "teal", blurb: "Certify inverses, reconstruct remainders, and prove that Fibonacci residues repeat." },
  { title: "When the digits repeat", topic: "Lagrange and Galois · Pell · Archimedes", accent: "gold", blurb: "Prove why quadratic irrationals repeat, find Pell solutions, and count the Cattle of the Sun." },
  { title: "A theorem you can rotate", topic: "Necklaces · Fermat · Euler", accent: "coral", blurb: "Count rotations to prove Fermat’s little theorem, then extend the argument to prime powers." },
  { title: "Sums you can undo", topic: "Multiplicative functions · Möbius inversion · Fourier inversion", accent: "teal", blurb: "Undo a divisor sum to count words of a given period, then carry inversion to posets and roots of unity." },
  { title: "The reusable machine", topic: "Groups · Cosets · Lagrange · Euler", accent: "gold", blurb: "Name the structure shared by clocks and rotations." },
  { title: "Arithmetic in Pascal’s triangle", topic: "Binomial coefficients · Valuations · Kummer", accent: "coral", blurb: "Find prime divisibility hiding in base-p carries." },
  { title: "How crowded are the primes?", topic: "Central coefficients · θ(x) · Chebyshev", accent: "teal", blurb: "Use the middle of Pascal’s triangle to count primes." },
  { title: "Squares, signs, and reciprocity", topic: "Zolotarev · Eisenstein · Gauss sums · Jacobi", accent: "gold", blurb: "Prove reciprocity three ways and compute symbols without factoring." },
  { title: "Primality and factoring", topic: "Witnesses · Certificates · Pollard · Elliptic curves", accent: "coral", blurb: "Turn powers, orders, and failed inverses into tests and factors." },
  { title: "Cryptographic applications", topic: "RSA · Hash puzzles · Bitcoin proof of work", accent: "teal", blurb: "Prove RSA works, then calculate the cost of a publicly checkable hash puzzle." },
  { title: "Capstone studio", topic: "Fourteen capstone projects · Exposition · Rubric", accent: "gold", blurb: "Choose a question, build an original example, and explain a complete proof." },
];

function gcd(a: number, b: number) {
  a = Math.abs(Math.trunc(a));
  b = Math.abs(Math.trunc(b));
  while (b) [a, b] = [b, a % b];
  return a;
}

function extendedGcd(a: number, b: number): [number, number, number] {
  let oldR = a, r = b, oldS = 1, s = 0, oldT = 0, t = 1;
  while (r !== 0) {
    const q = Math.trunc(oldR / r);
    [oldR, r] = [r, oldR - q * r];
    [oldS, s] = [s, oldS - q * s];
    [oldT, t] = [t, oldT - q * t];
  }
  return [Math.abs(oldR), oldR < 0 ? -oldS : oldS, oldR < 0 ? -oldT : oldT];
}

function euclidRows(x: number, y: number): EuclidRow[] {
  let a = Math.max(1, Math.abs(Math.trunc(x)));
  let b = Math.max(1, Math.abs(Math.trunc(y)));
  if (a < b) [a, b] = [b, a];
  const rows: EuclidRow[] = [];
  while (b) {
    const q = Math.floor(a / b), r = a % b;
    rows.push({ a, b, q, r });
    [a, b] = [b, r];
  }
  return rows;
}

function continuedFraction(value: number, depth: number) {
  const coeffs: number[] = [];
  let x = value;
  for (let i = 0; i < depth; i++) {
    const a = Math.floor(x);
    coeffs.push(a);
    const rem = x - a;
    if (Math.abs(rem) < 1e-12) break;
    x = 1 / rem;
  }
  let pm2 = 0, pm1 = 1, qm2 = 1, qm1 = 0;
  const convergents = coeffs.map((a) => {
    const p = a * pm1 + pm2, q = a * qm1 + qm2;
    [pm2, pm1] = [pm1, p];
    [qm2, qm1] = [qm1, q];
    const delta = value - p / q;
    return { p, q, error: Math.abs(delta), side: delta > 1e-13 ? "below" : delta < -1e-13 ? "above" : "exact" };
  });
  return { coeffs, convergents };
}

function powBig(base: bigint, exp: number) {
  let result = 1n, b = base, e = exp;
  while (e > 0) {
    if (e % 2) result *= b;
    b *= b;
    e = Math.floor(e / 2);
  }
  return result;
}

function sieve(n: number) {
  const prime = Array(n + 1).fill(true);
  prime[0] = prime[1] = false;
  for (let p = 2; p * p <= n; p++) if (prime[p]) for (let k = p * p; k <= n; k += p) prime[k] = false;
  const count = Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) count[i] = count[i - 1] + (prime[i] ? 1 : 0);
  return { prime, count };
}

function LabHeader({ eyebrow, title, text, index }: { eyebrow: string; title: string; text: string; index: string }) {
  return (
    <header className="lab-header">
      <div className="lab-index">{index}</div>
      <div><p className="eyebrow">{eyebrow}</p><h3>{title}</h3><p>{text}</p></div>
    </header>
  );
}

function NumberField({ label, value, setValue, min = 1, max = 9999 }: { label: string; value: number; setValue: (n: number) => void; min?: number; max?: number }) {
  return <label className="field"><span>{label}</span><input type="number" value={value} min={min} max={max} onChange={(e) => setValue(Math.max(min, Math.min(max, Math.trunc(Number(e.target.value)) || min)))} /></label>;
}

function EuclidLab() {
  const [a, setA] = useState(391), [b, setB] = useState(299);
  const rows = useMemo(() => euclidRows(a, b), [a, b]);
  const [d, x, y] = useMemo(() => extendedGcd(a, b), [a, b]);
  const big = Math.max(a, b), small = Math.min(a, b), ratio = small / big;
  const partialQuotients = rows.map(row => row.q);
  const cfLabel = partialQuotients.length > 1 ? `${partialQuotients[0]}; ${partialQuotients.slice(1).join(", ")}` : `${partialQuotients[0]}`;
  return (
    <article className="lab-card" id="euclid">
      <LabHeader index="01" eyebrow="Algorithm lab" title="Tile the rectangle" text="Change the side lengths. The picture and proof trace update together." />
      <div className="control-row"><NumberField label="Width" value={a} setValue={setA} /><NumberField label="Height" value={b} setValue={setB} /></div>
      <div className="euclid-layout">
        <div className="rectangle-stage" aria-label={`${big} by ${small} rectangle`}>
          <div className="rectangle" style={{ aspectRatio: `${big}/${small}` }}>
            {rows.slice(0, 4).map((row, i) => <span key={i} className={`tile-band band-${i}`} style={{ width: `${Math.max(4, (row.b / big) * 100)}%` }} />)}
            <strong>{big} × {small}</strong><em>final tile: {d} × {d}</em>
          </div>
          <div className="measure" style={{ width: `${Math.max(36, ratio * 100)}%` }}>gcd = {d}</div>
        </div>
        <div className="proof-trace">
          {rows.map((row, i) => <div className="division" key={i}><span>{row.a}</span><b>=</b><span>{row.q} · {row.b}</span><b>+</b><mark>{row.r}</mark></div>)}
          <div className="bezout"><span>Bézout certificate</span><strong>{d} = {x}({a}) + {y}({b})</strong></div>
        </div>
      </div>
      <p className="observation"><b>The same data, read forward:</b> {big}/{small} = [{cfLabel}]. These partial quotients generate convergents whose signed coefficients reproduce the Euclidean remainders.</p>
    </article>
  );
}

function ContinuedFractionLab() {
  const [mode, setMode] = useState("sqrt2"), [custom, setCustom] = useState(3.14159265), [depth, setDepth] = useState(7);
  const value = mode === "sqrt2" ? Math.sqrt(2) : mode === "phi" ? (1 + Math.sqrt(5)) / 2 : custom;
  const { coeffs, convergents } = useMemo(() => continuedFraction(value, depth), [value, depth]);
  return (
    <article className="lab-card" id="fractions">
      <LabHeader index="02" eyebrow="Approximation lab" title="Build a continued fraction" text="Watch simple fractions close in on an irrational target." />
      <div className="control-row wrap">
        <label className="field"><span>Target</span><select value={mode} onChange={e => setMode(e.target.value)}><option value="sqrt2">√2</option><option value="phi">Golden ratio φ</option><option value="custom">Custom decimal</option></select></label>
        {mode === "custom" && <NumberField label="Decimal" value={custom} setValue={setCustom} min={1} max={100} />}
        <label className="field grow"><span>Depth: {depth}</span><input type="range" min="2" max="10" value={depth} onChange={e => setDepth(Number(e.target.value))} /></label>
      </div>
      <div className="cf-display"><span>[</span>{coeffs.map((c, i) => <span key={i} className="cf-term">{i === 0 ? `${c};` : c}{i < coeffs.length - 1 && i > 0 ? "," : ""}</span>)}<span>]</span></div>
      <div className="convergents">
        {convergents.map((c, i) => {
          const quality = Math.max(3, Math.min(100, -Math.log10(Math.max(c.error, 1e-15)) * 13));
          return <div className={`convergent ${c.side}`} key={i}><div><strong>{c.p}<i />{c.q}</strong><span>{c.side} · error {c.error.toExponential(1)}</span></div><div className="error-track"><span style={{ width: `${quality}%` }} /></div></div>;
        })}
      </div>
      <p className="observation"><b>The alternating trap:</b> the 1st, 3rd, 5th, … convergents rise below the target; the 2nd, 4th, 6th, … converge downward from above.</p>
      <p className="observation"><b>The matrix spine:</b> multiplying the digit matrices [[a, 1], [1, 0]] places consecutive convergents in its columns. Every product has determinant ±1, so it can be reversed over the integers.</p>
      <p className="observation"><b>Linear fractional transformations:</b> a matrix M = [[a, b], [c, d]] with ad − bc ≠ 0 acts by T<sub>M</sub>(t) = (at + b)/(ct + d). Composition is matrix multiplication, with the rightmost factor acting first. A repeating tail is a fixed point, giving ct² + (d − a)t − b = 0.</p>
      <p className="observation"><b>A prefix conjugates the period:</b> if x = T<sub>N</sub>(x) and y = T<sub>M</sub>(x), then y = T<sub>MNM<sup>−1</sup></sub>(y). The nontrivial period matrix stays nontrivial after conjugation, so an eventually periodic continued fraction is still a quadratic irrational. Chapter 5 works this out for √3.</p>
      <p className="observation"><b>Exactly which numbers repeat?</b> Lagrange’s theorem says: precisely the real quadratic irrationals. Galois’s sharper criterion says the repetition starts immediately exactly when x &gt; 1 and −1 &lt; x′ &lt; 0, where x′ is the other root of its quadratic. Thus √2 is eventually periodic, while 1 + √2 is purely periodic. The <a href="/course-packet.pdf#nameddest=section.5.2">expanded book</a> proves both directions using bounded integer states and unique reduced predecessors, with worked examples, exercises, and solutions. <a href="/04_mobius_lagrange_galois.ipynb" download>Sage Lab 4</a> turns these proofs into exact matrix and quadratic-field experiments.</p>
      <p className="observation"><b>A calendar is an approximation:</b> the tropical year has about 0.2422 extra days. Its convergents begin 1/4, 7/29, 8/33, 31/128. The Julian rule is 1/4; after requiring a cycle of whole centuries, the convergent 97/4 to the per-century excess 100 × 0.2422 becomes the Gregorian rate 97/400.</p>
      <p className="observation"><b>Almost base 11:</b> the Khinchin–Lévy law gives a typical precision factor of e<sup>π²/(6 log 2)</sup> ≈ 10.731 per continued-fraction term—about 1.03 decimal digits.</p>
      <p className="observation"><b>π looks typical; e does not:</b> for the first 100,000 partial quotients of π, the geometric mean is 2.67956 and q<sub>n</sub><sup>2/n</sup> is 10.67835, close to the generic targets 2.68545 and 10.73102—but no limiting theorem is known for π. Euler’s patterned expansion of e instead makes both statistics diverge.</p>
      <p className="observation"><b>Continued fractions can calculate:</b> Gosper’s homographic and bihomographic algorithms absorb input terms and emit certified output terms using only integer matrices. A modern interval-valued refinement prevents exact boundary cases—such as √2 × √2 = 2—from stalling forever.</p>
      <p className="observation"><b>Periodicity meets Pell:</b> The identity p<sub>k</sub>² − Dq<sub>k</sub>² = (−1)<sup>k+1</sup>Q<sub>k+1</sub> proves that a period endpoint gives norm ±1. The <a href="#pell">exact Pell lab</a> shows the parity rule and the palindromic digits; <a href="#cattle">Archimedes’ cattle</a> add a divisibility condition to the resulting Pell equation.</p>
    </article>
  );
}

const earthPeriod = 365.256;
const venusPeriod = 224.7;
const venusSynodic = 1 / (1 / venusPeriod - 1 / earthPeriod);
const venusDemoDays = 8 * earthPeriod;
const conjunctionPoints = Array.from({ length: 5 }, (_, i) => {
  const angle = (-90 + i * 216) * Math.PI / 180;
  return { x: 50 + 40 * Math.cos(angle), y: 50 + 40 * Math.sin(angle) };
});

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function VenusOrbitLab() {
  const [days, setDays] = useState(0);
  const [playOverride, setPlayOverride] = useState<boolean | null>(null);
  const [speed, setSpeed] = useState(1);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(reducedMotionQuery).matches,
    () => true,
  );
  const playing = (playOverride ?? !reducedMotion) && days < venusDemoDays;

  useEffect(() => {
    if (!playing) return;
    let lastFrame: number | undefined;
    let frame = requestAnimationFrame(tick);
    function tick(now: number) {
      const elapsed = now - (lastFrame ?? now);
      lastFrame = now;
      setDays(current => Math.min(current + elapsed * venusDemoDays / 24000 * speed, venusDemoDays));
      frame = requestAnimationFrame(tick);
    }
    return () => cancelAnimationFrame(frame);
  }, [playing, speed]);

  const earthTurns = days / earthPeriod;
  const venusTurns = days / venusPeriod;
  const relativeTurns = venusTurns - earthTurns;
  const completedAlignments = Math.min(5, Math.floor(relativeTurns + 0.002));
  const earthAngle = -90 + earthTurns * 360;
  const venusAngle = -90 + venusTurns * 360;
  const earthRad = earthAngle * Math.PI / 180;
  const venusRad = venusAngle * Math.PI / 180;
  const nearestGain = Math.round(relativeTurns);
  const atAlignment = Math.abs(relativeTurns - nearestGain) < 0.022;
  const nextAlignment = Math.min(5, Math.floor(relativeTurns) + 1);
  const segmentStyle = (i: number) => {
    const from = conjunctionPoints[i], to = conjunctionPoints[(i + 1) % 5];
    const dx = to.x - from.x, dy = to.y - from.y;
    return { left: `${from.x}%`, top: `${from.y}%`, width: `${Math.hypot(dx, dy)}%`, transform: `rotate(${Math.atan2(dy, dx) * 180 / Math.PI}deg)` };
  };
  const reset = () => { setPlayOverride(false); setDays(0); };
  const togglePlayback = () => {
    if (days >= venusDemoDays) setDays(0);
    setPlayOverride(!playing);
  };

  return (
    <article className="lab-card venus-lab" id="venus">
      <LabHeader index="03" eyebrow="Astronomy and approximation lab" title="Watch Venus gain five laps" text="Follow two planets for eight Earth years. Each time Venus gains one complete lap, a new conjunction draws the next edge of the star." />
      <div className="venus-controls">
        <button className="orbit-button primary" onClick={togglePlayback}>{playing ? "Pause" : days >= venusDemoDays ? "Replay" : "Play"}</button>
        <button className="orbit-button" onClick={reset}>Reset</button>
        <label className="field grow"><span>Time: day {Math.round(days).toLocaleString()} of {Math.round(venusDemoDays).toLocaleString()}</span><input aria-label="Time through the eight-year Venus demonstration" type="range" min="0" max={venusDemoDays} step="1" value={days} onChange={e => { setPlayOverride(false); setDays(Number(e.target.value)); }} /></label>
        <label className="field speed-field"><span>Animation speed</span><select value={speed} onChange={e => setSpeed(Number(e.target.value))}><option value="0.5">½×</option><option value="1">1×</option><option value="2">2×</option></select></label>
      </div>

      <div className="venus-layout">
        <div className="venus-stage" role="img" aria-label={`At day ${Math.round(days)}, Earth has made ${earthTurns.toFixed(2)} laps, Venus has made ${venusTurns.toFixed(2)} laps, and Venus has gained ${relativeTurns.toFixed(2)} laps.`}>
          <div className="planet-orbit earth-orbit" /><div className="planet-orbit venus-orbit" />
          <div className={`alignment-ray ${atAlignment ? "active" : ""}`} style={{ transform: `rotate(${earthAngle}deg)` }} />
          {conjunctionPoints.map((point, i) => <span key={`point-${i}`} className={`conjunction-point ${i === 0 || completedAlignments >= i ? "revealed" : ""}`} style={{ left: `${point.x}%`, top: `${point.y}%` }}><b>C<sub>{i}</sub></b></span>)}
          {conjunctionPoints.map((_, i) => <i key={`segment-${i}`} className={`venus-star-segment ${completedAlignments > i ? "revealed" : ""}`} style={segmentStyle(i)} />)}
          <span className="sun-body"><b>Sun</b></span>
          <span className="planet-body earth-body" style={{ left: `${50 + 42 * Math.cos(earthRad)}%`, top: `${50 + 42 * Math.sin(earthRad)}%` }}><b>Earth</b></span>
          <span className="planet-body venus-body" style={{ left: `${50 + 27 * Math.cos(venusRad)}%`, top: `${50 + 27 * Math.sin(venusRad)}%` }}><b>Venus</b></span>
          <span className="orbit-label earth-label">Earth lap · 365.256 days</span>
          <span className="orbit-label venus-label">Venus lap · 224.7 days</span>
        </div>

        <div className="venus-explainer">
          <div className={`alignment-status ${atAlignment ? "active" : ""}`} aria-live="polite"><span>{atAlignment ? "Alignment now" : `Next alignment: gain ${nextAlignment} laps`}</span><strong>{atAlignment ? `Venus has gained ${nearestGain} whole ${nearestGain === 1 ? "lap" : "laps"}` : `Current gain ${relativeTurns.toFixed(2)} laps`}</strong><em>“Conjunction” is simply the astronomical word for this alignment.</em></div>
          <div className="venus-counts">
            <div><span>Earth’s laps</span><strong>{earthTurns.toFixed(2)}</strong><em>approaches 8</em></div>
            <div><span>Venus’s laps</span><strong>{venusTurns.toFixed(2)}</strong><em>approaches 13</em></div>
            <div><span>Venus’s gain</span><strong>{relativeTurns.toFixed(2)}</strong><em>approaches 5</em></div>
          </div>
          <div className="venus-equations"><p><b>Why the alignment repeats</b><span>faster lap rate − slower lap rate = overtaking rate</span></p><strong>1/S = 1/224.7 − 1/365.256</strong><span>so S ≈ {venusSynodic.toFixed(2)} days</span><p><b>Why a star appears</b><span>one repeat takes about 8/5 Earth laps, leaving a 3/5-turn step</span></p><strong>13 − 8 = 5</strong></div>
        </div>
      </div>
      <p className="observation"><b>Approximation, not clockwork:</b> the animation uses modern mean periods. The fifth return misses the starting ray slightly because 13 Venus laps are only approximately 8 Earth laps. The Dresden Codex uses a different, exact calendar model: 5 × 584 = 8 × 365 = 2,920.</p>
    </article>
  );
}

function ModularLab() {
  const [mod, setMod] = useState(12), [start, setStart] = useState(9), [step, setStep] = useState(5);
  const result = ((start + step) % mod + mod) % mod;
  const units = Array.from({ length: mod }, (_, i) => i).filter(i => gcd(i, mod) === 1);
  const multiplier = units.find(u => u > 1) ?? 1;
  const [divisor, u, v] = extendedGcd(step, mod);
  const inverse = ((u % mod) + mod) % mod;
  return (
    <article className="lab-card" id="modular">
      <LabHeader index="04" eyebrow="Congruence lab" title="Wind around a clock" text="Add on the clock, then use extended gcd to decide whether division is possible." />
      <div className="control-row"><NumberField label="Modulus" value={mod} setValue={setMod} min={3} max={20} /><NumberField label="Start" value={start} setValue={setStart} min={0} max={99} /><NumberField label="Add" value={step} setValue={setStep} min={0} max={99} /></div>
      <div className="clock-layout">
        <div className="clock" aria-label={`Clock modulo ${mod}`}>
          <div className="clock-center"><small>mod</small><strong>{mod}</strong></div>
          {Array.from({ length: mod }, (_, i) => {
            const angle = (i / mod) * 360 - 90;
            const isStart = i === ((start % mod) + mod) % mod, isResult = i === result;
            return <span key={i} className={`hour ${isStart ? "start" : ""} ${isResult ? "result" : ""}`} style={{ transform: `rotate(${angle}deg) translate(0, -112px) rotate(${-angle}deg)` }}>{i}</span>;
          })}
        </div>
        <div className="clock-notes">
          <div className="equation"><strong>{start} + {step}</strong><span>≡</span><strong>{result}</strong><small>(mod {mod})</small></div>
          <p className="micro-label">Extended gcd · a certificate for division</p>
          <p>Try dividing by the step {step}. Extended Euclid gives the integer identity <strong>{`${step} × (${u}) + ${mod} × (${v}) = ${divisor}`}</strong>.</p>
          <p>{divisor === 1 ? `The coefficient ${u} reduces to ${inverse}, the inverse of ${step} modulo ${mod}. Check: ${step} × ${inverse} ≡ 1 (mod ${mod}).` : `The gcd is ${divisor}, so ${step} has no inverse modulo ${mod}. A congruence ${step}x ≡ b is solvable exactly when ${divisor} divides b.`}</p>
          <p className="micro-label">Units modulo {mod}</p><div className="unit-list">{units.map(u => <span key={u}>{u}</span>)}</div>
          <p>Multiplication by <b>{multiplier}</b> rearranges these units:</p>
          <div className="permutation">{units.map((u, i) => <span key={u}>{u} <b>→</b> {(u * multiplier) % mod}{i < units.length - 1 ? ";" : ""}</span>)}</div>
        </div>
      </div>
      <p className="observation"><b>CRT becomes interpolation:</b> a selector is 1 at one remainder and 0 at the others. Replace integer moduli with X − c and the same construction gives Lagrange’s interpolation formula. Extended gcd supplies the denominator inverses over a prime field. <a href="/course-packet.pdf#nameddest=section.4.5">Read the construction and worked examples →</a> At roots of unity, these Lagrange selectors give exactly the inverse discrete Fourier transform. <a href="/course-packet.pdf#nameddest=section.7.4">Connect interpolation, Fourier inversion, and Möbius inversion →</a></p>
      <p className="observation"><b>Why Fibonacci residues repeat:</b> follow the pair (a, b) → (b, a + b). Its inverse (u, v) → (v − u, u) makes every step reversible, so finitely many pairs force a cycle from the start. Return to (0, 1), not just a zero. <a href="/course-packet.pdf#nameddest=section.4.7">Prove periodicity now →</a> <a href="/course-packet.pdf#nameddest=appendix.D">Explore extension fields and exact periods later →</a></p>
    </article>
  );
}

const palette = ["#16888c", "#e1a52c", "#dc684b", "#815ac7", "#3c78d8"];

function necklaceWord(length: number, colors: number) {
  return Array.from({ length }, (_, i) => i % colors);
}

function NecklaceLab() {
  const [colors, setColors] = useState(3);
  const [word, setWord] = useState(() => necklaceWord(5, 3));
  const p = word.length;
  const resetWord = (length: number, colorCount: number) => {
    setColors(colorCount);
    setWord(necklaceWord(length, colorCount));
  };
  const rotations = Array.from({ length: p }, (_, k) => [...word.slice(k), ...word.slice(0, k)]);
  const distinct = Array.from(new Map(rotations.map(r => [r.join(""), r])).values());
  const total = powBig(BigInt(colors), p) - BigInt(colors);
  const cycleBead = (i: number) => setWord(w => w.map((v, j) => j === i ? (v + 1) % colors : v));
  return (
    <article className="lab-card" id="necklaces">
      <LabHeader index="05" eyebrow="Symmetry lab" title="Rotate a theorem" text="Color the beads, inspect the orbit, and see why prime length forces equal packets." />
      <div className="control-row">
        <label className="field"><span>Prime length</span><select value={p} onChange={e => resetWord(Number(e.target.value), colors)}><option>3</option><option>5</option><option>7</option><option>11</option></select></label>
        <label className="field"><span>Colors</span><select value={colors} onChange={e => resetWord(p, Number(e.target.value))}><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      </div>
      <div className="necklace-layout">
        <div className="necklace" style={{ width: p > 7 ? 300 : 270, height: p > 7 ? 300 : 270 }}>
          <div className="necklace-ring" />
          {word.map((c, i) => { const angle = (i / p) * 360 - 90; const radius = p > 7 ? 132 : 116; return <button key={i} aria-label={`Change bead ${i + 1}`} onClick={() => cycleBead(i)} style={{ background: palette[c], transform: `rotate(${angle}deg) translate(0, -${radius}px) rotate(${-angle}deg)` }} />; })}
          <span>tap a bead</span>
        </div>
        <div className="orbit-panel">
          <p className="micro-label">Rotational orbit · {distinct.length} distinct {distinct.length === 1 ? "word" : "words"}</p>
          <div className="orbit-list">{distinct.map((rotation, i) => <div key={i}><b>{i}</b>{rotation.map((c, j) => <span key={j} style={{ background: palette[c] }} />)}</div>)}</div>
          <div className="flt-card"><span>Nonconstant {colors}-color words</span><strong>{colors}<sup>{p}</sup> − {colors} = {total.toString()}</strong><em>{total.toString()} ÷ {p} = {(total / BigInt(p)).toString()} complete orbits</em></div>
        </div>
      </div>
      <p className="observation"><b>From Fermat to Euler:</b> with two colors and nine positions, remove the 2<sup>3</sup> words that repeat a three-bead block. The remaining 2<sup>9</sup> − 2<sup>3</sup> = 504 words form 56 orbits of size 9. Cancel the invertible factor 2<sup>3</sup> to get 2<sup>6</sup> ≡ 1 (mod 9). The same count works at every prime power; CRT combines the congruences into Euler’s theorem. <a href="/course-packet.pdf#nameddest=section.6.3">Follow the proof, starting with length 9 →</a></p>
      <p className="observation"><b>Undo a count:</b> the totient is a multiplicative function, and its sum over the divisors of n is n. Möbius inversion recovers the individual contributions. The same formula counts words of each exact period. <a href="/course-packet.pdf#nameddest=section.7.1">Explore multiplicative functions and divisor sums →</a> <a href="/course-packet.pdf#nameddest=section.7.3">Bonus: posets, inclusion–exclusion, and partition counts →</a></p>
      <p className="observation"><b>Fermat already gives the sum formula:</b> in the prime field, (a + b)<sup>p</sup> = a + b = a<sup>p</sup> + b<sup>p</sup>. The power map is the identity there. The binomial proof makes this a polynomial identity valid in extensions, where Frobenius can move the new elements. <a href="/course-packet.pdf#nameddest=appendix.D">See Frobenius act in a quadratic extension →</a></p>
    </article>
  );
}

function PascalLab() {
  const [prime, setPrime] = useState(2), [rows, setRows] = useState(18);
  const triangle = useMemo(() => {
    const data: number[][] = [];
    for (let n = 0; n < rows; n++) {
      const row = [1];
      for (let k = 1; k < n; k++) row.push((data[n - 1][k - 1] + data[n - 1][k]) % prime);
      if (n) row.push(1);
      data.push(row);
    }
    return data;
  }, [prime, rows]);
  const hue = ["#0f2438", "#16888c", "#e1a52c", "#dc684b", "#815ac7", "#3c78d8", "#72a85a"];
  return (
    <article className="lab-card" id="pascal">
      <LabHeader index="06" eyebrow="Divisibility lab" title="Color Pascal’s triangle" text="Reduce every entry modulo a prime. Base-p carries become a fractal you can see." />
      <div className="control-row wrap">
        <label className="field"><span>Prime</span><select value={prime} onChange={e => setPrime(Number(e.target.value))}><option>2</option><option>3</option><option>5</option><option>7</option></select></label>
        <label className="field grow"><span>Rows: {rows}</span><input type="range" min="8" max="36" value={rows} onChange={e => setRows(Number(e.target.value))} /></label>
      </div>
      <div className="pascal-wrap" aria-label={`Pascal's triangle modulo ${prime}`}>
        <div className="pascal" style={{ minWidth: Math.max(520, rows * 17) }}>
          {triangle.map((row, n) => <div key={n}>{row.map((v, k) => <span key={k} title={`C(${n},${k}) ≡ ${v} mod ${prime}`} style={{ background: v === 0 ? "#e8ede9" : hue[v % hue.length], opacity: v === 0 ? .42 : 1 }} />)}</div>)}
        </div>
      </div>
      <p className="observation"><b>Look for it:</b> blank cells are the coefficients divisible by {prime}. The repeating blocks are base-{prime} arithmetic made visible.</p>
    </article>
  );
}

function PrimePlot({ max, count }: { max: number; count: number[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const rect = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr; canvas.height = rect.height * dpr;
    const ctx = canvas.getContext("2d"); if (!ctx) return;
    ctx.scale(dpr, dpr); const w = rect.width, h = rect.height, pad = 38;
    ctx.clearRect(0, 0, w, h); ctx.strokeStyle = "#cfdbd9"; ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) { const y = pad + (h - pad * 2) * i / 4; ctx.beginPath(); ctx.moveTo(pad, y); ctx.lineTo(w - pad, y); ctx.stroke(); }
    const maxY = Math.max(count[max], max / Math.log(max)) * 1.18;
    const draw = (color: string, fn: (x: number) => number, width: number) => { ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = width; for (let x = 2; x <= max; x += Math.max(1, Math.floor(max / 500))) { const px = pad + (x / max) * (w - 2 * pad), py = h - pad - (fn(x) / maxY) * (h - 2 * pad); if (x === 2) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); };
    draw("#16888c", x => count[Math.floor(x)], 3); draw("#dc684b", x => x / Math.log(x), 2);
    ctx.fillStyle = "#5f6f78"; ctx.font = "12px system-ui"; ctx.fillText("0", 14, h - pad + 4); ctx.fillText(max.toLocaleString(), w - pad - 20, h - 12);
  }, [max, count]);
  return <canvas ref={ref} className="prime-canvas" role="img" aria-label={`Graph comparing pi of x and x over log x up to ${max}`} />;
}

function PrimeLab() {
  const [max, setMax] = useState(1000);
  const { prime, count } = useMemo(() => sieve(max), [max]);
  const approx = max / Math.log(max), lower = (Math.log(2) / 2) * approx, upper = 4 * approx;
  return (
    <article className="lab-card" id="primes">
      <LabHeader index="07" eyebrow="Sieve and prime-counting lab" title="Cross out composites, then count" text="Begin with Eratosthenes, then compare exact prime counts with the scale predicted by Chebyshev." />
      <label className="field range-wide"><span>Explore up to x = {max.toLocaleString()}</span><input type="range" min="50" max="5000" step="50" value={max} onChange={e => setMax(Number(e.target.value))} /></label>
      <div className="sieve-mini" aria-label="Sieve of Eratosthenes through 50">
        {Array.from({ length: 49 }, (_, i) => i + 2).map(n => <span className={prime[n] ? "survivor" : "crossed"} key={n}>{n}</span>)}
      </div>
      <p className="observation"><b>Sieve through 50:</b> boxed numbers survive. Crossing out multiples of 2, 3, 5, and 7 is enough because every composite has a prime factor no larger than its square root.</p>
      <p className="observation"><b>Existence versus a witness:</b> the classical argument with x = (√2)<sup>√2</sup> proves by cases that some pair of irrationals has a rational power, but does not say which pair. The explicit choice a = √2 and b = log<sub>√2</sub>3 gives a<sup>b</sup> = 3; unique factorization proves that b is irrational.</p>
      <div className="prime-stats"><div><span>π(x)</span><strong>{count[max]}</strong><em>exact</em></div><div><span>x / log x</span><strong>{approx.toFixed(1)}</strong><em>prediction</em></div><div><span>ratio</span><strong>{(count[max] / approx).toFixed(3)}</strong><em>π(x) ÷ prediction</em></div></div>
      <div className="plot-shell"><PrimePlot max={max} count={count} /><div className="legend"><span className="exact">π(x)</span><span className="estimate">x / log x</span></div></div>
      <div className="cheb-strip"><span>Chebyshev’s deliberately broad proved interval</span><strong>{lower.toFixed(1)} ≤ π({max}) ≤ {upper.toFixed(1)}</strong></div>
    </article>
  );
}

export default function Home() {
  const [menu, setMenu] = useState(false);
  return (
    <main>
      <nav className="topbar">
        <a className="brand" href="#top" aria-label="Patterns, Proofs, and Primes home"><span>PP</span><b>Patterns, Proofs,<br />and Primes</b></a>
        <button className="menu-button" onClick={() => setMenu(!menu)} aria-expanded={menu}>Menu</button>
        <div className={menu ? "navlinks open" : "navlinks"}><a href="#course">Course</a><a href="#labs">Labs</a><a href="/pythagorean-descent">Triples & descent</a><a href="#practice">Practice</a><a href="/assessments">Problem sets & quizzes</a><a href="#sage">Sage</a><a className="pdf-link" href="/course-packet.pdf">PDF edition ↗</a></div>
      </nav>

      <header className="hero" id="top">
        <div className="hero-copy"><p className="kicker">An interactive introduction to number theory</p><h1>Patterns,<br />Proofs, <span>and Primes</span></h1><p className="lede">Start with a rectangle. Follow Venus around the Sun. Rotate a necklace. Then carry the patterns all the way to a proof.</p><div className="hero-actions"><a className="button primary" href="#labs">Open the math lab</a><a className="button quiet" href="#course">See the 14-week course</a></div><div className="hero-meta"><span>{`${chapters.length} chapters`}</span><span>9 live explorations</span><span>9 Sage notebooks</span><span>247 exercises</span></div></div>
        <div className="hero-orbits" aria-hidden="true"><div className="orbit o1" /><div className="orbit o2" /><div className="orbit o3" /><div className="orbit o4" />{Array.from({ length: 12 }, (_, i) => <i key={i} style={{ transform: `rotate(${i * 30}deg) translateY(-154px)` }} />)}<div className="hero-formula">a<sup>p</sup> ≡ a <span>(mod p)</span></div></div>
      </header>

      <section className="manifesto"><p>compute</p><i>→</i><p>notice</p><i>→</i><p>conjecture</p><i>→</i><p>prove</p><i>→</i><p>reuse</p></section>

      <section className="section course-section" id="course">
        <div className="section-heading"><div><p className="eyebrow">The course</p><h2>One idea unlocks the next.</h2></div><p>The sequence is a proof journey, not a catalogue: algorithms become structures, structures become symmetry, and symmetry becomes information about primes.</p></div>
        <div className="chapter-grid">{chapters.map((c, i) => <article className={`chapter-card ${c.accent}`} key={c.title}><span>{String(i + 1).padStart(2, "0")}</span><p>{c.topic}</p><h3>{c.title}</h3><em>{c.blurb}</em></article>)}</div>
        <div className="course-cta"><div><strong>Designed for a first proof-oriented course</strong><span>Two 75-minute meetings per week · no calculus or abstract algebra required</span></div><a href="/course-packet.pdf">Download the expanded course packet</a></div>
        <p className="observation" id="quadratic-reciprocity"><b>Quadratic reciprocity, three ways:</b> Chapter 11 develops Zolotarev’s row, column, and CRT grids; Eisenstein’s lattice-point proof; and Gauss sums with their exact phase, proved by Schur’s Fourier-matrix method. The chapter traces the Jacobi algorithm and includes 21 exercises with worked solutions. Notebook 7 uses the same algorithm for the Solovay–Strassen test in Chapter 12. <a href="/course-packet.pdf#nameddest=chapter.11">Read the illustrated chapter →</a> <a href="/course-packet.pdf#nameddest=section.11.7">Compute Legendre and Jacobi symbols →</a></p>
        <p className="observation" id="primality-and-cryptography"><b>From prime tests to cryptography:</b> Chapter 12 develops Solovay–Strassen, Miller–Rabin, primality certificates, three elementary factoring methods, and an illustrated glimpse of elliptic-curve factoring. Chapter 13 proves RSA correctness for every message and explains Bitcoin’s hash target, expected search time, and accumulated work. Together they include 32 exercises with solutions and two executable notebooks. <a href="/course-packet.pdf#nameddest=chapter.12">Primality and factoring →</a> <a href="/course-packet.pdf#nameddest=chapter.13">RSA and Bitcoin proof of work →</a></p>
        <p className="observation" id="primality-cryptography-lectures"><b>Lecture slides:</b> Expanded decks accompany Chapters 12–13, with step-by-step calculations, explanatory examples, proofs, and practice questions. Primality and factoring has 45 slides; RSA and Bitcoin has 47. <a href="/lectures/primality-cryptography/lecture-1-primality-factoring.pdf">Lecture 1: Primality testing and factoring (PDF) →</a> <a href="/lectures/primality-cryptography/lecture-2-rsa-bitcoin.pdf">Lecture 2: RSA and Bitcoin proof of work (PDF) →</a></p>
      </section>

      <section className="section practice-section" aria-labelledby="descent-intro"><div className="course-cta"><div><p className="eyebrow">New proof journey</p><strong id="descent-intro">Pythagorean triples and infinite descent</strong><span>Classify integer right triangles, then prove the quartic and cubic Fermat cases. Includes a triple generator, complete descent arguments, and eight exercises with answers.</span></div><a href="/pythagorean-descent">Open the triples & descent lesson →</a></div></section>

      <section className="section labs-section" id="labs">
        <div className="section-heading light"><div><p className="eyebrow">Interactive companion</p><h2>Touch the structure.</h2></div><p>Every experiment is paired with a proof question. Computation is the microscope—not the oracle.</p></div>
        <nav className="lab-jump-links" aria-label="Number theory labs"><a href="#fractions">Continued fractions</a><a href="#pell">Pell & palindromes</a><a href="#cattle">Archimedes’ cattle</a><a href="#sage">Sage notebooks</a></nav><div className="labs-stack"><EuclidLab /><ContinuedFractionLab /><VenusOrbitLab /><ModularLab /><NecklaceLab /><PascalLab /><PrimeLab /><PellLab /><CattleLab /></div>
      </section>

      <section className="section practice-section" id="practice">
        <div className="assessment-home-link"><p>Ready to work through a problem?</p><a href="/assessments">Browse student problem sets & quizzes <span aria-hidden="true">→</span></a></div>
        <div className="section-heading"><div><p className="eyebrow">Practice architecture</p><h2>From calculation to explanation.</h2></div><p>Weekly work mixes three modes. The aim is not merely to get an answer, but to know what kind of reasoning produced it.</p></div>
        <div className="practice-grid">
          <article><span>01</span><h3>Fluency</h3><p>Focused calculations make later proofs readable.</p><strong>Example</strong><blockquote>Express gcd(527, 341) as 527x + 341y.</blockquote></article>
          <article><span>02</span><h3>Reasoning</h3><p>Intermediate claims guide students through complete proofs.</p><strong>Example</strong><blockquote>Why does a nonconstant word of prime length have exactly p rotations?</blockquote></article>
          <article><span>03</span><h3>Exploration</h3><p>Generate evidence, form a conjecture, then test its limits.</p><strong>Example</strong><blockquote>Color Pascal’s triangle modulo p. What do its repeating blocks know about base p?</blockquote></article>
        </div>
      </section>

      <section className="section sage-section" id="sage">
        <div className="section-heading"><div><p className="eyebrow">SageMath companion</p><h2>Compute exactly. Then explain why.</h2></div><p>Nine notebooks pair executable calculations with proof questions. Open a notebook in Jupyter with the SageMath kernel and run from the first cell.</p></div>
        <div className="sage-grid">
          <article><span>01 · Foundations and extensions</span><h3>Euclid & continued fractions</h3><p>The sieve, Bézout, convergents, matrix identities, Pell, Khinchin–Lévy experiments, and Gosper’s arithmetic.</p><a href="/01_euclid_and_continued_fractions.ipynb" download>Download notebook ↓</a></article>
          <article><span>02 · Arithmetic and symmetry</span><h3>Clocks, necklaces & groups</h3><p>Extended gcd, CRT, interpolation, Fibonacci pairs, and Euler’s theorem through necklaces. Later: extensions, Frobenius, and exact periods. Runs in SageMath or Python.</p><a href="/02_modular_necklaces_and_groups.ipynb" download>Download notebook ↓</a><a href="/02_modular_necklaces_and_groups.sage" download>Download script ↓</a></article>
          <article><span>03 · Prime divisibility</span><h3>Pascal & prime counting</h3><p>Compute finite Euler products, then compare prime counts with Chebyshev’s bounds. Explore carries in Pascal’s triangle.</p><a href="/03_pascal_and_prime_counting.ipynb" download>Download notebook ↓</a></article>
          <article className="sage-recent"><span>04 · New focused lab</span><h3>Möbius, Lagrange & Galois</h3><p>Compose matrices, conjugate a period, detect repeated integer states, test reduced surds, and reverse a period.</p><a href="/04_mobius_lagrange_galois.ipynb" download>Download notebook ↓</a><a href="/04_mobius_lagrange_galois.sage" download>Sage script ↓</a></article>
          <article className="sage-recent"><span>05 · New focused lab</span><h3>Pell & the Cattle of the Sun</h3><p>Prove the exact norm identity, inspect palindromes, generate Pell units, and verify Archimedes’ complete herd.</p><a href="/05_pell_and_archimedes.ipynb" download>Download notebook ↓</a><a href="/05_pell_and_archimedes.sage" download>Sage script ↓</a></article>
          <article className="sage-recent"><span>06 · Counts and inverses</span><h3>Möbius & Fourier inversion</h3><p>Recover totients and exact periods. Explore posets, partition coefficients, and Fourier inversion as interpolation at roots of unity. Runs in SageMath or Python.</p><a href="/06_mobius_inversion_and_fourier.ipynb" download>Download notebook ↓</a><a href="/06_mobius_inversion_and_fourier.sage" download>Download script ↓</a></article>
          <article className="sage-recent"><span>07 · Quadratic reciprocity</span><h3>Grids, Gauss sums & Jacobi symbols</h3><p>Reconstruct the grid proofs, inspect Gauss sums, and compute Jacobi symbols. Use the same function to run Solovay–Strassen and find a witness for 561. Runs in SageMath or Python.</p><a href="/07_quadratic_reciprocity.ipynb" download>Download notebook ↓</a><a href="/07_quadratic_reciprocity.sage" download>Download script ↓</a></article>
          <article className="sage-recent"><span>08 · Primality and factoring</span><h3>Witnesses, certificates & factors</h3><p>Compare prime tests, verify a certificate, try Fermat and Pollard methods, and discover a factor through a failed elliptic-curve inverse. Runs in SageMath or Python.</p><a href="/08_primality_and_factoring.ipynb" download>Download notebook ↓</a><a href="/08_primality_and_factoring.sage" download>Download script ↓</a></article>
          <article className="sage-recent"><span>09 · Cryptographic applications</span><h3>RSA & proof of work</h3><p>Check RSA on every message residue, solve a small hash puzzle, and verify Bitcoin’s historical genesis header. Runs in SageMath or Python.</p><a href="/09_rsa_and_proof_of_work.ipynb" download>Download notebook ↓</a><a href="/09_rsa_and_proof_of_work.sage" download>Download script ↓</a></article>
        </div>
        <p className="sage-instructions">With SageMath installed, start <code>sage -n jupyterlab</code>, open the downloaded notebook, and select the SageMath kernel. The downloadable scripts run with <code>sage filename.sage</code>; Labs 2, 6, 7, 8, and 9 also run in standard Python. The notebooks distinguish computational evidence from the proof still required.</p>
      </section>

      <section className="closing"><div><p className="eyebrow">The central lesson</p><h2>Proof is a way of seeing why a pattern had to appear.</h2><p>Print the formal development. Use the web to experiment. Move between them until the computation and the proof tell the same story.</p><div className="hero-actions"><a className="button primary" href="#euclid">Begin with Euclid</a><a className="button quiet" href="/course-packet.pdf">Open the PDF edition</a></div></div><div className="closing-mark">∴</div></section>

      <footer><a className="brand" href="#top"><span>PP</span><b>Patterns, Proofs,<br />and Primes</b></a><p>An adaptable teaching draft for an introductory number theory course.</p><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
