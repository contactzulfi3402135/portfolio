"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import s from "./AwardHome.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const EMAIL = "contact.zulfi3402135@icloud.com";

type Build = { id: string; sheet: string; title: string; kind: string; weeks: string; price: string; problem: string; decision: string; deliver: string[]; tags: string[]; note: string };
const BUILDS: Build[] = [
  { id: "reception", sheet: "D-01", title: "The receptionist", kind: "Automated agent", weeks: "1–2 weeks", price: "from $250", problem: "Calls and messages arrive after hours. Nobody answers, so the booking goes to whoever replies first.", decision: "One agent across phone and chat, wired to a real calendar. It books, reschedules, and hands off the moment a human is needed.", deliver: ["Booking + reschedule flow", "Calendar sync", "Human handoff rules", "Call / chat log"], tags: ["Automated agents", "Booking flows", "Calendar sync", "Handoff rules"], note: "02:14 — booked, no human awake" },
  { id: "portal", sheet: "D-02", title: "The client portal", kind: "SaaS product", weeks: "3–5 weeks", price: "from $750", problem: "Clients chase invoices, files and updates across email threads. The work is done; the chasing eats the week.", decision: "A single signed-in portal: projects, invoices, files, approvals. Clients self-serve; you stop forwarding documents.", deliver: ["Accounts + roles", "Invoicing + payments", "File vault", "Approval trail"], tags: ["SaaS", "Dashboards", "Payments", "Accounts"], note: "one door, every client" },
  { id: "store", sheet: "D-03", title: "The storefront", kind: "Shopify store", weeks: "1–3 weeks", price: "from $250", problem: "A default theme, slow pages, and a checkout that leaks buyers between cart and payment.", decision: "A stripped, fast storefront with one argument per product page and nothing between the buyer and checkout.", deliver: ["Custom theme", "Product pages that argue", "Fast checkout path", "Launch checklist"], tags: ["Shopify", "Storefront", "Checkout", "Speed"], note: "shelf to checkout, no detours" },
  { id: "argument", sheet: "D-04", title: "One argument", kind: "Website", weeks: "1–2 weeks", price: "from $350", problem: "Feature lists nobody reads. Visitors leave unsure what the product does or why it matters.", decision: "The whole site built around one claim, proved section by section, ending in one action. No filler sections.", deliver: ["Message + structure", "Design + build", "Motion system", "Analytics wired"], tags: ["Websites", "Landing pages", "Motion", "Analytics"], note: "one claim, proved in order" },
  { id: "answers", sheet: "D-05", title: "Cited answers", kind: "Automated agent", weeks: "2–3 weeks", price: "from $250", problem: "Support answers are slow, inconsistent, and sometimes invented. Trust dies on the first wrong reply.", decision: "An agent that answers only from your documents and cites the exact passage. No source, no answer — it escalates.", deliver: ["Document ingestion", "Cited replies", "Escalation path", "Answer log"], tags: ["Automated agents", "Support", "Documents", "Citations"], note: "no source, no answer" },
  { id: "ops", sheet: "D-06", title: "The ops desk", kind: "SaaS product", weeks: "3–5 weeks", price: "from $750", problem: "Approvals, queues and hand-offs live in chat threads. Nothing is visible until something is late.", decision: "One desk for queues, approvals and a live log. Every task has an owner, a state, and a timestamp.", deliver: ["Queues + owners", "Approval steps", "Live activity log", "Weekly digest"], tags: ["SaaS", "Operations", "Approvals", "Dashboards"], note: "every task, owned and timed" },
];

const SERVICES = [
  { ref: "S.1", name: "Automated agent", includes: ["Booking, support or follow-up flow", "Calendar / document wiring", "Human handoff rules", "Log you can audit"], duration: "1–3 weeks", rate: "from $250" },
  { ref: "S.2", name: "Shopify store", includes: ["Custom theme, fast by default", "Product pages with one argument", "Short checkout path", "Launch checklist"], duration: "1–3 weeks", rate: "from $250" },
  { ref: "S.3", name: "Website", includes: ["Message + structure first", "Design + build, motion included", "Analytics wired", "Copy tightened with you"], duration: "1–2 weeks", rate: "from $350" },
  { ref: "S.4", name: "SaaS product", includes: ["Accounts, roles, payments", "Dashboard that answers one question", "Admin view for you", "Handover notes"], duration: "3–5 weeks", rate: "from $750" },
];

