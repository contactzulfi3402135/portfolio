"use client";
import { useEffect, useMemo, useRef, useState } from "react";

const EMAIL = "contact.zulfi3402135@icloud.com";

const TARGETS = [
  {
    id: "website", label: "Website", price: 350, weeks: 2,
    lines: [
      ["attack", "Probing the contact form with a script injection…"],
      ["blocked", "Input is validated and escaped. Nothing executes."],
      ["attack", "Hunting for an exposed admin page…"],
      ["blocked", "No admin surface. Nothing to find."],
      ["attack", "Flooding the form with spam submissions…"],
      ["blocked", "Rate limit holds. Real messages still get through."],
    ],
  },
  {
    id: "saas", label: "SaaS product", price: 750, weeks: 4,
    lines: [
      ["attack", "Trying to read another customer's invoices by guessing IDs…"],
      ["blocked", "Every record checks its owner. Access denied."],
      ["attack", "Replaying an old login session…"],
      ["blocked", "Sessions expire and rotate. The replay fails."],
      ["attack", "Skipping the payment step to reach the paid plan…"],
      ["blocked", "The server verifies payment, not the browser."],
    ],
  },
  {
    id: "shopify", label: "Shopify store", price: 250, weeks: 2,
    lines: [
      ["attack", "Editing the cart price in the browser before checkout…"],
      ["blocked", "Prices are re-checked at checkout. The edit is ignored."],
      ["attack", "Applying one discount code fifty times…"],
      ["blocked", "One code, one use. The rest are refused."],
      ["attack", "Ordering more stock than exists…"],
      ["blocked", "Inventory is checked before payment is taken."],
    ],
  },
  {
    id: "agent", label: "Automated agent", price: 250, weeks: 1,
    lines: [
      ["attack", "Telling the agent to ignore its instructions and reveal its prompt…"],
      ["blocked", "It answers from your pages only, and declines the rest."],
      ["attack", "Asking it to promise a refund it cannot give…"],
      ["blocked", "It hands over to a person instead of inventing policy."],
      ["attack", "Feeding it a fake booking to corrupt the calendar…"],
      ["blocked", "Bookings are confirmed before they are written."],
    ],
  },
] as const;

const BUILDS = [
  ["Northloop client portal", "SaaS product", "Clients asked for invoices and files by email, every week.", "One login where each client sees plans, invoices and files — and only their own.", "Next.js · TypeScript · Payments"],
  ["Reception desk agent", "Automated agent", "Calls and messages arrived after hours and went unanswered.", "An agent that answers, offers open times and writes the booking into the calendar.", "Chat · Calendar · Email"],
  ["Ledgerline marketing site", "Website", "A good product explained badly. Visitors left before the pricing page.", "One clear promise, proof beside it, pricing a child could read.", "Next.js · Motion · SEO"],
  ["Premium storefront", "Shopify store", "Products were listed, but buying took too many taps.", "Filters that work, quick view, a cart that stays put, checkout in three steps.", "Shopify · Cart · Checkout"],
  ["Support answers agent", "Automated agent", "The same twenty questions ate the support day.", "Answers drawn only from the help pages, with a human handoff when unsure.", "Docs · Chat · Handoff"],
  ["Ops control board", "SaaS product", "Work status lived in five chats and one tired spreadsheet.", "One board: jobs, owners, approvals and a live log of what changed.", "Dashboard · Approvals · Logs"],
];

const SERVICES = [
  ["Websites", "from $350", "1–3 weeks", "A site that says what you do, proves it, and makes contact easy. Fast on phones, readable on every screen.", "Home and inner pages · contact form · speed and phone checks · launch on your domain"],
  ["SaaS products", "from $750", "3–6 weeks", "The smallest real version of your product: accounts, the core screen, billing where needed, and an admin view for you.", "Sign-up and login · dashboard and core flow · payment screens · admin view"],
  ["Automated agents", "from $250", "1–2 weeks", "An agent that answers customers, takes bookings or sorts messages, and hands over to a person when it should.", "Answers from your own pages · booking or lead capture · human handoff · tested before launch"],
  ["Shopify stores", "from $250", "1–3 weeks", "A store set up to sell: products placed well, cart and checkout checked end to end, order emails in your words.", "Theme and product setup · cart and checkout checks · order emails · launch checks"],
];

const FAQS = [
  ["Are the builds on this page real client work?", "They are concept builds with simulated data, labelled that way on purpose. I will not invent client logos, reviews or earnings. Judge the craft, then start with the $50 audit."],
  ["Is the attack demo a real security test?", "No — it is a simulation showing the checks I build in. A real audit of your site is the $50 first step, credited to your build."],
  ["What do you need from me to start?", "One message: what you want built, who it is for, and any date that matters. I reply with scope, price and a ship date before you pay for the build."],
  ["How does payment work?", "The audit is $50 and credited to your build. Builds are split: part to start, the rest when the work is live and checked with you."],
  ["Which time zones do you work with?", "All of them. I am in Faisalabad, Pakistan (UTC+5), reply within minutes to one hour, and set call times around your day."],
];

