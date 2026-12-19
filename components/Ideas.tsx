"use client";
import { useEffect, useState } from "react";
import { IDEAS } from "./ideas-data";

const EMAIL = "contact.zulfi3402135@icloud.com";
const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("Start a project")}`;

export default function IdeaPage({ slug }: { slug: string }) {
  const idx = Math.max(0, IDEAS.findIndex((i) => i[0] === slug));
  const [sel, setSel] = useState(0);
  const [slider, setSlider] = useState(50);
  const [log, setLog] = useState<string[]>([]);
  const [clock, setClock] = useState("--:--");
  const [chat, setChat] = useState<{ from: string; text: string }[]>([
    { from: "z", text: "Assalam-o-Alaikum. I'm Zulfiqar. Ask me anything — tap a question below." },
  ]);
  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    tick(); const id = setInterval(tick, 30000); return () => clearInterval(id);
  }, []);
  const back = <a className="backLink" href="/">← all 20 ideas</a>;

  if (slug === "break-in") {
    const layers = [
      ["DOOR", "inject script into form", "website $350+"],
      ["ACCOUNTS", "read another customer's invoice", "SaaS $750+"],
      ["TILL", "edit cart price at checkout", "Shopify $250+"],
      ["AGENT", "ignore your instructions", "agent $250+"],
    ];
    return (
      <div className="t-breakin">
        <div className="bi-bar"><span>TARGET: zulfiqar-ali</span><span>STATUS: LOCKED</span>{back}</div>
        <h1>BREAK<br />IN<span className="bi-cursor">_</span></h1>
        <p className="bi-sub">&gt; you are the attacker. this site is the product.<br />&gt; builder: zulfiqar ali, developer + ethical hacker, faisalabad.</p>
        <div className="bi-grid">
          {layers.map(([t, atk, price]) => (
            <button key={t} className="bi-cell" onClick={() => setLog((l) => [...l.filter((x) => !x.startsWith(t)), `${t}: "${atk}" → BLOCKED · ${price}`])}>
              <span>[ {t} ]</span><small>attack: {atk}</small><b>EXECUTE</b>
            </button>
          ))}
        </div>
        <pre className="bi-log">{log.length ? log.join("\n") + (log.length === 4 ? "\n\n4 attacks. 0 through. hire the builder →" : "") : "// no attacks yet. execute one."}</pre>
        <a className="bi-cta" href={mail}>$ hire_zulfiqar --audit 50usd</a>
      </div>
    );
  }

  if (slug === "night-shift") {
    const hours = [["22:00", "🌙", "You send the brief and sleep."], ["00:00", "✦", "Design takes shape."], ["02:00", "⌨", "Code written and tested."], ["04:00", "🛡", "I attack it, fix what breaks."], ["06:00", "☀", "You wake to a live preview."]];
    return (
      <div className="t-night">
        <div className="nt-moon" aria-hidden="true" />
        <header><span>Zulfiqar Ali · Faisalabad {clock} PKT</span>{back}</header>
        <h1>You sleep.<br />I build.</h1>
        <p>Your day ends where mine begins. Websites $350+ · SaaS $750+ · Stores &amp; agents $250+</p>
        <div className="nt-track">
          {hours.map(([t, icon, text], i) => (
            <button key={t} className={sel === i ? "nt-stop on" : "nt-stop"} onClick={() => setSel(i)}>
              <i>{icon}</i><b>{t}</b>
            </button>
          ))}
        </div>
        <p className="nt-text">{hours[sel][2]}</p>
        <a className="nt-cta" href={mail}>Send tonight's brief →</a>
      </div>
    );
  }

  if (slug === "eight-roads") {
    const roads = ["WEBSITE $350+", "SAAS $750+", "SHOPIFY $250+", "AGENT $250+", "DESIGN", "CODE", "ATTACK", "SHIP"];
    return (
      <div className="t-roads">
        <header><span>FAISALABAD · EST. EIGHT BAZAARS</span>{back}</header>
        <div className="rd-map">
          {roads.map((r, i) => (
            <button key={r} className={sel === i ? "rd-sign on" : "rd-sign"}
              style={{ transform: `rotate(${i * 45}deg) translateY(-190px) rotate(${-i * 45}deg)` }}
              onClick={() => setSel(i)}>{r}</button>
          ))}
          <div className="rd-tower"><span>🕰</span>ZULFIQAR<br />ALI</div>
          <div className="rd-ring" aria-hidden="true" />
        </div>
        <p className="rd-caption">{["A site that gets found, trusted, contacted.", "Accounts, core flow, billing.", "A store set up to sell.", "Answers and bookings while you sleep.", "One clear promise, proof beside it.", "Next.js · React · TypeScript, by hand.", "Tested like a stranger would.", "Live on your domain, keys in your hands."][sel]}</p>
        <a className="rd-cta" href={mail}>Take this road →</a>
      </div>
    );
  }

  if (slug === "one-thread") {
    const panels = [["DESIGN", "One promise, clearly stitched."], ["CODE", "Same hands, no handoff."], ["ATTACK", "Every seam pulled and tested."], ["SHIP", "Live, with keys handed over."]];
    return (
      <div className="t-thread">
        <header><span className="th-logo">one thread — zulfiqar ali</span>{back}</header>
        <h1>Pull the thread.<br /><span>It holds the whole product.</span></h1>
        <svg className="th-svg" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true">
          <path d={`M0,60 C250,${60 - slider * 1.1} 750,${60 + slider * 1.1} 1000,60`} fill="none" stroke="#d90429" strokeWidth="4" strokeDasharray="12 8" />
        </svg>
        <input type="range" min={0} max={100} value={slider} onChange={(e) => setSlider(+e.target.value)} aria-label="Pull the thread" />
        <div className="th-panels">
          {panels.map(([t, d], i) => (
            <article key={t} className={slider >= i * 33 ? "on" : ""}><h3>{t}</h3><p>{d}</p></article>
          ))}
        </div>
        <footer><span>Websites $350+ · SaaS $750+ · Stores &amp; agents $250+</span><a href={mail}>Start stitching →</a></footer>
      </div>
    );
  }

  if (slug === "reverse-build") {
    const stages = [
      ["LIVE PRODUCT", "Store, dashboard, agent — selling."],
      ["CORE ONLY", "Accounts, checkout, bookings."],
      ["THE LOGIC", "Rules, data, payments."],
      ["ONE SENTENCE", "“I need a store that sells while I sleep.”"],
      ["YOUR TURN", "Send me your sentence. Audit $50, credited."],
    ];
    return (
      <div className="t-blueprint">
        <div className="bp-head"><span>DRAWING NO. ZA-05 · SCALE 1:1</span>{back}</div>
        <h1>REVERSE<br />BUILD</h1>
        <div className="bp-stack">
          {stages.map(([t, d], i) => (
            <button key={t} className={sel === i ? "bp-layer on" : "bp-layer"} style={{ width: `${100 - i * 13}%` }} onClick={() => setSel(i)}>
              <b>{t}</b><span>{d}</span>
            </button>
          ))}
        </div>
        <p className="bp-note">FIG. {sel + 1} — {stages[sel][1]} · Zulfiqar Ali, Faisalabad · websites $350+ / SaaS $750+</p>
        <a className="bp-cta" href={mail}>[ SUBMIT SENTENCE ]</a>
      </div>
    );
  }

  if (slug === "proposal-letter") {
    return (
      <div className="t-letter">
        <div className="lt-paper">
          <p className="lt-meta">Faisalabad, Pakistan · {clock} PKT · {back}</p>
          <p>Dear visitor,</p>
          <p>You don't know me yet, so I won't show you logos I don't have. I am <b>Zulfiqar Ali</b>. I build websites, SaaS products, Shopify stores and automated agents — and because I am also an ethical hacker, I try to break everything I build before it ships.</p>
          <p>My offer, plainly: a <b>$50 audit</b>, credited to your build. Websites from <b>$350</b>, SaaS from <b>$750</b>, stores and agents from <b>$250</b>. Two revision rounds. My defects fixed free for 14 days. The finished work is yours, in your accounts.</p>
          <p>I reply within minutes to one hour, in English or Urdu, whatever your time zone.</p>
          <p>Yours, one person start to finish,</p>
          <p className="lt-sign">Zulfiqar Ali</p>
          <p className="lt-ps">P.S. <a href={mail}>Reply to this letter</a> — that is the whole contact form.</p>
        </div>
      </div>
    );
  }

  if (slug === "handover-keys") {
    const rooms = [["THE SHOP", "Shopify store, checkout checked end to end.", "$250+"], ["THE OFFICE", "SaaS dashboard, accounts and billing.", "$750+"], ["FRONT DOOR", "Website that gets found and contacted.", "$350+"], ["NIGHT DESK", "Agent answering while you sleep.", "$250+"]];
    return (
      <div className="t-keys">
        <header><span>✦ THE HANDOVER ✦</span>{back}</header>
        <h1>Every project ends<br />with keys.</h1>
        <p className="ky-sub">I never hold your product hostage. Open a door.</p>
        <div className="ky-doors">
          {rooms.map(([t, d, price], i) => (
            <button key={t} className={sel === i ? "ky-door open" : "ky-door"} onClick={() => setSel(i)}>
              <span className="ky-knob" aria-hidden="true" />
              <b>{t}</b>
              {sel === i ? <small>{d}<br /><em>{price}</em></small> : <small>⚷ locked</small>}
            </button>
          ))}
        </div>
        <a className="ky-cta" href={mail}>⚷ Claim your keys — Zulfiqar Ali</a>
      </div>
    );
  }

  if (slug === "two-edges") {
    return (
      <div className="t-edges">
        <div className="eg-left">
          <span className="eg-tag">EDGE ONE — DESIGN</span>
          <h2>Fresh bread,<br />every morning.</h2>
          <p>What your customer sees. Clear. Fast. Trusted.</p>
        </div>
        <div className="eg-right" style={{ clipPath: `polygon(${slider}% 0, 100% 0, 100% 100%, ${slider - 12}% 100%)` }}>
          <span className="eg-tag">EDGE TWO — CODE</span>
          <pre>{`<h1>Fresh bread,\nevery morning</h1>\n// validated\n// attacked\n// patched`}</pre>
        </div>
        <div className="eg-center">
          <h1>ZULFIQAR</h1>
          <p>one name · two edges · websites $350+ · SaaS $750+</p>
          <input type="range" min={15} max={90} value={slider} onChange={(e) => setSlider(+e.target.value)} aria-label="Drag the blade" />
          <div className="eg-row">{back}<a href={mail}>Hire both edges →</a></div>
        </div>
      </div>
    );
  }

  if (slug === "one-man-factory") {
    const stations = [["01 BRIEF IN", "your sentence arrives"], ["02 DESIGN", "one clear promise"], ["03 BUILD", "code by same hands"], ["04 ATTACK", "tested like a stranger"], ["05 SHIP", "live + keys handed over"]];
    return (
      <div className="t-factory">
        <div className="fc-stripes" aria-hidden="true" />
        <header><b>ZA WORKS</b><span>ONE-MAN FACTORY · FAISALABAD</span>{back}</header>
        <h1>ONE MAN.<br />WHOLE FLOOR.</h1>
        <button className="fc-run" onClick={() => { setSel(0); stations.forEach((_, i) => setTimeout(() => setSel(i), 650 * (i + 1))); }}>▶ RUN THE LINE</button>
        <div className="fc-belt">
          {stations.map(([t, d], i) => (
            <div key={t} className={sel >= i ? "fc-station on" : "fc-station"}><b>{t}</b><p>{d}</p><i aria-hidden="true" /></div>
          ))}
        </div>
        <footer><span>OUTPUT: websites $350+ · SaaS $750+ · stores/agents $250+</span><a href={mail}>PLACE ORDER →</a></footer>
        <div className="fc-stripes" aria-hidden="true" />
      </div>
    );
  }

  if (slug === "the-receipt") {
    const items: [string, string][] = [["AUDIT (credited)", "$50.00"], ["WEBSITE", "$350.00+"], ["SAAS PRODUCT", "$750.00+"], ["SHOPIFY STORE", "$250.00+"], ["AUTOMATED AGENT", "$250.00+"], ["ATTACK TESTING", "INCLUDED"], ["HANDOFF + KEYS", "INCLUDED"], ["HIDDEN CHARGES", "$0.00"]];
    return (
      <div className="t-receipt">
        <div className="rc-paper">
          <p className="rc-center rc-big">ZULFIQAR ALI</p>
          <p className="rc-center">SOFTWARE DEVELOPER + ETHICAL HACKER<br />FAISALABAD, PAKISTAN · {clock} PKT</p>
          <p className="rc-line">--------------------------------</p>
          {items.map(([t, p]) => <p key={t} className="rc-row"><span>{t}</span><b>{p}</b></p>)}
          <p className="rc-line">--------------------------------</p>
          <p className="rc-row rc-total"><span>YOUR TOTAL</span><b>FIXED IN WRITING</b></p>
          <p className="rc-center">REPLIES: MINUTES TO 1 HOUR<br />ENGLISH / URDU · UTC+5</p>
          <div className="rc-barcode" aria-hidden="true" />
          <p className="rc-center">*** THANK YOU ***<br /><a href={mail}>PAY WITH ONE MESSAGE →</a><br />{back}</p>
        </div>
      </div>
    );
  }

  if (slug === "the-weather") {
    const days = [["MON", "☀️", "Brief", "Clear skies. We agree scope, price, date."], ["TUE", "🌤️", "Design", "Light cloud. One clear promise takes shape."], ["WED", "⛈️", "Build", "Storm of code. I write, you watch previews."], ["THU", "🌩️", "Attack", "Thunder. I try to break it like a stranger."], ["FRI", "🌈", "Ship", "Rainbow. Live on your domain, keys yours."]];
    return (
      <div className="t-weather">
        <header><span>📍 Faisalabad · {clock} PKT</span>{back}</header>
        <p className="we-temp">24°</p>
        <h1>Forecast: built,<br />tested, shipped.</h1>
        <p className="we-sub">Zulfiqar Ali · websites $350+ · SaaS $750+ · stores &amp; agents $250+</p>
        <div className="we-days">
          {days.map(([d, icon, t], i) => (
            <button key={d} className={sel === i ? "we-day on" : "we-day"} onClick={() => setSel(i)}>
              <span>{d}</span><i>{icon}</i><b>{t}</b>
            </button>
          ))}
        </div>
        <p className="we-detail">{days[sel][3]}</p>
        <a className="we-cta" href={mail}>Start the week →</a>
      </div>
    );
  }

  if (slug === "the-menu") {
    const courses: [string, string, string][] = [
      ["To Begin", "The Audit", "Scope, price and date in writing. Credited to your build. — $50"],
      ["First Course", "The Website", "Found, trusted, contacted. Served in 1–3 weeks. — $350+"],
      ["Main Course", "The SaaS Product", "Accounts, core flow, billing. The full plate. — $750+"],
      ["From the Grill", "The Shopify Store", "Set up to sell, checkout tasted end to end. — $250+"],
      ["Dessert", "The Automated Agent", "Answers and bookings while you sleep. — $250+"],
    ];
    return (
      <div className="t-menu">
        <div className="mn-card">
          <p className="mn-est">✦ EST. FAISALABAD ✦ {back}</p>
          <h1>Zulfiqar's</h1>
          <p className="mn-sub">— tonight's menu —</p>
          {courses.map(([c, t, d]) => (
            <div key={t} className="mn-course"><span>{c}</span><h3>{t}</h3><p>{d}</p></div>
          ))}
          <p className="mn-foot">Chef: one person, design to attack-testing.<br /><a href={mail}>Book a table →</a></p>
        </div>
      </div>
    );
  }

  if (slug === "the-ticket") {
    return (
      <div className="t-ticket">
        <header><span>ZA AIRLINES · BOARDING SOON</span>{back}</header>
        <div className="tk-pass">
          <div className="tk-main">
            <p className="tk-route">YOUR IDEA <span>✈</span> LIVE PRODUCT</p>
            <div className="tk-fields">
              <div><small>PASSENGER</small><b>YOUR BUSINESS</b></div>
              <div><small>PILOT</small><b>ZULFIQAR ALI</b></div>
              <div><small>FROM</small><b>FAISALABAD, PK</b></div>
              <div><small>TIME</small><b>{clock} PKT</b></div>
              <div><small>CLASS</small><b>ONE PERSON, START TO FINISH</b></div>
              <div><small>FARE</small><b>WEB $350+ · SAAS $750+</b></div>
            </div>
            <p className="tk-note">Baggage included: design, code, attack-testing, keys. No hidden fees.</p>
          </div>
          <div className="tk-stub">
            <p>SEAT</p><b>1A</b>
            <p>GATE</p><b>OPEN</b>
            <div className="tk-qr" aria-hidden="true" />
            <a href={mail}>BOARD →</a>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "the-museum") {
    const exhibits: [string, string, string][] = [
      ["No. 1", "The Website", "Found, trusted, contacted. $350+"],
      ["No. 2", "The SaaS Product", "Accounts, flow, billing. $750+"],
      ["No. 3", "The Store", "Shopify, checkout checked. $250+"],
      ["No. 4", "The Agent", "Answers while you sleep. $250+"],
    ];
    return (
      <div className="t-museum">
        <header><span>THE ZULFIQAR COLLECTION</span>{back}</header>
        <h1>Four exhibits.<br />One maker.</h1>
        <div className="mu-wall">
          {exhibits.map(([n, t, d], i) => (
            <button key={n} className={sel === i ? "mu-frame on" : "mu-frame"} onClick={() => setSel(i)}>
              <span className="mu-art" aria-hidden="true">{["◐", "▦", "⬢", "◎"][i]}</span>
              <b>{t}</b><small>{n} · Zulfiqar Ali</small>
            </button>
          ))}
        </div>
        <p className="mu-plaque">{exhibits[sel][1]} — {exhibits[sel][2]}. Medium: Next.js, React, TypeScript. Attack-tested before hanging.</p>
        <a className="mu-cta" href={mail}>Commission the next exhibit →</a>
      </div>
    );
  }

  if (slug === "the-garden") {
    const stages = [["🌰", "A sentence", "“I need a store that sells while I sleep.”"], ["🌱", "Design sprouts", "One clear promise, proof beside it."], ["🌿", "Code grows", "Written by the same hands that planted it."], ["🛡️", "Tested against storms", "I attack it before the weather does."], ["🌳", "Shipped & yours", "Live, with every key handed over."]];
    return (
      <div className="t-garden">
        <header><span>🌿 zulfiqar's garden · faisalabad</span>{back}</header>
        <h1>Plant a sentence.<br />Watch it grow.</h1>
        <p className="gd-plant" aria-hidden="true">{stages[sel][0]}</p>
        <input type="range" min={0} max={4} value={sel} onChange={(e) => setSel(+e.target.value)} aria-label="Grow the product" />
        <p className="gd-stage"><b>{stages[sel][1]}</b> — {stages[sel][2]}</p>
        <p className="gd-prices">Websites $350+ · SaaS $750+ · Stores &amp; agents $250+</p>
        <a className="gd-cta" href={mail}>Plant yours 🌱</a>
      </div>
    );
  }

  if (slug === "the-newspaper") {
    return (
      <div className="t-news">
        <p className="nw-meta"><span>FAISALABAD · {clock} PKT</span><span>PRICE: ONE MESSAGE</span>{back}</p>
        <h1 className="nw-masthead">The Daily Build</h1>
        <h2 className="nw-headline">LOCAL DEVELOPER BUILDS PRODUCT, THEN TRIES TO BREAK IT</h2>
        <p className="nw-byline">By our correspondent · Zulfiqar Ali, software developer and ethical hacker</p>
        <div className="nw-cols">
          <p><b>FAISALABAD —</b> In an unusual practice, one developer now attacks every website, SaaS product, Shopify store and automated agent he builds, before it ships. “If I can break it, a stranger can too,” he said. “Better me first.”</p>
          <p>Prices were described as fixed and written: websites from $350, SaaS products from $750, stores and agents from $250. A $50 audit, credited to the build, opens every engagement. No hidden charges were found by this newspaper.</p>
          <p>Clients receive every key at handover — domain, accounts, code. Replies arrive within minutes to one hour, in English or Urdu. <a href={mail}>Write to the editor →</a></p>
        </div>
      </div>
    );
  }

  if (slug === "the-auction") {
    const lots: [string, string, number][] = [["LOT 1 · WEBSITE", "Found, trusted, contacted.", 350], ["LOT 2 · SAAS", "Accounts, flow, billing.", 750], ["LOT 3 · STORE", "Shopify, checkout checked.", 250], ["LOT 4 · AGENT", "Answers while you sleep.", 250]];
    return (
      <div className="t-auction">
        <header><span>🔨 ZA AUCTION HOUSE</span>{back}</header>
        <h1>Going once.<br />Going twice.</h1>
        <p className="au-sub">One builder. Four lots. Prices fixed — no bidding war, the paddle is just for show.</p>
        <div className="au-lots">
          {lots.map(([t, d, price], i) => (
            <button key={t} className={sel === i ? "au-lot on" : "au-lot"} onClick={() => setSel(i)}>
              <span>{t}</span><b>${price}+</b><small>{d}</small>
            </button>
          ))}
        </div>
        <p className="au-call">{lots[sel][0]} — sold to the first message. Audit $50, credited.</p>
        <a className="au-cta" href={mail}>Raise your paddle 🔨</a>
      </div>
    );
  }

  if (slug === "the-postcard") {
    return (
      <div className="t-postcard">
        <div className="pc-card">
          <div className="pc-left">
            <p className="pc-greet">Greetings from<br />Faisalabad!</p>
            <p>Wish you were here — actually, your product could be. I build websites, SaaS, stores and agents, then attack-test them before shipping. One person, start to finish.</p>
            <p className="pc-sign">— Zulfiqar Ali</p>
          </div>
          <div className="pc-right">
            <div className="pc-stamp"><span>🕰</span><small>PK · $350+</small></div>
            <p className="pc-addr">TO: YOUR BUSINESS<br />ANYWHERE ON EARTH<br />VIA: ONE MESSAGE</p>
            <p className="pc-postmark">FAISALABAD {clock} PKT</p>
            <a className="pc-cta" href={mail}>Send one back →</a>
            <p>{back}</p>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "the-chessboard") {
    const moves: [string, string][] = [["1. e4", "Scope — we agree the opening: price, date, done."], ["2. Nf3", "Design — pieces placed with intent."], ["3. Bb5", "Build — code, written by one hand."], ["4. O-O", "Attack — I play the opponent and test every line."], ["5. Qh5#", "Ship — checkmate. Live, keys yours."]];
    return (
      <div className="t-chess">
        <div className="cs-side">
          <p className="cs-tag">♞ ZULFIQAR ALI · WHITE TO MOVE {back}</p>
          <h1>Every move<br />planned.</h1>
          <div className="cs-moves">
            {moves.map(([m, d], i) => (
              <button key={m} className={sel === i ? "on" : ""} onClick={() => setSel(i)}>{m}</button>
            ))}
          </div>
          <p className="cs-detail">{moves[sel][1]}</p>
          <p className="cs-prices">Websites $350+ · SaaS $750+ · Stores &amp; agents $250+</p>
          <a className="cs-cta" href={mail}>Make your move ♞</a>
        </div>
        <div className="cs-board" aria-hidden="true">
          {Array.from({ length: 64 }).map((_, i) => (
            <span key={i} className={(Math.floor(i / 8) + i) % 2 ? "dark" : ""}>
              {i === 60 ? "♔" : i === 4 ? "♚" : i === 27 + sel ? "♞" : ""}
            </span>
          ))}
        </div>
      </div>
    );
  }

  const qa: [string, string][] = [
    ["Who are you?", "Zulfiqar Ali — software developer and ethical hacker, Faisalabad, Pakistan. English and Urdu, UTC+5."],
    ["What can you build?", "Websites from $350, SaaS from $750, Shopify stores and automated agents from $250."],
    ["Why not an agency?", "One person designs, codes, attacks and ships. I reply within minutes to one hour."],
    ["Any proof?", "No invented logos. Working demos, fixed prices, $50 audit credited — judge the craft first."],
    ["How do we start?", "One message: what you want built, who it's for, any date that matters."],
  ];
  return (
    <div className="t-chat">
      <div className="ch-phone">
        <div className="ch-head">
          <span className="ch-avatar">Z</span>
          <div><b>Zulfiqar Ali</b><small>online · replies in minutes</small></div>
          {back}
        </div>
        <div className="ch-body">
          {chat.map((m, i) => <p key={i} className={m.from === "z" ? "ch-msg z" : "ch-msg me"}>{m.text}</p>)}
        </div>
        <div className="ch-qs">
          {qa.map(([q, a]) => (
            <button key={q} onClick={() => setChat((c) => [...c, { from: "me", text: q }, { from: "z", text: a }])}>{q}</button>
          ))}
        </div>
        <a className="ch-cta" href={mail}>Message me for real →</a>
      </div>
      <p className="ch-side">THE<br />INTER-<br />VIEW<br /><small>idea 10 of 10</small></p>
    </div>
  );
}
