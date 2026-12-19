"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";
const TYPES = [
  { id: "website", label: "Website", price: 350, weeks: 2, out: "yourbusiness.com", note: "Pages, copy structure, contact path, speed checks." },
  { id: "saas", label: "SaaS product", price: 750, weeks: 4, out: "app.yourproduct.com", note: "Accounts, dashboard, billing screens, admin view." },
  { id: "agent", label: "Automated agent", price: 250, weeks: 1, out: "agent.yourbusiness.com", note: "Answers, bookings and follow-ups handled for you." },
  { id: "shopify", label: "Shopify store", price: 250, weeks: 2, out: "yourstore.myshopify.com", note: "Products, cart, checkout and order emails set up." },
] as const;
const STAGES = ["Brief", "Scope", "Build", "Check", "Live"];
const BUILDS = [
  { name: "Northloop client portal", kind: "SaaS product", weeks: "4 weeks", price: "from $750", problem: "Clients asked for invoices and files by email, every week.", call: "One login where each client sees plans, invoices and files. Nothing sent by hand.", role: "Design, build, ship", tags: ["Next.js", "TypeScript", "Payments"] },
  { name: "Reception desk agent", kind: "Automated agent", weeks: "1 week", price: "from $250", problem: "Calls and messages arrived after hours and went unanswered.", call: "An agent that answers, offers open times and writes the booking into the calendar.", role: "Build, connect, test", tags: ["Chat", "Calendar", "Email"] },
  { name: "Ledgerline marketing site", kind: "Website", weeks: "2 weeks", price: "from $350", problem: "A good product explained badly. Visitors left before the pricing page.", call: "One clear promise, proof beside it, pricing a child could read.", role: "Design, build, ship", tags: ["Next.js", "Motion", "SEO basics"] },
  { name: "Premium storefront", kind: "Shopify store", weeks: "2 weeks", price: "from $250", problem: "Products were listed, but buying took too many taps.", call: "Filters that work, quick view, cart that stays put, checkout in three steps.", role: "Theme, build, launch", tags: ["Shopify", "Cart", "Checkout"] },
  { name: "Support answers agent", kind: "Automated agent", weeks: "2 weeks", price: "from $250", problem: "The same twenty questions ate the support day.", call: "Answers drawn only from the help pages, with a human handoff when unsure.", role: "Build, test, tune", tags: ["Docs", "Chat", "Handoff"] },
  { name: "Ops control board", kind: "SaaS product", weeks: "3 weeks", price: "from $750", problem: "Work status lived in five chats and one tired spreadsheet.", call: "One board: jobs, owners, approvals and a live log of what changed.", role: "Design, build, ship", tags: ["Dashboard", "Approvals", "Logs"] },
];
const SERVICES = [
  { name: "Websites", rate: "from $350", time: "1–3 weeks", detail: "A site that says what you do, proves it, and makes contact easy. Built fast, readable on every screen.", includes: ["Home and inner pages", "Contact form and email setup", "Speed and phone checks", "Launch on your domain"] },
  { name: "SaaS products", rate: "from $750", time: "3–6 weeks", detail: "The smallest real version of your product: accounts, the core screen, billing where needed, and an admin view for you.", includes: ["Sign-up and login", "Dashboard and core flow", "Payment screens", "Admin view"] },
  { name: "Automated agents", rate: "from $250", time: "1–2 weeks", detail: "An agent that answers customers, takes bookings or sorts messages, and hands over to a person when it should.", includes: ["Answers from your own pages", "Booking or lead capture", "Human handoff", "Tested before launch"] },
  { name: "Shopify stores", rate: "from $250", time: "1–3 weeks", detail: "A store set up to sell: products placed well, cart and checkout checked end to end, order emails in your words.", includes: ["Theme and product setup", "Cart and checkout checks", "Order and shipping emails", "Launch checks"] },
];
const PACKAGES = [
  { name: "Audit first", price: "$50", unit: "credited to your build", text: "I read your idea or current site and send back scope, price and date in writing. The $50 comes off the build if you go ahead." },
  { name: "Launch build", price: "from $250", unit: "agent or Shopify store", text: "One working thing, live: an automated agent or a Shopify store, tested on phone and computer before handover." },
  { name: "Product build", price: "from $750", unit: "website or SaaS product", text: "A website from $350 or a SaaS product from $750. Scope fixed before work starts, date agreed in writing." },
  { name: "Care retainer", price: "$250/mo", unit: "up to 8 requests", text: "Small fixes, new pages and steady improvements each month. Pause or cancel monthly, no lock-in." },
];
const FAQS = [
  { q: "Are the builds on this page real client work?", a: "They are concept builds with simulated data, labelled that way on purpose. I will not invent client logos, reviews or earnings. Judge the thinking and the craft, then start with the $50 audit." },
  { q: "What do you need from me to start?", a: "One message: what you want built, who it is for, and any date that matters. I reply with scope, price and a ship date before you pay for the build." },
  { q: "How does payment work?", a: "The audit is $50 and credited to your build. Builds are split: part to start, the rest when the work is live and checked with you." },
  { q: "What if I need changes after launch?", a: "Defects are fixed free for 14 days. After that, the care retainer covers up to 8 requests a month for $250, and you can pause or cancel monthly." },
  { q: "Which time zones do you work with?", a: "All of them. I am in Faisalabad, Pakistan (UTC+5), reply within minutes to one hour, and set call times around your day." },
];