const REVISIONS = [
  { rev: "R1", name: "Audit", text: "I read your current site, store or workflow and write down what is leaking money or time. Fixed scope, fixed price, credited toward the build.", when: "2–3 days" },
  { rev: "R2", name: "Drawing", text: "Structure, screens and flows on paper before code. You approve the drawing; the price and ship date are agreed in writing here.", when: "Week 1" },
  { rev: "R3", name: "Build", text: "One build at a time, mine alone. You see a working link as it grows, not a reveal at the end.", when: "Weeks 1–5" },
  { rev: "R4", name: "Ship + handover", text: "Launched on the date agreed, with notes plain enough that another developer could take over. Retainer if you want me on call.", when: "Ship date" },
];

const FAQS = [
  { q: "Why one slot at a time?", a: "Because divided attention is how ship dates slip. Your build is the only build until it ships." },
  { q: "What does the $50 audit include?", a: "A written read of your site, store or workflow: what leaks, what to fix first, and a fixed price for doing it. The $50 is credited toward the build if we proceed." },
  { q: "Are the builds on this sheet real client work?", a: "They are concept builds with simulated data, labelled as such. They show how I think and build; I will not invent clients or results." },
  { q: "Where are you, and when do we talk?", a: "Faisalabad, Pakistan — PKT, UTC+5. I keep overlap hours for Europe and US mornings, and reply within one working day." },
  { q: "Which languages?", a: "English for work, Urdu natively. Everything written — scope, price, dates — is in plain English." },
  { q: "What if the date slips?", a: "The date is agreed in writing at the drawing stage. If I see risk, you hear it from me first, with options — not silence." },
];

const RANGES: Record<string, [number, number]> = {
  "Automated agent": [250, 450],
  "Shopify store": [250, 450],
  Website: [350, 600],
  "SaaS product": [750, 1400],
};

