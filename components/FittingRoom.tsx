"use client";

import { useEffect, useMemo, useState } from "react";
import styles from "./FittingRoom.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";
const SLOT_START = new Date(2027, 0, 5); // 5 January 2027

type BuildKind = {
  id: string;
  name: string;
  base: number;
  weeks: number;
  perScreen: number;
  note: string;
};

const KINDS: BuildKind[] = [
  { id: "agent", name: "Automated agent", base: 250, weeks: 2, perScreen: 25, note: "Answers, books, follows up — while you sleep." },
  { id: "shopify", name: "Shopify store", base: 250, weeks: 2, perScreen: 30, note: "A storefront that looks considered, not templated." },
  { id: "website", name: "Website", base: 350, weeks: 3, perScreen: 35, note: "Designed for your business alone. No borrowed layout." },
  { id: "saas", name: "SaaS product", base: 750, weeks: 5, perScreen: 60, note: "Accounts, billing, dashboard — a product people can pay for." },
];

type CaseBuild = {
  title: string;
  kind: string;
  price: string;
  weeks: string;
  problem: string;
  decision: string;
  delivered: string[];
  scene: number;
};

const CASES: CaseBuild[] = [
  {
    title: "Receptionist Agent",
    kind: "Automated agent",
    price: "from $250",
    weeks: "2 weeks",
    problem: "A clinic losing bookings to unanswered calls after hours.",
    decision: "The agent answers in the clinic's own words, offers real slots, and hands anything uncertain to a person instead of guessing.",
    delivered: ["Call and chat answering", "Slot picking with confirmation", "Booking log the owner can read", "Human handoff rules"],
    scene: 0,
  },
  {
    title: "SaaS Client Portal",
    kind: "SaaS product",
    price: "from $750",
    weeks: "5 weeks",
    problem: "A small agency running clients through spreadsheets and email threads.",
    decision: "One quiet portal: clients, plans, invoices and files in a single place, priced in three plain tiers.",
    delivered: ["Client dashboard", "Plans and checkout flow", "Invoices with export", "Admin view for the owner"],
    scene: 1,
  },
  {
    title: "Shopify Storefront",
    kind: "Shopify store",
    price: "from $250",
    weeks: "2 weeks",
    problem: "Good products in a store that looked like every other store.",
    decision: "Large photography, restrained type, filtering that stays out of the way, and a cart that never surprises.",
    delivered: ["Product filtering", "Quick view", "Cart and checkout flow", "Mobile-first layout"],
    scene: 2,
  },
  {
    title: "B2B SaaS Website",
    kind: "Website",
    price: "from $350",
    weeks: "3 weeks",
    problem: "A serious tool described in language nobody remembered.",
    decision: "The page is built around one claim, proven section by section, with pricing a visitor can compare without a sales call.",
    delivered: ["Product story pages", "Pricing with monthly / yearly toggle", "Questions answered plainly", "Fast, accessible build"],
    scene: 3,
  },
  {
    title: "Support Agent",
    kind: "Automated agent",
    price: "from $250",
    weeks: "2 weeks",
    problem: "The same twenty questions, answered by hand, every day.",
    decision: "Answers come only from the company's own documents, each one showing its source, so nobody has to trust a guess.",
    delivered: ["Document-grounded answers", "Source shown with every reply", "Handoff when unsure", "Quality checks before launch"],
    scene: 4,
  },
  {
    title: "Ops Dashboard",
    kind: "SaaS product",
    price: "from $750",
    weeks: "5 weeks",
    problem: "Operations scattered across tools, nobody seeing the whole picture.",
    decision: "One screen for the numbers that matter, a live log of what ran, and approvals that wait for a human where they should.",
    delivered: ["Key numbers at a glance", "Workflow list with live log", "Approval queue", "Tool integrations"],
    scene: 5,
  },
];

const RATES: [string, string, string][] = [
  ["Audit — credited toward your build", "$50", "A written plan: what to build, what it costs, when it ships."],
  ["Automated agent", "from $250", "Answering, booking, support, follow-up."],
  ["Shopify store", "from $250", "Storefront, product pages, checkout."],
  ["Website", "from $350", "Designed and built for your business alone."],
  ["SaaS product", "from $750", "Accounts, billing, dashboard, launch."],
  ["Retainer", "$250 / month", "Improvements and care after launch."],
];

