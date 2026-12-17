"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./IndexHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

type Build = {
  title: string; kind: string; price: string; weeks: string;
  problem: string; decision: string; deliverables: string; scene: number;
};

const BUILDS: Build[] = [
  { title: "Receptionist Agent", kind: "Automated agent", price: "from $250", weeks: "1–2 weeks", scene: 0,
    problem: "A clinic loses bookings after hours because nobody answers.",
    decision: "The agent answers, checks real slots, and books — it never invents a time.",
    deliverables: "Call and chat handling, slot picking, booking log, handoff to a human." },
  { title: "SaaS Client Portal", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", scene: 1,
    problem: "Clients email for invoices and status because there is nowhere to look.",
    decision: "One portal for plans, invoices and progress, with checkout built in.",
    deliverables: "Dashboard, plans, checkout, invoices, CSV export." },
  { title: "Shopify Storefront", kind: "Shopify store", price: "from $250", weeks: "1–3 weeks", scene: 2,
    problem: "A good product buried in a default theme nobody trusts.",
    decision: "Fast pages, honest filters, quick-view that does not fight the buyer.",
    deliverables: "Storefront, filters, quick-view, cart, checkout setup." },
  { title: "B2B SaaS Website", kind: "Website", price: "from $350", weeks: "2–3 weeks", scene: 3,
    problem: "A serious product explained like every other landing page.",
    decision: "The page is built around the buyer's one question, answered with proof.",
    deliverables: "Marketing site, pricing, FAQ, booking form." },
  { title: "Support Agent", kind: "Automated agent", price: "from $250", weeks: "1–2 weeks", scene: 4,
    problem: "Support answers the same questions while real problems wait.",
    decision: "Answers come only from your documents, with the source shown.",
    deliverables: "Document search, cited answers, human handoff, quality checks." },
  { title: "Ops Dashboard", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", scene: 5,
    problem: "Work runs on spreadsheets and memory, so things slip quietly.",
    decision: "Every workflow visible in one place, with approvals before anything sends.",
    deliverables: "Live log, workflow board, approvals, integrations." },
];

const RATES: [string, string, string][] = [
  ["Audit — credited toward the build", "$50", "Fixed scope, written plan, ship date."],
  ["Automated agent", "from $250", "Receptionist, support, or internal automation."],
  ["Shopify store", "from $250", "Storefront, products, checkout."],
  ["Website", "from $350", "Designed and built, not a theme swap."],
  ["SaaS product", "from $750", "Portal, dashboard, or full product build."],
  ["Retainer", "$250 / month", "Improvements and fixes after launch."],
];

function Scene({ n }: { n: number }) {
  const ink = "#0A0A0A", paper = "#F4F4F0", red = "#FF3A26", grey = "#C9C9C2";
  const scenes = [
    // booking grid
    <svg key="s" viewBox="0 0 320 220"><rect width="320" height="220" fill={ink}/>{[0,1,2,3].map(r=>[0,1,2,3,4].map(c=><rect key={r+"-"+c} x={28+c*54} y={30+r*42} width="42" height="30" fill={r===1&&c===2?red:paper} opacity={r===1&&c===2?1:.28}/>))}<text x="28" y="205" fill={paper} fontSize="13" fontFamily="Archivo,sans-serif">Tue 10:30 — booked</text></svg>,
    // portal bars
    <svg key="s" viewBox="0 0 320 220"><rect width="320" height="220" fill={paper}/><rect x="0" width="64" height="220" fill={ink}/>{[70,110,88,140,120,165].map((h,i)=><rect key={i} x={88+i*36} y={190-h} width="22" height={h} fill={i===5?red:ink}/>)}<line x1="80" y1="190" x2="305" y2="190" stroke={ink} strokeWidth="2"/></svg>,
    // storefront
    <svg key="s" viewBox="0 0 320 220"><rect width="320" height="220" fill={paper}/>{[0,1,2].map(i=><g key={i}><rect x={28+i*96} y="34" width="80" height="104" fill={i===1?ink:grey}/><rect x={28+i*96} y="150" width="56" height="8" fill={ink}/><rect x={28+i*96} y="166" width="34" height="8" fill={i===1?red:grey}/></g>)}<text x="28" y="205" fill={ink} fontSize="13" fontFamily="Archivo,sans-serif">Cart — 2 items</text></svg>,
    // site layout
    <svg key="s" viewBox="0 0 320 220"><rect width="320" height="220" fill={ink}/><text x="26" y="72" fill={paper} fontSize="34" fontWeight="700" fontFamily="Archivo,sans-serif">Ship on</text><text x="26" y="110" fill={paper} fontSize="34" fontWeight="700" fontFamily="Archivo,sans-serif">the date<tspan fill={red}>.</tspan></text><rect x="26" y="140" width="120" height="34" fill={red}/><text x="40" y="162" fill={paper} fontSize="13" fontFamily="Archivo,sans-serif">Book a call</text></svg>,
    // support chat
    <svg key="s" viewBox="0 0 320 220"><rect width="320" height="220" fill={paper}/><rect x="24" y="28" width="180" height="42" rx="4" fill={grey}/><rect x="116" y="88" width="180" height="58" rx="4" fill={ink}/><rect x="132" y="104" width="130" height="8" fill={paper}/><rect x="132" y="122" width="90" height="8" fill={red}/><text x="24" y="185" fill={ink} fontSize="13" fontFamily="Archivo,sans-serif">Source: refund-policy.pdf, p.2</text></svg>,
    // ops log
    <svg key="s" viewBox="0 0 320 220"><rect width="320" height="220" fill={ink}/>{["09:12  invoice sent","09:14  stock checked","09:15  approval needed","09:16  order packed","09:18  label printed"].map((t,i)=><text key={i} x="26" y={48+i*34} fill={i===2?red:paper} fontSize="15" fontFamily="Archivo,sans-serif">{t}</text>)}</svg>,
  ];
  return scenes[n];
}