function Plate({ id }: { id: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;
  return (
    <svg viewBox="0 0 560 360" role="img" aria-label="Line drawing of the concept build" className={s.plateSvg}>
      <defs>
        <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="560" height="360" fill="url(#grid)" />
      {id === "reception" && (<g {...common}><path d="M40 210 Q110 120 180 210 T320 210 T460 210" /><rect x="380" y="70" width="130" height="110" /><path d="M380 105h130M415 70v-18M475 70v-18" /><circle cx="445" cy="140" r="22" /><path d="M445 140l14-10" /><path d="M60 290h440" strokeDasharray="5 6" /></g>)}
      {id === "portal" && (<g {...common}><rect x="150" y="50" width="260" height="260" /><path d="M150 110h260M150 170h260M150 230h260" /><circle cx="200" cy="80" r="14" /><path d="M240 80h120M185 140h190M185 200h140M185 260h170" /><path d="M90 310V90M470 310V90" strokeDasharray="5 6" /></g>)}
      {id === "store" && (<g {...common}><path d="M70 120h420M70 120l30-60h360l30 60" /><path d="M110 120v170M450 120v170M110 290h340" /><rect x="150" y="160" width="70" height="90" /><rect x="245" y="160" width="70" height="90" /><rect x="340" y="160" width="70" height="90" /><path d="M150 205h70M245 205h70M340 205h70" /></g>)}
      {id === "argument" && (<g {...common}><path d="M280 40v250" /><path d="M280 90L120 150M280 150l160 50M280 210L120 260" /><circle cx="280" cy="60" r="16" /><rect x="70" y="135" width="100" height="34" /><rect x="390" y="185" width="100" height="34" /><rect x="70" y="245" width="100" height="34" /><path d="M180 300h200" strokeDasharray="5 6" /></g>)}
      {id === "answers" && (<g {...common}><rect x="70" y="60" width="170" height="230" /><path d="M95 105h120M95 140h120M95 175h80M95 230h120M95 265h60" /><rect x="320" y="90" width="180" height="80" /><path d="M345 120h130M345 145h90" /><path d="M240 175h80" /><circle cx="410" cy="245" r="34" /><path d="M410 245l18-14" /></g>)}
      {id === "ops" && (<g {...common}><path d="M70 300V70M70 300h430" /><path d="M110 260l80-60 70 30 90-90 80 40" /><circle cx="190" cy="200" r="7" /><circle cx="350" cy="140" r="7" /><circle cx="430" cy="180" r="7" /><path d="M110 110h150M110 140h100" strokeDasharray="5 6" /></g>)}
    </svg>
  );
}

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [notes, setNotes] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");
  const [coord, setCoord] = useState<[number, number] | null>(null);
  const [kind, setKind] = useState("SaaS product");
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      el.querySelectorAll<SVGPathElement>(".draw-path").forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, delay: 0.15 * i, ease: "power2.inOut" });
      });
      gsap.from("[data-hero-line]", { y: 46, opacity: 0, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.2 });
      gsap.utils.toArray<HTMLElement>("[data-sheethead]").forEach((h) => {
        gsap.from(h, { x: -56, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: h, start: "top 86%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((r) => {
        gsap.from(r, { scaleX: 0, transformOrigin: "left center", duration: 1.2, ease: "power3.inOut", scrollTrigger: { trigger: r, start: "top 92%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((r) => {
        gsap.from(r, { y: 38, opacity: 0, duration: 0.85, ease: "power3.out", scrollTrigger: { trigger: r, start: "top 90%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-stamp]").forEach((r) => {
        gsap.from(r, { scale: 1.9, opacity: 0, rotate: -14, duration: 0.55, ease: "power4.in", scrollTrigger: { trigger: r, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((r) => {
        gsap.fromTo(r, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: r, start: "top bottom", end: "bottom top", scrub: true } });
      });
      el.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
        const move = (e: MouseEvent) => {
          const b = btn.getBoundingClientRect();
          gsap.to(btn, { x: (e.clientX - b.left - b.width / 2) * 0.25, y: (e.clientY - b.top - b.height / 2) * 0.35, duration: 0.4, ease: "power3.out" });
        };
        const leave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
        btn.addEventListener("mousemove", move);
        btn.addEventListener("mouseleave", leave);
      });
    }, el);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const build = BUILDS[active];
  const estimate = useMemo(() => {
    const [lo, hi] = RANGES[kind];
    const f = rush ? 1.4 : 1;
    return [Math.round((lo * f) / 10) * 10, Math.round((hi * f) / 10) * 10];
  }, [kind, rush]);
  const claimHref = `mailto:${EMAIL}?subject=${encodeURIComponent(`January slot — ${kind}`)}&body=${encodeURIComponent(`Zulfiqar,\n\nI want the January 2027 slot for a ${kind.toLowerCase()}.\nEstimated range on your sheet: $${estimate[0]}–$${estimate[1]}${rush ? " (rush)" : ""}${retainer ? ", plus $250/mo retainer" : ""}.\nStart with the $50 audit, credited toward the build.\n\nWhat it is:\n`)}`;

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };

  return (
    <div ref={root} className={s.page}>
      <a className={s.skip} href="#spec">Skip to specification</a>

      <nav className={s.strip} aria-label="Sheets">
        <span className={s.stripMark}>ZA·2027·01</span>
        <a href="#spec">Specification</a>
        <a href="#drawings">Drawings</a>
        <a href="#revisions">Revisions</a>
        <a href="#quantities">Quantities</a>
        <a href="#notes">Notes</a>
        <a href="#signoff">Sign-off</a>
      </nav>

      <main className={s.sheet}>
        {/* HERO — a drawing, not a billboard */}
        <header className={s.hero}>
          <div className={s.heroText}>
            <p className={s.kicker} data-hero-line>Drawing set ZA-2027-01 · Sheet 00 · Faisalabad {clock} PKT</p>
            <h1 className={s.h1}>
              <span data-hero-line>Drawn first.</span>
              <span data-hero-line className={s.h1Italic}>Then built,</span>
              <span data-hero-line>once, properly.</span>
            </h1>
            <p className={s.lede} data-hero-line>
              I am Zulfiqar Ali, Product Engineer for SaaS Founders. SaaS products, automated
              agents, websites and Shopify stores — specified on paper, priced in writing,
              shipped on the date agreed. One build at a time.
            </p>
            <div className={s.heroCtas} data-hero-line>
              <a className={s.cta} data-magnetic href={claimHref}>Claim the January slot</a>
              <a className={s.ctaGhost} href="#drawings">Inspect the drawings ↓</a>
            </div>
            <dl className={s.heroMeta} data-hero-line>
              <div><dt>Availability</dt><dd>One slot — January 2027</dd></div>
              <div><dt>Audit</dt><dd>$50, credited toward build</dd></div>
              <div><dt>Response</dt><dd>Within one working day</dd></div>
            </dl>
          </div>

          <figure
            className={s.diagram}
            onMouseMove={(e) => { const b = e.currentTarget.getBoundingClientRect(); setCoord([Math.round(((e.clientX - b.left) / b.width) * 100), Math.round(((e.clientY - b.top) / b.height) * 100)]); }}
            onMouseLeave={() => setCoord(null)}
          >
            <svg viewBox="0 0 560 440" role="img" aria-label="System diagram: visitor to website to booking or checkout to dashboard, with an automated agent loop" className={s.diagramSvg}>
              <defs>
                <pattern id="hgrid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M28 0H0V28" fill="none" stroke="currentColor" strokeOpacity="0.13" />
                </pattern>
              </defs>
              <rect width="560" height="440" fill="url(#hgrid)" />
              <g fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="40" y="180" width="110" height="70" />
                <rect x="225" y="180" width="110" height="70" />
                <rect x="410" y="110" width="110" height="64" />
                <rect x="410" y="260" width="110" height="64" />
                <rect x="225" y="330" width="110" height="64" />
                <path className="draw-path" d="M150 215h75" />
                <path className="draw-path" d="M335 200l75-58" />
                <path className="draw-path" d="M335 232l75 60" />
                <path className="draw-path" d="M465 324v40H335" />
                <path className="draw-path" d="M225 362H95V250" />
                <path d="M40 90h480" strokeDasharray="4 6" strokeOpacity="0.6" />
                <path d="M40 82v16M520 82v16" strokeOpacity="0.6" />
              </g>
              <g fill="currentColor" fontFamily="var(--font-mono)" fontSize="13" letterSpacing="1">
                <text x="62" y="220">VISITOR</text>
                <text x="248" y="220">WEBSITE</text>
                <text x="428" y="147">BOOKING /</text>
                <text x="428" y="165">CHECKOUT</text>
                <text x="428" y="297">DASHBOARD</text>
                <text x="242" y="367">AGENT</text>
                <text x="238" y="80">ONE BUILD, END TO END</text>
              </g>
              <g fill="#C1272D" fontFamily="var(--font-mono)" fontSize="12">
                <text x="352" y="150">no leaks here →</text>
                <text x="60" y="420">answers at 02:14 ↑</text>
              </g>
            </svg>
            {coord && (<>
              <span className={s.crossV} style={{ left: `${coord[0]}%` }} />
              <span className={s.crossH} style={{ top: `${coord[1]}%` }} />
              <span className={s.coord}>x{coord[0]} y{coord[1]}</span>
            </>)}
            <figcaption>Fig. 00 — the whole system on one sheet. Move across it; every part is accounted for before code.</figcaption>
          </figure>
        </header>

        {/* SHEET 01 — SPECIFICATION (services before work) */}
        <section id="spec" className={s.section}>
          <div className={s.sheetHead} data-sheethead>
            <span className={s.sheetNo}>Sheet 01</span>
            <h2>Specification</h2>
            <p>What can be ordered, what is included, how long it takes. Nothing vague enough to argue about later.</p>
          </div>
          <div className={s.rule} data-rule />
          <div className={s.specTable} role="table" aria-label="Services specification">
            {SERVICES.map((sv) => (
              <article key={sv.ref} className={s.specRow} data-reveal>
                <span className={s.specRef}>{sv.ref}</span>
                <h3>{sv.name}</h3>
                <ul>{sv.includes.map((i) => <li key={i}>{i}</li>)}</ul>
                <div className={s.specNums}><span>{sv.duration}</span><strong>{sv.rate}</strong></div>
              </article>
            ))}
          </div>
          <p className={s.tools} data-reveal>
            <span>Tools on the bench</span> Next.js · TypeScript · React · Shopify · GSAP motion ·
            automated agents · SaaS dashboards · checkout / booking / support flows · analytics
          </p>
        </section>

        {/* SHEET 02 — DRAWINGS (work viewer) */}
        <section id="drawings" className={s.section}>
          <div className={s.sheetHead} data-sheethead>
            <span className={s.sheetNo}>Sheet 02</span>
            <h2>Drawings</h2>
            <p>Six concept builds, simulated data — labelled honestly. They show the thinking you are buying.</p>
          </div>
          <div className={s.rule} data-rule />
          <div className={s.viewer}>
            <div className={s.drawingList} role="tablist" aria-label="Concept builds">
              {BUILDS.map((b, i) => (
                <button key={b.id} role="tab" aria-selected={i === active} className={i === active ? s.drawingBtnOn : s.drawingBtn} onClick={() => setActive(i)}>
                  <span>{b.sheet}</span>{b.title}<em>{b.kind}</em>
                </button>
              ))}
              <label className={s.noteToggle}>
                <input type="checkbox" checked={notes} onChange={(e) => setNotes(e.target.checked)} />
                Red-pencil notes
              </label>
            </div>
            <div className={s.plateWrap}>
              <div className={s.plate} key={build.id}>
                <div data-parallax><Plate id={build.id} /></div>
                {notes && <span className={s.redNote}>{build.note}</span>}
                <span className={s.plateStamp} data-stamp>CONCEPT · SIMULATED</span>
              </div>
              <div className={s.plateText} key={build.id + "-t"}>
                <p className={s.plateMeta}>{build.sheet} · {build.kind} · {build.weeks} · {build.price} · Role: design + build</p>
                <h3>{build.title}</h3>
                <p><strong>Problem.</strong> {build.problem}</p>
                <p><strong>Decision.</strong> {build.decision}</p>
                <ul className={s.deliver}>{build.deliver.map((d) => <li key={d}>{d}</li>)}</ul>
                <p className={s.tags}>{build.tags.join("  /  ")}</p>
              </div>
            </div>
          </div>
        </section>

        {/* SHEET 03 — REVISIONS (process) */}
        <section id="revisions" className={s.section}>
          <div className={s.sheetHead} data-sheethead>
            <span className={s.sheetNo}>Sheet 03</span>
            <h2>Revision table</h2>
            <p>How a build moves from first read to shipped. Each revision is approved before the next begins.</p>
          </div>
          <div className={s.rule} data-rule />
          <div>
            {REVISIONS.map((r) => (
              <article key={r.rev} className={s.revRow} data-reveal>
                <span className={s.revStamp} data-stamp>{r.rev}</span>
                <h3>{r.name}</h3>
                <p>{r.text}</p>
                <span className={s.revWhen}>{r.when}</span>
              </article>
            ))}
          </div>
        </section>

        {/* SHEET 04 — BILL OF QUANTITIES (pricing + estimator) */}
        <section id="quantities" className={s.section}>
          <div className={s.sheetHead} data-sheethead>
            <span className={s.sheetNo}>Sheet 04</span>
            <h2>Bill of quantities</h2>
            <p>Founding rates while the January slot is open. Measure your build; the estimate writes the email for you.</p>
          </div>
          <div className={s.rule} data-rule />
          <div className={s.quantGrid}>
            <table className={s.quantTable}>
              <tbody>
                <tr><td>Audit — credited toward build</td><td>$50</td></tr>
                <tr><td>Automated agent</td><td>from $250</td></tr>
                <tr><td>Shopify store</td><td>from $250</td></tr>
                <tr><td>Website</td><td>from $350</td></tr>
                <tr><td>SaaS product</td><td>from $750</td></tr>
                <tr><td>Retainer — on call after ship</td><td>$250 / mo</td></tr>
              </tbody>
            </table>
            <div className={s.estimator} data-reveal>
              <p className={s.estLabel}>Measure a build</p>
              <div className={s.estKinds} role="group" aria-label="Build type">
                {Object.keys(RANGES).map((k) => (
                  <button key={k} aria-pressed={kind === k} className={kind === k ? s.estOn : s.estBtn} onClick={() => setKind(k)}>{k}</button>
                ))}
              </div>
              <label className={s.check}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush — jump the queue (+40%)</label>
              <label className={s.check}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Retainer after ship ($250/mo)</label>
              <p className={s.estTotal} aria-live="polite">${estimate[0]}–${estimate[1]}{retainer ? " + $250/mo" : ""}</p>
              <p className={s.estFine}>No payment now. Audit first; the slot is yours once scope, price and date are agreed in writing.</p>
              <a className={s.cta} data-magnetic href={claimHref}>Send this measurement</a>
            </div>
          </div>
        </section>

        {/* SHEET 05 — NOTES (FAQ) */}
        <section id="notes" className={s.section}>
          <div className={s.sheetHead} data-sheethead>
            <span className={s.sheetNo}>Sheet 05</span>
            <h2>Drawing notes</h2>
            <p>The questions every founder asks, answered on the sheet where they belong.</p>
          </div>
          <div className={s.rule} data-rule />
          <div>
            {FAQS.map((f, i) => (
              <div key={f.q} className={s.noteRow}>
                <button className={s.noteQ} aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>N{i + 1}</span>{f.q}<em>{openFaq === i ? "−" : "+"}</em>
                </button>
                {openFaq === i && <p className={s.noteA}>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* SIGN-OFF — title block as about/contact */}
        <section id="signoff" className={s.section}>
          <div className={s.sheetHead} data-sheethead>
            <span className={s.sheetNo}>Title block</span>
            <h2>Sign-off</h2>
            <p>One builder, no hand-offs. You deal with the person who drew it and built it.</p>
          </div>
          <div className={s.rule} data-rule />
          <div className={s.signGrid}>
            <div data-reveal>
              <p className={s.bio}>
                I build the way drawings are made: measure twice, argue on paper where it is
                cheap, then cut once. Founders come to me when a prototype needs to become a
                product customers can actually use — and when the date matters as much as
                the design.
              </p>
              <p className={s.signature}>Zulfiqar Ali</p>
              <p className={s.sigRole}>Product Engineer for SaaS Founders</p>
              <div className={s.contactRow}>
                <a className={s.cta} data-magnetic href={claimHref}>Claim the January slot</a>
                <button className={s.ctaGhost} onClick={copyEmail}>{copied ? "Copied ✓" : `Copy ${EMAIL}`}</button>
              </div>
            </div>
            <dl className={s.titleBlock} data-reveal>
              <div><dt>Drawn by</dt><dd>Zulfiqar Ali</dd></div>
              <div><dt>Headline</dt><dd>Product Engineer for SaaS Founders</dd></div>
              <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
              <div><dt>Timezone</dt><dd>PKT · UTC+5 · {clock}</dd></div>
              <div><dt>Overlap</dt><dd>Europe + US mornings</dd></div>
              <div><dt>Languages</dt><dd>English · Urdu</dd></div>
              <div><dt>Rate</dt><dd>From $250 · audit $50 credited</dd></div>
              <div><dt>Availability</dt><dd>One slot — January 2027</dd></div>
              <div><dt>Response</dt><dd>Within one working day</dd></div>
              <div><dt>Scale</dt><dd>One build at a time, full size</dd></div>
            </dl>
          </div>
          <footer className={s.footer}>
            <span>ZA-2027-01 · Rev R4</span>
            <span>Concept builds on this sheet use simulated data.</span>
            <a href="#spec">Back to Sheet 01 ↑</a>
          </footer>
        </section>
      </main>

      {/* Fixed title-block bar — conversion as furniture */}
      <div className={s.titleBar}>
        <span className={s.tbName}>Zulfiqar Ali</span>
        <span className={s.tbSlot}>One slot · Jan 2027 · audit $50 credited</span>
        <a className={s.tbCta} data-magnetic href={claimHref}>Claim slot</a>
      </div>
    </div>
  );
}