const QUESTIONS: [string, string][] = [
  ["Why one commission at a time?", "Because divided attention is how dates slip. Your build is the only one on the bench until it ships, and the ship date is agreed in writing before work starts."],
  ["Why are the rates low?", "These are beginner rates while I build a public record of shipped work. They are in writing, they will rise, and the quality of the work is not discounted — only the price is."],
  ["Are the builds shown real client work?", "No. They are concept builds with simulated data, labelled as such. I would rather show you honest concepts than invented clients."],
  ["What happens first?", "The $50 audit. You get a written plan with scope, price and ship date. If you go ahead, the $50 comes off the build."],
  ["Where are you, and when do you work?", "Faisalabad, Pakistan. I keep Pakistan hours and reply within a day; calls are scheduled to suit your timezone."],
];

function Scene({ index }: { index: number }) {
  const ink = "#2a0e12";
  const brass = "#a87f3d";
  const stone = "#cfc8ba";
  const wine = "#7a1f2b";
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label="Drawn preview of the concept build" className={styles.scene}>
      <rect width="640" height="420" fill={index % 2 ? "#e3ded2" : "#ddd6c8"} />
      <rect x="0" y="330" width="640" height="90" fill={ink} opacity="0.08" />
      {index === 0 && (
        <g>
          <rect x="150" y="60" width="340" height="300" fill="#f4f0e6" stroke={ink} strokeWidth="2" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect key={`${r}-${c}`} x={180 + c * 72} y={120 + r * 58} width="58" height="40" fill={r === 1 && c === 2 ? wine : stone} />
            ))
          )}
          <rect x="180" y="82" width="150" height="12" fill={ink} />
          <circle cx="470" cy="88" r="14" fill="none" stroke={brass} strokeWidth="4" />
        </g>
      )}
      {index === 1 && (
        <g>
          <rect x="90" y="70" width="460" height="280" fill="#f4f0e6" stroke={ink} strokeWidth="2" />
          <rect x="90" y="70" width="110" height="280" fill={ink} />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="112" y={105 + i * 52} width="66" height="10" fill={i === 0 ? brass : stone} />
          ))}
          {[90, 150, 120, 190].map((h, i) => (
            <rect key={i} x={250 + i * 68} y={320 - h} width="42" height={h} fill={i === 3 ? wine : brass} opacity={i === 3 ? 1 : 0.75} />
          ))}
        </g>
      )}
      {index === 2 && (
        <g>
          {[0, 1, 2].map((c) => (
            <g key={c}>
              <rect x={110 + c * 160} y="80" width="130" height="190" fill={c === 1 ? wine : stone} />
              <circle cx={175 + c * 160} cy="155" r="34" fill="#f4f0e6" opacity="0.85" />
              <rect x={110 + c * 160} y="292" width="90" height="10" fill={ink} />
              <rect x={110 + c * 160} y="314" width="52" height="10" fill={brass} />
            </g>
          ))}
        </g>
      )}
      {index === 3 && (
        <g>
          <rect x="120" y="70" width="400" height="16" fill={ink} />
          <rect x="120" y="100" width="300" height="16" fill={ink} opacity="0.55" />
          <rect x="120" y="150" width="240" height="9" fill={ink} opacity="0.4" />
          <rect x="120" y="170" width="200" height="9" fill={ink} opacity="0.4" />
          <rect x="120" y="215" width="130" height="42" fill={wine} />
          <rect x="400" y="200" width="150" height="150" fill="none" stroke={brass} strokeWidth="3" />
          <path d="M400 320 L470 240 L550 300" fill="none" stroke={ink} strokeWidth="3" />
        </g>
      )}
      {index === 4 && (
        <g>
          <rect x="140" y="70" width="300" height="64" fill="#f4f0e6" stroke={ink} strokeWidth="2" />
          <rect x="165" y="92" width="200" height="9" fill={ink} opacity="0.6" />
          <rect x="165" y="110" width="140" height="9" fill={ink} opacity="0.4" />
          <rect x="210" y="165" width="300" height="86" fill={ink} />
          <rect x="235" y="188" width="220" height="9" fill="#f4f0e6" />
          <rect x="235" y="208" width="170" height="9" fill={stone} />
          <rect x="235" y="230" width="90" height="8" fill={brass} />
          <rect x="140" y="285" width="220" height="44" fill="none" stroke={wine} strokeWidth="2" />
        </g>
      )}
      {index === 5 && (
        <g>
          <rect x="90" y="80" width="460" height="260" fill="#17130f" />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <circle cx="130" cy={125 + i * 44} r="6" fill={i === 2 ? wine : brass} />
              <rect x="155" y={119 + i * 44} width={300 - i * 36} height="10" fill={stone} opacity={0.9 - i * 0.12} />
            </g>
          ))}
          <path d="M90 330 L220 270 L340 300 L470 215 L550 245" fill="none" stroke={brass} strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