export default function AwardHome() {
  const [type, setType] = useState<(typeof TYPES)[number]>(TYPES[1]);
  const [stage, setStage] = useState(4);
  const [running, setRunning] = useState(false);
  const [openBuild, setOpenBuild] = useState(0);
  const [openService, setOpenService] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [clock, setClock] = useState("");
  const [copied, setCopied] = useState(false);
  const [progress, setProgress] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", build: "Website", budget: "$350–$750", message: "" });
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const onScroll = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setProgress(max > 0 ? Math.min(1, h.scrollTop / max) : 0); };
    onScroll(); addEventListener("scroll", onScroll, { passive: true }); return () => removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll("[data-reveal]"); if (!els) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(styles.shown); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el)); return () => io.disconnect();
  }, []);

  const run = (t: (typeof TYPES)[number]) => {
    setType(t); setRunning(true); setStage(0);
    STAGES.forEach((_, i) => setTimeout(() => { setStage(i); if (i === STAGES.length - 1) setRunning(false); }, 260 * (i + 1)));
  };
  const estimate = useMemo(() => {
    const base = Math.round(type.price * (rush ? 1.4 : 1));
    const weeks = Math.max(1, Math.round(type.weeks * (rush ? 0.7 : 1)));
    return { low: base, high: Math.round(base * 1.6), weeks };
  }, [type, rush]);
  const mail = (subject: string, body: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const startMail = mail(`Start a project — ${type.label}`, `Hi Zulfiqar,\n\nI want a ${type.label.toLowerCase()} built.\nEstimate shown: $${estimate.low}–$${estimate.high}, about ${estimate.weeks} week(s)${rush ? ", rush" : ""}${retainer ? ", plus care retainer $250/mo" : ""}.\n\nMy idea:\n`);
  const formMail = mail(`Start a project — ${form.build}`, `Name: ${form.name}\nEmail: ${form.email}\nBuild: ${form.build}\nBudget: ${form.budget}\n\n${form.message}`);
  const railStage = STAGES[Math.min(4, Math.floor(progress * 5))];

  return (
    <div ref={rootRef} className={styles.page}>
      <a className={styles.skip} href="#work">Skip to work</a>
      <div className={styles.rail} aria-hidden="true">
        <span className={styles.railTrack}><span className={styles.railFill} style={{ transform: `scaleY(${progress})` }} /></span>
        <span className={styles.railLabel}>{railStage}</span>
      </div>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>Zulfiqar Ali<span>product builder</span></a>
        <nav className={styles.nav} aria-label="Sections">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#packages">Packages</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <div className={styles.headRight}>
          <span className={styles.avail}><i />Available now</span>
          <a className={styles.headCta} href="#contact">Start a project</a>
        </div>
      </header>

      <main id="top" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</p>
            <h1><span>Brief in.</span><span className={styles.blue}>Product out.</span></h1>
            <p className={styles.lede}>I am Zulfiqar Ali, a software engineer in Faisalabad, Pakistan. You bring the idea in plain words. I scope it, build it, check it on real screens, and put it live at a real address.</p>
            <p className={styles.priceLine}>Projects from <strong>$250</strong> · audit $50, credited to your build · replies within minutes to one hour</p>
            <div className={styles.ctas}>
              <a className={styles.primary} href={mail("Message — Zulfiqar Ali", "Hi Zulfiqar,\n\n")}>Message</a>
              <a className={styles.secondary} href="#contact">Start a project</a>
            </div>
          </div>

          <div className={styles.pipe} aria-label="Try the pipeline">
            <div className={styles.pipeHead}><span>Try it — pick what you need</span><span className={styles.liveDot}>{running ? "building…" : "● live"}</span></div>
            <div className={styles.chips} role="tablist" aria-label="Build type">
              {TYPES.map((t) => (
                <button key={t.id} role="tab" aria-selected={type.id === t.id} className={type.id === t.id ? styles.chipOn : styles.chip} onClick={() => run(t)}>{t.label}</button>
              ))}
            </div>
            <ol className={styles.stages}>
              {STAGES.map((s, i) => (
                <li key={s} className={i <= stage ? styles.stageOn : styles.stage}>
                  <span className={styles.stageMark}>{i < stage || (!running && i === 4) ? "✓" : i + 1}</span>{s}
                  {i < STAGES.length - 1 && <span className={i < stage ? styles.linkOn : styles.link} />}
                </li>
              ))}
            </ol>
            <div className={styles.output} aria-live="polite">
              <p className={styles.outUrl}>{stage === 4 && !running ? `https://${type.out}` : "waiting for the build…"}</p>
              <p>{type.note}</p>
              <p className={styles.outMeta}>from ${type.price} · about {type.weeks} week{type.weeks > 1 ? "s" : ""} · concept preview, simulated data</p>
            </div>
          </div>
        </section>

        <dl className={styles.strip}>
          <div><dt>Based in</dt><dd>Faisalabad, Pakistan</dd></div>
          <div><dt>Languages</dt><dd>English and Urdu</dd></div>
          <div><dt>My time</dt><dd>Pakistan UTC+5 · {clock || "--:--:--"}</dd></div>
          <div><dt>Your time</dt><dd>Available in all time zones</dd></div>
          <div><dt>Reply</dt><dd>Within minutes to one hour</dd></div>
          <div><dt>Projects</dt><dd>From $250</dd></div>
        </dl>

        <div className={styles.marquee} aria-hidden="true"><div>Websites — SaaS products — Automated agents — Shopify stores — Websites — SaaS products — Automated agents — Shopify stores —&nbsp;</div></div>

        <section id="work" className={styles.section} data-reveal>
          <div className={styles.secHead}><h2>Deployment log</h2><p>Six concept builds. Each one shows the problem, the call I made, and what it would cost. Simulated data, labelled plainly.</p></div>
          <div className={styles.rows}>
            {BUILDS.map((b, i) => (
              <article key={b.name} className={styles.row}>
                <button className={styles.rowHead} aria-expanded={openBuild === i} onClick={() => setOpenBuild(openBuild === i ? -1 : i)}>
                  <span className={styles.rowName}>{b.name}</span>
                  <span className={styles.pill}>{b.kind}</span>
                  <span className={styles.rowMeta}>{b.weeks} · {b.price}</span>
                  <span className={styles.plus}>{openBuild === i ? "−" : "+"}</span>
                </button>
                <div className={openBuild === i ? styles.open : styles.closed}><div className={styles.rowBody}>
                  <p><strong>Problem.</strong> {b.problem}</p>
                  <p><strong>The call.</strong> {b.call}</p>
                  <p className={styles.rowFoot}>{b.role} · {b.tags.join(" · ")} · <em>Concept build · simulated data</em></p>
                </div></div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className={styles.section} data-reveal>
          <div className={styles.secHead}><h2>What goes through the pipe</h2><p>Four services, priced before you write to me. Open one to see what is included.</p></div>
          <div className={styles.rows}>
            {SERVICES.map((s, i) => (
              <article key={s.name} className={styles.row}>
                <button className={styles.rowHead} aria-expanded={openService === i} onClick={() => setOpenService(openService === i ? -1 : i)}>
                  <span className={styles.rowName}>{s.name}</span>
                  <span className={styles.rowMeta}>{s.time} · {s.rate}</span>
                  <span className={styles.plus}>{openService === i ? "−" : "+"}</span>
                </button>
                <div className={openService === i ? styles.open : styles.closed}><div className={styles.rowBody}>
                  <p>{s.detail}</p>
                  <ul className={styles.includes}>{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                </div></div>
              </article>
            ))}
          </div>
          <ol className={styles.process}>
            <li><strong>Scope</strong><span>Price and date in writing.</span></li>
            <li><strong>Build</strong><span>You see progress, not silence.</span></li>
            <li><strong>Check</strong><span>Phone, computer, real content.</span></li>
            <li><strong>Live</strong><span>Your domain, your accounts, handed over.</span></li>
          </ol>
        </section>

        <section id="packages" className={styles.dark} data-reveal>
          <div className={styles.secHead}><h2>Packages</h2><p>Beginner prices, stated plainly. No payment on this page — scope first, then we agree.</p></div>
          <div className={styles.packs}>
            {PACKAGES.map((p) => (
              <article key={p.name} className={styles.pack}>
                <h3>{p.name}</h3><p className={styles.packPrice}>{p.price}</p><p className={styles.packUnit}>{p.unit}</p><p>{p.text}</p>
              </article>
            ))}
          </div>
          <div className={styles.estimator}>
            <div>
              <h3>Estimate your build</h3>
              <div className={styles.chips}>
                {TYPES.map((t) => <button key={t.id} aria-pressed={type.id === t.id} className={type.id === t.id ? styles.chipOnDark : styles.chipDark} onClick={() => setType(t)}>{t.label}</button>)}
              </div>
              <label className={styles.toggle}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush — +40%, shorter timeline</label>
              <label className={styles.toggle}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Add care retainer — $250/mo</label>
            </div>
            <div className={styles.estOut} aria-live="polite">
              <p className={styles.estPrice}>${estimate.low}–${estimate.high}</p>
              <p>About {estimate.weeks} week{estimate.weeks > 1 ? "s" : ""}{retainer ? " · then $250/mo care" : ""}</p>
              <p className={styles.estNote}>Low end is the base build. High end covers extra scope we agree together. Final price is fixed in the audit, before work starts.</p>
              <a className={styles.primary} href={startMail}>Start a project</a>
            </div>
          </div>
        </section>

        <section className={styles.section} data-reveal>
          <div className={styles.secHead}><h2>Proof, without decoration</h2></div>
          <p className={styles.proof}>No client logos, reviews or earnings are stated here, because I will not invent them. What you can check today: this page itself, the concept builds above with their thinking shown, fixed prices, and a $50 audit that puts scope, price and date in writing before you commit to a build.</p>
        </section>

        <section id="about" className={styles.section} data-reveal>
          <div className={styles.secHead}><h2>About</h2><p>One builder, start to finish. You talk to the person who writes the code.</p></div>
          <dl className={styles.profile}>
            <div><dt>Name</dt><dd>Zulfiqar Ali</dd></div>
            <div><dt>Title</dt><dd>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</dd></div>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Languages</dt><dd>English and Urdu</dd></div>
            <div><dt>Time zone</dt><dd>Pakistan time UTC+5 · available in all time zones</dd></div>
            <div><dt>Tools</dt><dd>Next.js, TypeScript, React, Shopify, Vercel, GitHub</dd></div>
            <div><dt>Reply time</dt><dd>Within minutes to one hour</dd></div>
            <div><dt>Projects</dt><dd>From $250</dd></div>
          </dl>
        </section>

        <section className={styles.section} data-reveal>
          <div className={styles.secHead}><h2>Terms, in plain words</h2></div>
          <ul className={styles.terms}>
            <li><strong>Payment.</strong> Audit $50, credited to your build. Builds split between start and live.</li>
            <li><strong>Revisions.</strong> Two revision rounds included in every build.</li>
            <li><strong>Timeline.</strong> Date agreed in writing before work starts; rush shortens it for +40%.</li>
            <li><strong>Ownership.</strong> The finished work is yours on final payment, in your accounts.</li>
            <li><strong>Defects.</strong> Anything broken by my work is fixed free for 14 days after launch.</li>
          </ul>
        </section>

        <section className={styles.section} data-reveal>
          <div className={styles.secHead}><h2>Questions</h2></div>
          <div className={styles.rows}>
            {FAQS.map((f, i) => (
              <article key={f.q} className={styles.row}>
                <button className={styles.rowHead} aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span className={styles.rowNameSmall}>{f.q}</span><span className={styles.plus}>{openFaq === i ? "−" : "+"}</span>
                </button>
                <div className={openFaq === i ? styles.open : styles.closed}><div className={styles.rowBody}><p>{f.a}</p></div></div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className={styles.contact} data-reveal>
          <h2>Send the brief.<br /><span className={styles.blue}>Get the product.</span></h2>
          <div className={styles.contactGrid}>
            <form className={styles.form} onSubmit={(e) => { e.preventDefault(); location.href = formMail; }}>
              <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
              <label>Your email<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label>
              <label>What are we building?
                <select value={form.build} onChange={(e) => setForm({ ...form, build: e.target.value })}>
                  <option>Website</option><option>SaaS product</option><option>Automated agent</option><option>Shopify store</option><option>Not sure yet</option>
                </select></label>
              <label>Budget
                <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}>
                  <option>$250–$350</option><option>$350–$750</option><option>$750–$1,500</option><option>Over $1,500</option>
                </select></label>
              <label className={styles.wide}>Your idea, in plain words<textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} /></label>
              <button className={styles.primary} type="submit">Start a project</button>
            </form>
            <div className={styles.contactSide}>
              <p>Prefer email? Write to me directly. I reply within minutes to one hour, in all time zones.</p>
              <p className={styles.email}>{EMAIL}</p>
              <div className={styles.ctas}>
                <a className={styles.secondary} href={mail("Message — Zulfiqar Ali", "Hi Zulfiqar,\n\n")}>Message</a>
                <button className={styles.secondary} onClick={async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } }}>{copied ? "Copied" : "Copy email"}</button>
              </div>
              <p className={styles.sideMeta}>Faisalabad, Pakistan · UTC+5 · {clock}<br />English and Urdu · projects from $250</p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footName}>Zulfiqar Ali</p>
        <p>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores.</p>
        <p className={styles.footMeta}>Faisalabad, Pakistan · English and Urdu · Pakistan time UTC+5 · Version 42</p>
      </footer>
    </div>
  );
}