export default function IndexHome() {
  const [open, setOpen] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");
  const previewRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    const tick = () => setClock(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);

  useEffect(() => {
    let raf = 0;
    const move = (e: MouseEvent) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; };
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * 0.11; p.y += (p.ty - p.y) * 0.11;
      const el = previewRef.current;
      if (el) el.style.transform = `translate(${p.x + 28}px, ${p.y - 110}px) rotate(${(p.tx - p.x) * 0.012}deg)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move); raf = requestAnimationFrame(loop);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    const els = document.querySelectorAll(`.${styles.reveal}`);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add(styles.in); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach(el => io.observe(el)); return () => io.disconnect();
  }, []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  return (
    <main className={styles.page}>
      <div ref={previewRef} className={`${styles.preview} ${hover !== null ? styles.previewOn : ""}`} aria-hidden="true">
        {hover !== null && <Scene n={BUILDS[hover].scene} />}
      </div>

      <header className={styles.top}>
        <span>Zulfiqar Ali</span>
        <span className={styles.topMid}>Faisalabad, Pakistan — {clock} PKT</span>
        <a href="#rates">Rates</a>
        <a className={styles.topCta} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>Claim the slot</a>
      </header>

      <section className={styles.hero}>
        <p className={styles.slot}><span className={styles.dot} /> One build slot open — January 2027</p>
        <h1>One build<br />at a time<span className={styles.red}>.</span></h1>
        <div className={styles.heroRow}>
          <p className={styles.lede}>
            I design and build automated agents, Shopify stores, websites and SaaS
            products for founders who need customers, not prototypes. Fixed scope.
            Shipped on the date agreed, in writing, before we start.
          </p>
          <div className={styles.heroMeta}>
            <p>Audit <strong>$50</strong>, credited toward the build.</p>
            <p>Beginner rates while I build a public record.</p>
            <a className={styles.bigLink} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>Start with the audit</a>
          </div>
        </div>
      </section>

      <section className={styles.index} aria-label="Concept builds">
        <div className={`${styles.indexHead} ${styles.reveal}`}>
          <h2>Index of builds</h2>
          <p>Concept builds with simulated data — shown so you can judge the work, not dressed up as client history. Hover to preview, click for the reasoning.</p>
        </div>
        <ul className={styles.list} onMouseLeave={() => setHover(null)}>
          {BUILDS.map((b, i) => (
            <li key={b.title} className={styles.rowWrap}>
              <button
                className={`${styles.row} ${open === i ? styles.rowOpen : ""}`}
                aria-expanded={open === i}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onBlur={() => setHover(null)}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
                <span className={styles.title}>{b.title}</span>
                <span className={styles.kind}>{b.kind}</span>
                <span className={styles.weeks}>{b.weeks}</span>
                <span className={styles.price}>{b.price}</span>
                <span className={styles.plus} aria-hidden="true">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <div className={styles.detail}>
                  <div className={styles.detailScene}><Scene n={b.scene} /></div>
                  <div>
                    <p><strong>The problem.</strong> {b.problem}</p>
                    <p><strong>The decision.</strong> {b.decision}</p>
                    <p><strong>You get.</strong> {b.deliverables}</p>
                    <p className={styles.sim}>Concept build, simulated data.</p>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section id="rates" className={`${styles.rates} ${styles.reveal}`}>
        <h2>Rates, in writing</h2>
        <table>
          <tbody>
            {RATES.map(([name, price, note]) => (
              <tr key={name}><td>{name}</td><td className={styles.ratePrice}>{price}</td><td className={styles.rateNote}>{note}</td></tr>
            ))}
          </tbody>
        </table>
        <p className={styles.ratesFoot}>Founding rates. They rise after the first paid projects and reviews — the price agreed at the audit is the price you pay.</p>
      </section>

      <section className={`${styles.process} ${styles.reveal}`}>
        <h2>How the slot runs</h2>
        <ol>
          <li><strong>Audit.</strong> We scope the build and fix the ship date. $50, credited.</li>
          <li><strong>Build.</strong> You see progress on a live link, not screenshots.</li>
          <li><strong>Ship.</strong> Delivered on the agreed date, with handover notes.</li>
          <li><strong>Stay.</strong> Retainer if you want it to keep improving.</li>
        </ol>
      </section>

      <footer className={styles.footer}>
        <p className={styles.footerBig}>January has<br />one chair<span className={styles.red}>.</span></p>
        <div className={styles.footerRow}>
          <a className={styles.mail} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>{EMAIL}</a>
          <button className={styles.copyBtn} onClick={copy}>{copied ? "Copied" : "Copy email"}</button>
          <span>© 2026 Zulfiqar Ali — Faisalabad</span>
        </div>
      </footer>
    </main>
  );
}