export default function FittingRoom() {
  const [open, setOpen] = useState(false);
  const [clock, setClock] = useState("");
  const [kindId, setKindId] = useState("saas");
  const [screens, setScreens] = useState(6);
  const [integrations, setIntegrations] = useState(2);
  const [activeCase, setActiveCase] = useState<number | null>(null);
  const [activeQ, setActiveQ] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 350);
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        }).format(new Date())
      );
    tick();
    const iv = setInterval(tick, 30000);
    return () => {
      clearTimeout(t);
      clearInterval(iv);
    };
  }, []);

  const kind = KINDS.find((k) => k.id === kindId) ?? KINDS[0];
  const estimate = useMemo(
    () => kind.base + Math.max(0, screens - 3) * kind.perScreen + integrations * 40,
    [kind, screens, integrations]
  );
  const shipWeeks = kind.weeks + Math.ceil(Math.max(0, screens - 6) / 6) + Math.ceil(integrations / 3);
  const shipDate = useMemo(() => {
    const d = new Date(SLOT_START);
    d.setDate(d.getDate() + shipWeeks * 7);
    return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
  }, [shipWeeks]);

  const reserveHref = `mailto:${EMAIL}?subject=${encodeURIComponent(
    `January slot — ${kind.name}`
  )}&body=${encodeURIComponent(
    `Hello Zulfiqar,\n\nI would like the January 2027 slot for a ${kind.name.toLowerCase()}.\nRough size: ${screens} screens/pages, ${integrations} integrations.\nYour site estimated $${estimate} and shipping by ${shipDate}.\n\nAbout my project:\n`
  )}`;

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className={styles.page}>
      <div className={`${styles.curtain} ${styles.curtainLeft} ${open ? styles.curtainOpen : ""}`} aria-hidden="true" />
      <div className={`${styles.curtain} ${styles.curtainRight} ${open ? styles.curtainOpen : ""}`} aria-hidden="true" />

      <header className={styles.topbar}>
        <span>Zulfiqar Ali</span>
        <span className={styles.topMid}>Faisalabad{clock ? ` — ${clock} PKT` : ""}</span>
        <a href="#fitting">January slot open</a>
      </header>

      <section className={styles.opening}>
        <p className={styles.trade}>Product engineer — SaaS, automated agents, Shopify, websites</p>
        <h1 className={styles.name}>
          One chair.
          <span>One commission.</span>
        </h1>
        <div className={styles.openingRow}>
          <p className={styles.lede}>
            I take a single build at a time, agree the ship date before we start,
            and stay on it until it is in your customers&rsquo; hands. Nothing
            divided, nothing queued behind three other clients.
          </p>
          <div className={styles.slotNote}>
            <strong>January 2027</strong>
            <span>One slot. Beginner rates from $50, in writing below.</span>
            <a className={styles.textLink} href="#fitting">Take your measurements</a>
          </div>
        </div>
      </section>

      <section id="fitting" className={styles.fitting}>
        <div className={styles.fittingHead}>
          <h2>The fitting</h2>
          <p>
            Choose the garment, give me the measurements, and I will tell you
            plainly what it costs and when it ships. The exact date is fixed
            at the $50 audit — credited toward your build.
          </p>
        </div>

        <div className={styles.kindRow} role="group" aria-label="Choose what to build">
          {KINDS.map((k) => (
            <button
              key={k.id}
              type="button"
              aria-pressed={kindId === k.id}
              className={`${styles.kindBtn} ${kindId === k.id ? styles.kindActive : ""}`}
              onClick={() => setKindId(k.id)}
            >
              <span>{k.name}</span>
              <small>from ${k.base}</small>
            </button>
          ))}
        </div>
        <p className={styles.kindNote}>{kind.note}</p>

        <div className={styles.measureGrid}>
          <label className={styles.measure}>
            <span>Screens or pages <strong>{screens}</strong></span>
            <input type="range" min={1} max={20} value={screens} onChange={(e) => setScreens(Number(e.target.value))} />
          </label>
          <label className={styles.measure}>
            <span>Tools it must connect to <strong>{integrations}</strong></span>
            <input type="range" min={0} max={6} value={integrations} onChange={(e) => setIntegrations(Number(e.target.value))} />
          </label>
          <div className={styles.verdict} aria-live="polite">
            <div>
              <span>Estimated</span>
              <strong>${estimate}</strong>
            </div>
            <div>
              <span>Ships by</span>
              <strong>{shipDate}</strong>
            </div>
            <a className={styles.reserve} href={reserveHref}>Reserve the January slot</a>
          </div>
        </div>
      </section>

      <section className={styles.work}>
        <div className={styles.workHead}>
          <h2>Work on the rail</h2>
          <p>
            Six concept builds with simulated data — shown honestly as
            concepts, not dressed up as client history. Open one to see how
            I think.
          </p>
        </div>
        {CASES.map((c, i) => (
          <article key={c.title} className={`${styles.caseRow} ${i % 2 ? styles.caseFlip : ""}`}>
            <button
              type="button"
              className={styles.caseVisual}
              aria-expanded={activeCase === i}
              onClick={() => setActiveCase(activeCase === i ? null : i)}
            >
              <Scene index={c.scene} />
              <span className={styles.caseOpen}>{activeCase === i ? "Close" : "Open the case"}</span>
            </button>
            <div className={styles.caseText}>
              <h3>{c.title}</h3>
              <p className={styles.caseMeta}>{c.kind} · {c.weeks} · {c.price} · concept build, simulated data</p>
              <p>{c.problem}</p>
              {activeCase === i && (
                <div className={styles.caseDetail}>
                  <p>{c.decision}</p>
                  <ul>
                    {c.delivered.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className={styles.rates}>
        <h2>Rates, in writing</h2>
        <p className={styles.ratesIntro}>
          Beginner rates while I build a public record. The price is
          discounted; the work is not.
        </p>
        <div>
          {RATES.map(([name, price, note]) => (
            <div key={name} className={styles.rateRow}>
              <span className={styles.rateName}>{name}</span>
              <span className={styles.rateNote}>{note}</span>
              <strong>{price}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.process}>
        <h2>How a commission runs</h2>
        <div className={styles.processGrid}>
          <div><h3>Audit</h3><p>$50, credited toward the build. You receive scope, price and ship date in writing.</p></div>
          <div><h3>First fitting</h3><p>You see the real thing early — working screens, not promises — and we adjust the cut.</p></div>
          <div><h3>The build</h3><p>One commission on the bench. Progress you can open and click, every few days.</p></div>
          <div><h3>Delivery</h3><p>Shipped on the agreed date, handed over with notes, and looked after on retainer if you wish.</p></div>
        </div>
      </section>

      <section className={styles.questions}>
        <h2>Questions, answered plainly</h2>
        {QUESTIONS.map(([q, a], i) => (
          <div key={q} className={styles.qRow}>
            <button type="button" aria-expanded={activeQ === i} onClick={() => setActiveQ(activeQ === i ? null : i)}>
              <span>{q}</span>
              <span aria-hidden="true">{activeQ === i ? "−" : "+"}</span>
            </button>
            {activeQ === i && <p>{a}</p>}
          </div>
        ))}
      </section>

      <footer className={styles.footer}>
        <p>The January chair is empty. It will not stay that way.</p>
        <a className={styles.bigMail} href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <div className={styles.footerRow}>
          <button type="button" onClick={copyEmail}>{copied ? "Copied" : "Copy email"}</button>
          <span>Zulfiqar Ali — Faisalabad, Pakistan</span>
          <span>One commission at a time</span>
        </div>
      </footer>
    </main>
  );
}
