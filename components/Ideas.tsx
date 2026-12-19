"use client";
import { useEffect, useState } from "react";

import { IDEAS } from "./ideas-data";

const SERVICES = [
  ["Website", "from $350", "1–3 weeks"],
  ["SaaS product", "from $750", "3–6 weeks"],
  ["Automated agent", "from $250", "1–2 weeks"],
  ["Shopify store", "from $250", "1–3 weeks"],
] as const;
const EMAIL = "contact.zulfi3402135@icloud.com";

function Foot({ n }: { n: number }) {
  return (
    <footer className="ideaFoot">
      <div className="footServices">
        {SERVICES.map(([s, p, t]) => <span key={s}>{s} <strong>{p}</strong> · {t}</span>)}
      </div>
      <p>Audit $50, credited to your build · Faisalabad, Pakistan · English and Urdu · UTC+5 · replies within minutes to one hour</p>
      <div className="ctaRow">
        <a className="btn primary" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Start a project")}`}>Start a project</a>
        <a className="btn" href="/">← All 10 ideas</a>
        {n < 10 && <a className="btn ghost" href={`/idea/${IDEAS[n][0]}`}>Next idea: {IDEAS[n][1]} →</a>}
      </div>
    </footer>
  );
}

export default function IdeaPage({ slug }: { slug: string }) {
  const idx = Math.max(0, IDEAS.findIndex((i) => i[0] === slug));
  const [sel, setSel] = useState(0);
  const [slider, setSlider] = useState(50);
  const [log, setLog] = useState<string[]>([]);
  const [clock, setClock] = useState("");
  const [answer, setAnswer] = useState("Ask me something. I answer plainly.");
  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    tick(); const id = setInterval(tick, 30000); return () => clearInterval(id);
  }, []);
  const name = IDEAS[idx][1];

  let body: React.ReactNode = null;

  if (slug === "break-in") {
    const layers = [
      ["Layer 1 · Front door", "Script injection into the contact form", "Blocked. Input validated and escaped.", "Website — from $350"],
      ["Layer 2 · Accounts", "Reading another customer's invoice", "Blocked. Every record checks its owner.", "SaaS product — from $750"],
      ["Layer 3 · The till", "Editing cart prices before checkout", "Blocked. Prices re-checked at checkout.", "Shopify store — from $250"],
      ["Layer 4 · The agent", "“Ignore your instructions”", "Blocked. Answers from your pages only.", "Automated agent — from $250"],
    ];
    body = (<>
      <p className="kicker">Idea 1 · The Break-In</p>
      <h1>You are the attacker.<br /><em>This site is the product.</em></h1>
      <p className="lede">I am Zulfiqar Ali, software developer and ethical hacker. Try to break in. Every layer you fail to pass is something I build.</p>
      <div className="layers">
        {layers.map(([t, atk, def, price], i) => (
          <div key={t} className="layer">
            <div><strong>{t}</strong><span>{price}</span></div>
            <button className="btn small" onClick={() => setLog((l) => [...l.filter((x) => !x.startsWith(t)), `${t}: ${atk} → ${def}`])}>Attack</button>
          </div>
        ))}
      </div>
      <div className="logBox" aria-live="polite">
        {log.length === 0 ? <p>No attacks yet. Press one.</p> : log.map((l) => <p key={l}>✕ {l}</p>)}
        {log.length === 4 && <p className="verdict">4 attacks, 0 through. You couldn't break it. Imagine what I build for you.</p>}
      </div>
    </>);
  } else if (slug === "night-shift") {
    const hours = [["22:00", "You send the brief and sleep."], ["00:00", "Design takes shape."], ["02:00", "Code is written and tested."], ["04:00", "I attack it and fix what breaks."], ["06:00", "You wake up to a live preview link."]];
    body = (<div className="night">
      <p className="kicker">Idea 2 · The Night Shift · Faisalabad {clock || "--:--"} PKT</p>
      <h1>You sleep.<br /><em>I build.</em></h1>
      <p className="lede">Your working day ends where mine begins. Drag the night forward and watch a product get built while you sleep.</p>
      <input className="range" type="range" min={0} max={4} value={sel} onChange={(e) => setSel(+e.target.value)} aria-label="Time of night" />
      <p className="nightTime">{hours[sel][0]}</p>
      <p className="nightText">{hours[sel][1]}</p>
      <div className="stars" aria-hidden="true">{Array.from({ length: 40 }).map((_, i) => <i key={i} style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 60}%` }} />)}</div>
    </div>);
  } else if (slug === "eight-roads") {
    const roads = ["Website", "SaaS", "Shopify", "Agent", "Design", "Code", "Attack", "Ship"];
    body = (<>
      <p className="kicker">Idea 3 · The Eight Roads · Faisalabad</p>
      <h1>Eight roads.<br /><em>One tower.</em></h1>
      <p className="lede">Faisalabad's Clock Tower stands where eight bazaars meet. My work stands the same way: eight roads, one person at the center. Pick a road.</p>
      <div className="roads">
        {roads.map((r, i) => (
          <button key={r} className={sel === i ? "road on" : "road"} style={{ transform: `rotate(${i * 45}deg) translateY(-118px) rotate(${-i * 45}deg)` }} onClick={() => setSel(i)}>{r}</button>
        ))}
        <div className="tower">Zulfiqar<br />Ali</div>
      </div>
      <p className="verdict">{roads[sel]} — {["a site that gets found, trusted and contacted, from $350.", "accounts, core flow and billing, from $750.", "a store set up to sell, from $250.", "answers and bookings while you sleep, from $250.", "one clear promise, proof beside it.", "Next.js, React, TypeScript — written by hand.", "I test it like a stranger would.", "live on your domain, in your accounts."][sel]}</p>
    </>);
  } else if (slug === "one-thread") {
    body = (<>
      <p className="kicker">Idea 4 · One Thread · Faisalabad, textile city</p>
      <h1>One thread<br /><em>stitches it all.</em></h1>
      <p className="lede">Faisalabad weaves cloth for the world. I weave products the same way: one thread — design, code, testing, launch — never handed off, never dropped. Pull the thread.</p>
      <input className="range" type="range" min={0} max={100} value={slider} onChange={(e) => setSlider(+e.target.value)} aria-label="Pull the thread" />
      <svg className="threadSvg" viewBox="0 0 800 160" aria-hidden="true">
        <path d={`M0,80 Q200,${80 - slider} 400,80 T800,80`} fill="none" stroke="#c62f1d" strokeWidth="3" strokeDasharray="8 6" />
        <circle cx={slider * 8} cy="80" r="9" fill="#1a1d21" />
      </svg>
      <div className="stitchRow">
        {["Design", "Code", "Attack", "Ship"].map((s, i) => <span key={s} className={slider >= i * 33 ? "stitch on" : "stitch"}>{s}</span>)}
      </div>
      <p className="verdict">{slider < 33 ? "The thread starts with design." : slider < 66 ? "Then code, written by the same hands." : slider < 100 ? "Then I pull at every seam to test it." : "One thread, start to finish. Nothing handed off."}</p>
    </>);
  } else if (slug === "reverse-build") {
    const stages = [
      ["A finished product, live and selling.", "Store, dashboard, agent — done."],
      ["Remove the polish. The core still works.", "Accounts, checkout, bookings."],
      ["Remove the screens. The logic remains.", "Rules, data, payments."],
      ["Remove the logic. One sentence remains.", "“I need a store that sells while I sleep.”"],
      ["That sentence is where we start.", "Send me yours. Audit $50, credited."],
    ];
    body = (<>
      <p className="kicker">Idea 5 · The Reverse Build</p>
      <h1>Every product<br /><em>unbuilds to a sentence.</em></h1>
      <p className="lede">Most portfolios show you the finished thing. Drag backwards and watch it come apart — until only your first sentence is left.</p>
      <input className="range" type="range" min={0} max={4} value={sel} onChange={(e) => setSel(+e.target.value)} aria-label="Unbuild the product" />
      <div className="reverseBox" style={{ opacity: 1 - sel * 0.14 }}>
        <p className="nightTime">{stages[sel][0]}</p>
        <p className="nightText">{stages[sel][1]}</p>
      </div>
    </>);
  } else if (slug === "proposal-letter") {
    body = (<div className="letter">
      <p className="letterHead">Faisalabad, Pakistan · {clock || "--:--"} PKT</p>
      <p>Dear visitor,</p>
      <p>You don't know me yet, so I won't show you logos I don't have. I am <strong>Zulfiqar Ali</strong>. I build websites, SaaS products, Shopify stores and automated agents — and because I am also an ethical hacker, I test everything I build by trying to break it before it ships.</p>
      <p>Here is my offer, plainly: a <strong>$50 audit</strong>, credited to your build. I read your idea or your current site and send back scope, price and date in writing. Websites from <strong>$350</strong>, SaaS from <strong>$750</strong>, agents and stores from <strong>$250</strong>. Two revision rounds. Defects from my work fixed free for 14 days. The finished work is yours, in your accounts.</p>
      <p>I reply within minutes to one hour, in English or Urdu, whatever your time zone.</p>
      <p>Yours, one person start to finish,</p>
      <p className="signature">Zulfiqar Ali</p>
      <p className="letterPs">P.S. Idea 6 of 10. The other nine are one tap below.</p>
    </div>);
  } else if (slug === "handover-keys") {
    const rooms = [["The shop", "Shopify store, cart and checkout checked end to end. From $250."], ["The office", "SaaS dashboard, accounts and billing. From $750."], ["The front door", "Website that gets found and contacted. From $350."], ["The night desk", "Agent answering while you sleep. From $250."]];
    body = (<>
      <p className="kicker">Idea 7 · The Handover Keys</p>
      <h1>Every project ends<br /><em>with keys.</em></h1>
      <p className="lede">I don't keep your product hostage. When it ships, you get every key — domain, accounts, code. Take a key and open a room.</p>
      <div className="keys">
        {rooms.map(([r, d], i) => (
          <button key={r} className={sel === i ? "key on" : "key"} onClick={() => setSel(i)}>
            <span aria-hidden="true">⚷</span>{r}
          </button>
        ))}
      </div>
      <div className="roomBox"><h3>{rooms[sel][0]}</h3><p>{rooms[sel][1]}</p></div>
    </>);
  } else if (slug === "two-edges") {
    body = (<>
      <p className="kicker">Idea 8 · Two Edges</p>
      <h1>One name.<br /><em>Two edges.</em></h1>
      <p className="lede">Zulfiqar — a blade with two points. I work the same way: one edge design, one edge code. Drag the blade across.</p>
      <div className="blade">
        <div className="bladeSide design"><h3>Design</h3><p>What your customer sees. Clear, fast, trusted.</p><p className="bladeBig">Fresh bread, every morning</p></div>
        <div className="bladeSide codeSide" style={{ clipPath: `inset(0 0 0 ${slider}%)` }}>
          <h3>Code</h3><pre>{`<h1>Fresh bread,\nevery morning</h1>\n// validated · tested\n// attacked · patched`}</pre>
        </div>
        <div className="bladeLine" style={{ left: `${slider}%` }} aria-hidden="true" />
      </div>
      <input className="range" type="range" min={0} max={100} value={slider} onChange={(e) => setSlider(+e.target.value)} aria-label="Drag the blade" />
    </>);
  } else if (slug === "one-man-factory") {
    const stations = [["Brief in", "Your sentence arrives."], ["Design", "One clear promise, proof beside it."], ["Build", "Code written by the same hands."], ["Attack", "Tested like a stranger would."], ["Ship", "Live on your domain. Keys handed over."]];
    body = (<>
      <p className="kicker">Idea 9 · The One-Man Factory</p>
      <h1>One man.<br /><em>Whole factory floor.</em></h1>
      <p className="lede">No handoffs, no departments, no silence. Press run and watch your product move down my line.</p>
      <button className="btn primary" onClick={() => { setSel(0); stations.forEach((_, i) => setTimeout(() => setSel(i), 700 * (i + 1))); }}>Run the line</button>
      <div className="line">
        {stations.map(([s, d], i) => (
          <div key={s} className={sel >= i ? "station on" : "station"}><strong>{s}</strong><p>{d}</p></div>
        ))}
      </div>
    </>);
  } else {
    const qa: [string, string][] = [
      ["Who are you?", "Zulfiqar Ali, software developer and ethical hacker in Faisalabad, Pakistan. English and Urdu, UTC+5."],
      ["What can you build?", "Websites from $350, SaaS products from $750, Shopify stores and automated agents from $250."],
      ["Why you, not an agency?", "One person designs, codes, attacks and ships. You always know who is responsible, and I reply within minutes to one hour."],
      ["What proof do you have?", "No invented logos or reviews. Working demos, fixed prices, and a $50 audit credited to your build — judge the craft first."],
      ["How do we start?", "One message: what you want built, who it is for, any date that matters. I reply with scope, price and ship date."],
    ];
    body = (<>
      <p className="kicker">Idea 10 · The Interview</p>
      <h1>Don't read about me.<br /><em>Interrogate me.</em></h1>
      <div className="qaRow">
        {qa.map(([q, a]) => <button key={q} className="chip" onClick={() => setAnswer(a)}>{q}</button>)}
      </div>
      <div className="answerBox" aria-live="polite"><span>Zulfiqar</span><p>{answer}</p></div>
    </>);
  }

  return (
    <div className="page ideaPage">
      <header className="topbar">
        <a className="brand" href="/">Zulfiqar Ali</a>
        <span className="avail">Idea {idx + 1} of 10 · {name}</span>
        <a className="headCta" href={`mailto:${EMAIL}?subject=${encodeURIComponent("Start a project")}`}>Start a project</a>
      </header>
      <main className="ideaMain">{body}<Foot n={idx + 1} /></main>
    </div>
  );
}