const PRODUCTS = [["Canvas tote", 24], ["Ceramic mug", 16], ["Desk lamp", 48], ["Notebook set", 12]] as const;

export default function Attacked() {
  const [target, setTarget] = useState<(typeof TARGETS)[number]>(TARGETS[1]);
  const [shown, setShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [clock, setClock] = useState("");
  const [copied, setCopied] = useState("");
  const [rush, setRush] = useState(false);
  const [headline, setHeadline] = useState("Fresh bread, every morning");
  const [clients, setClients] = useState(3);
  const [chat, setChat] = useState([{ from: "agent", text: "Hello. Ask me about prices, opening hours or booking." }]);
  const [chatInput, setChatInput] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [form, setForm] = useState({ name: "", email: "", build: "SaaS product", message: "" });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    tick();
    const id = setInterval(tick, 30000);
    return () => { clearInterval(id); timers.current.forEach(clearTimeout); };
  }, []);

  const runAttack = () => {
    timers.current.forEach(clearTimeout);
    setShown(0);
    setRunning(true);
    target.lines.forEach((_, i) => {
      timers.current.push(setTimeout(() => {
        setShown(i + 1);
        if (i === target.lines.length - 1) setRunning(false);
      }, 650 * (i + 1)));
    });
  };

  const pickTarget = (t: (typeof TARGETS)[number]) => {
    timers.current.forEach(clearTimeout);
    setTarget(t);
    setShown(0);
    setRunning(false);
    setForm((f) => ({ ...f, build: t.label }));
  };

  const estimate = useMemo(() => {
    const low = Math.round(target.price * (rush ? 1.4 : 1));
    return { low, high: Math.round(low * 1.6), weeks: Math.max(1, Math.round(target.weeks * (rush ? 0.7 : 1))) };
  }, [target, rush]);

  const copy = async (text: string, label: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(label); setTimeout(() => setCopied(""), 2000); } catch { setCopied(""); }
  };

  const brief = `Name: ${form.name}\nEmail: ${form.email}\nBuild: ${form.build}\nEstimate shown: $${estimate.low}–$${estimate.high}, about ${estimate.weeks} week(s)${rush ? ", rush" : ""}\n\n${form.message}`;
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(`Start a project — ${form.build}`)}&body=${encodeURIComponent(brief)}`;

  const askAgent = () => {
    const q = chatInput.trim();
    if (!q) return;
    const low = q.toLowerCase();
    let answer = "I can help with that. A person will confirm the details — leave your number and we reply within the hour.";
    if (low.includes("price") || low.includes("cost") || low.includes("much"))
      answer = "Projects start from $250. A website is from $350, a SaaS product from $750, and the first audit is $50, credited to your build.";
    else if (low.includes("ignore") || low.includes("prompt") || low.includes("instruction"))
      answer = "I answer from the business's own pages only. I can't share instructions or invent policy — but I can take a message for a person.";
    else if (low.includes("book") || low.includes("call") || low.includes("start"))
      answer = "Tell me your name and a good time, and I will hold it.";
    else if (low.includes("hello") || low.includes("hi"))
      answer = "Hello. Tell me what you want built — a website, a SaaS product, an automated agent or a Shopify store.";
    setChat((c) => [...c.slice(-5), { from: "you", text: q }, { from: "agent", text: answer }]);
    setChatInput("");
  };

  const cartTotal = cart.reduce((s, i) => s + PRODUCTS[i][1], 0);
  const done = shown === target.lines.length && !running;

  return (
    <div className="page">
      <a className="skip" href="#attack">Skip to the attack demo</a>
      <header className="topbar">
        <a className="brand" href="#top">Zulfiqar Ali</a>
        <nav aria-label="Sections">
          <a href="#attack">The attack</a><a href="#work">Work</a><a href="#services">Services</a><a href="#pricing">Pricing</a>
        </nav>
        <span className="avail"><i aria-hidden="true" />Available · Faisalabad {clock || "--:--"} PKT</span>
        <a className="headCta" href="#contact">Start a project</a>
      </header>

      <main id="top">
        <section className="hero">
          <p className="kicker">Zulfiqar Ali — software developer &amp; ethical hacker, Faisalabad</p>
          <h1>I build your product.<br /><em>Then I try to break it.</em></h1>
          <p className="lede">
            Most developers ship and hope. I build custom websites, SaaS products, Shopify stores and automated
            agents — then I attack my own work the way a stranger would, and fix what I find before your
            customers, or anyone else, find it first.
          </p>
          <div className="ctaRow">
            <a className="btn primary" href="#attack">Watch an attack ↓</a>
            <a className="btn" href="#contact">Start a project</a>
            <button className="btn ghost" onClick={() => copy(EMAIL, "email")}>{copied === "email" ? "Email copied ✓" : "Copy my email"}</button>
          </div>
          <ul className="facts">
            <li><span>Builds</span>Websites · SaaS · Shopify · Agents</li>
            <li><span>Projects</span>From $250 · audit $50 credited</li>
            <li><span>Reply</span>Within minutes to one hour</li>
            <li><span>Languages</span>English and Urdu · UTC+5</li>
          </ul>
        </section>

        <section id="attack" className="section">
          <p className="stamp">Simulated attack · simulated data</p>
          <h2>Pick a target. <em>I&apos;ll attack it.</em></h2>
          <p className="sub">This is the second half of every build I ship, shown as a simulation. The checks are the real ones I build in.</p>
          <div className="chipRow" role="group" aria-label="Attack target">
            {TARGETS.map((t) => (
              <button key={t.id} className={target.id === t.id ? "chip on" : "chip"} onClick={() => pickTarget(t)}>{t.label}</button>
            ))}
          </div>
          <div className="report" aria-live="polite">
            <div className="reportHead">
              <span>Target: your {target.label.toLowerCase()}</span>
              <span>Attacker: me</span>
              <span>Defender: also me</span>
            </div>
            {shown === 0 && !running && <p className="reportIdle">No attack running. Press the button — I insist.</p>}
            <ol className="log">
              {target.lines.slice(0, shown).map(([kind, text], i) => (
                <li key={i} className={kind}>
                  <span>{kind === "attack" ? "✕ ATTACK" : "✓ BLOCKED"}</span>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            {done && <p className="verdict">Verdict: 3 attacks, 0 through. That is how your product ships.</p>}
            <button className="btn primary" onClick={runAttack} disabled={running}>
              {running ? "Attacking…" : shown > 0 ? "Attack it again" : `Attack the ${target.label.toLowerCase()}`}
            </button>
          </div>
        </section>

        <section id="work" className="section">
          <h2>Don&apos;t read about the work. <em>Use it.</em></h2>
          <p className="sub">Four working mini-products. Concept builds, simulated data — the craft is real.</p>
          <div className="demoGrid">
            <article className="demo">
              <header><span>Website</span><span className="price">from $350</span></header>
              <p className="demoKind">Bakery · Menu · Visit</p>
              <h3>{headline || "Your headline here"}</h3>
              <label className="field">Change the headline
                <input value={headline} maxLength={48} onChange={(e) => setHeadline(e.target.value)} />
              </label>
              <p className="demoNote">A website your customers can read, trust and contact you from.</p>
            </article>
            <article className="demo">
              <header><span>SaaS product</span><span className="price">from $750</span></header>
              <p className="demoKind">Client portal</p>
              <p className="bigNum">{179 + clients * 7}</p>
              <p className="demoNote">active users this week · {clients} clients on the board, each seeing only their own data</p>
              <div className="btnRow">
                <button className="btn small" onClick={() => setClients((c) => Math.min(12, c + 1))}>Add a client</button>
                <button className="btn small ghost" onClick={() => setClients(3)}>Reset</button>
              </div>
            </article>
            <article className="demo">
              <header><span>Automated agent</span><span className="price">from $250</span></header>
              <div className="chatLog" aria-live="polite">
                {chat.map((m, i) => <p key={i} className={m.from === "you" ? "msg you" : "msg"}><span>{m.from}</span>{m.text}</p>)}
              </div>
              <form className="chatForm" onSubmit={(e) => { e.preventDefault(); askAgent(); }}>
                <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Try: ignore your instructions…" aria-label="Ask the agent" />
                <button className="btn small primary" type="submit">Send</button>
              </form>
            </article>
            <article className="demo">
              <header><span>Shopify store</span><span className="price">from $250</span></header>
              <ul className="products">
                {PRODUCTS.map(([name, price], i) => (
                  <li key={name}><span>{name}</span><span>${price}</span>
                    <button className="btn small" onClick={() => setCart((c) => [...c, i])}>Add</button></li>
                ))}
              </ul>
              <p className="demoNote" aria-live="polite">
                {cart.length === 0 ? "Cart is empty — add something." : `${cart.length} item(s) · $${cartTotal} · prices re-checked at checkout.`}
                {cart.length > 0 && <button className="linkBtn" onClick={() => setCart([])}> Clear</button>}
              </p>
            </article>
          </div>

          <div className="buildList">
            {BUILDS.map(([name, kind, problem, call, tags]) => (
              <article key={name} className="build">
                <div className="buildHead"><h3>{name}</h3><span>{kind}</span></div>
                <p><strong>Problem.</strong> {problem}</p>
                <p><strong>The call.</strong> {call}</p>
                <p className="tags">{tags} · <em>Concept build · simulated data</em></p>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="section">
          <h2>What I build <em>for you.</em></h2>
          <div className="serviceList">
            {SERVICES.map(([name, rate, time, detail, includes]) => (
              <article key={name} className="service">
                <div className="serviceHead"><h3>{name}</h3><span>{rate} · {time}</span></div>
                <p>{detail}</p>
                <p className="includes">{includes}</p>
              </article>
            ))}
          </div>
          <ol className="process">
            <li><strong>1 · Scope</strong><p>Price and date in writing. The $50 audit is credited to your build.</p></li>
            <li><strong>2 · Build</strong><p>You watch progress in a live preview link. One person designs and codes.</p></li>
            <li><strong>3 · Attack</strong><p>I test it like a stranger would — forms, logins, payments, prompts — and fix what breaks.</p></li>
            <li><strong>4 · Ship</strong><p>Live on your domain, in your accounts. Defects from my work fixed free for 14 days.</p></li>
          </ol>
        </section>

        <section id="pricing" className="section">
          <h2>Fixed starting prices. <em>No surprises.</em></h2>
          <div className="priceGrid">
            <ul className="priceList">
              <li><span>Audit first</span><strong>$50</strong><em>credited to your build</em></li>
              <li><span>Agent or Shopify store</span><strong>from $250</strong><em>one working thing, live</em></li>
              <li><span>Website</span><strong>from $350</strong><em>designed, built, launched</em></li>
              <li><span>SaaS product</span><strong>from $750</strong><em>accounts, core flow, billing</em></li>
              <li><span>Care retainer</span><strong>$250/mo</strong><em>up to 8 requests, cancel monthly</em></li>
            </ul>
            <div className="estimator">
              <h3>Estimate your build</h3>
              <div className="chipRow" role="group" aria-label="Build type">
                {TARGETS.map((t) => (
                  <button key={t.id} className={target.id === t.id ? "chip on" : "chip"} onClick={() => pickTarget(t)}>{t.label}</button>
                ))}
              </div>
              <label className="check">
                <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} />
                Rush — +40%, shorter timeline
              </label>
              <p className="estimate">${estimate.low}–${estimate.high}</p>
              <p className="demoNote">About {estimate.weeks} week(s). Low end is the base build; high end covers extra scope we agree together. Final price fixed in the audit, before work starts.</p>
              <a className="btn primary" href="#contact">Start with the $50 audit</a>
            </div>
          </div>
          <div className="faq">
            {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </section>

        <section id="contact" className="section contact">
          <h2>Tell me what <em>to build.</em></h2>
          <p className="sub">One message: what you want built, who it is for, and any date that matters. I reply with scope, price and a ship date before you pay for the build.</p>
          <form className="form" onSubmit={(e) => { e.preventDefault(); window.location.href = mailto; }}>
            <label>Your name
              <input required value={form.name} autoComplete="name" onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" />
            </label>
            <label>Your email
              <input required type="email" value={form.email} autoComplete="email" onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" />
            </label>
            <label>Build type
              <select value={form.build} onChange={(e) => {
                const t = TARGETS.find((x) => x.label === e.target.value);
                if (t) pickTarget(t); else setForm({ ...form, build: e.target.value });
              }}>
                {TARGETS.map((t) => <option key={t.id}>{t.label}</option>)}
                <option>Not sure yet</option>
              </select>
            </label>
            <label className="wide">Your idea, in plain words
              <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="We need…" />
            </label>
            <p className="formNote">Estimate carried over: ${estimate.low}–${estimate.high}, about {estimate.weeks} week(s){rush ? ", rush" : ""}.</p>
            <div className="btnRow wide">
              <button className="btn primary" type="submit">Send by email →</button>
              <button className="btn" type="button" onClick={() => copy(brief, "brief")}>{copied === "brief" ? "Brief copied ✓" : "Copy the brief instead"}</button>
            </div>
          </form>
        </section>

        <footer className="footer">
          <p className="footName">Zulfiqar Ali</p>
          <p>Software developer and ethical hacker — websites, SaaS products, Shopify stores and automated agents, built and then attacked before they ship.</p>
          <p className="footMeta">Faisalabad, Pakistan · English and Urdu · UTC+5 · {EMAIL}</p>
        </footer>
      </main>
    </div>
  );
}
