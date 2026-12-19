"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";
const TYPES = [
  { id: "website", label: "Website", price: 350, weeks: 2, verb: "gets found, trusted and contacted" },
  { id: "saas", label: "SaaS product", price: 750, weeks: 4, verb: "turns sign-ups into paying users" },
  { id: "agent", label: "Automated agent", price: 250, weeks: 1, verb: "answers customers while you sleep" },
  { id: "shopify", label: "Shopify store", price: 250, weeks: 2, verb: "turns browsers into buyers" },
] as const;
const GOALS = ["more customers", "more sales", "less manual work", "a product people pay for"];
const BUILDS = [
  { name: "Northloop client portal", kind: "SaaS product", weeks: "4 weeks", price: "from $750", problem: "Clients asked for invoices and files by email, every week.", call: "One login where each client sees plans, invoices and files. Nothing sent by hand.", role: "Design, build, ship", tags: ["Next.js", "TypeScript", "Payments"] },
  { name: "Reception desk agent", kind: "Automated agent", weeks: "1 week", price: "from $250", problem: "Calls and messages arrived after hours and went unanswered.", call: "An agent that answers, offers open times and writes the booking into the calendar.", role: "Build, connect, test", tags: ["Chat", "Calendar", "Email"] },
  { name: "Ledgerline marketing site", kind: "Website", weeks: "2 weeks", price: "from $350", problem: "A good product explained badly. Visitors left before the pricing page.", call: "One clear promise, proof beside it, pricing a child could read.", role: "Design, build, ship", tags: ["Next.js", "Motion", "SEO basics"] },
  { name: "Premium storefront", kind: "Shopify store", weeks: "2 weeks", price: "from $250", problem: "Products were listed, but buying took too many taps.", call: "Filters that work, quick view, cart that stays put, checkout in three steps.", role: "Theme, build, launch", tags: ["Shopify", "Cart", "Checkout"] },
  { name: "Support answers agent", kind: "Automated agent", weeks: "2 weeks", price: "from $250", problem: "The same twenty questions ate the support day.", call: "Answers drawn only from the help pages, with a human handoff when unsure.", role: "Build, test, tune", tags: ["Docs", "Chat", "Handoff"] },
  { name: "Ops control board", kind: "SaaS product", weeks: "3 weeks", price: "from $750", problem: "Work status lived in five chats and one tired spreadsheet.", call: "One board: jobs, owners, approvals and a live log of what changed.", role: "Design, build, ship", tags: ["Dashboard", "Approvals", "Logs"] },
];
const SERVICES = [
  { name: "Websites", rate: "from $350", time: "1–3 weeks", detail: "A site that says what you do, proves it, and makes contact easy. Fast on phones, readable on every screen.", includes: ["Home and inner pages", "Contact form and email setup", "Speed and phone checks", "Launch on your domain"] },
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
  { q: "Are the builds on this page real client work?", a: "They are concept builds with simulated data, labelled that way on purpose. I will not invent client logos, reviews or earnings. Use the working demos above, judge the craft, then start with the $50 audit." },
  { q: "What do you need from me to start?", a: "One message: what you want built, who it is for, and any date that matters. I reply with scope, price and a ship date before you pay for the build." },
  { q: "How does payment work?", a: "The audit is $50 and credited to your build. Builds are split: part to start, the rest when the work is live and checked with you." },
  { q: "What if I need changes after launch?", a: "Defects are fixed free for 14 days. After that, the care retainer covers up to 8 requests a month for $250, and you can pause or cancel monthly." },
  { q: "Which time zones do you work with?", a: "All of them. I am in Faisalabad, Pakistan (UTC+5), reply within minutes to one hour, and set call times around your day." },
];
const PRODUCTS = [
  { name: "Canvas tote", price: 24 }, { name: "Ceramic mug", price: 16 },
  { name: "Desk lamp", price: 48 }, { name: "Notebook set", price: 12 },
];

export default function AwardHome() {
  const [biz, setBiz] = useState("your business");
  const [type, setType] = useState<(typeof TYPES)[number]>(TYPES[0]);
  const [goal, setGoal] = useState(GOALS[0]);
  const [clock, setClock] = useState("");
  const [copied, setCopied] = useState(false);
  const [openBuild, setOpenBuild] = useState(0);
  const [openService, setOpenService] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [siteHead, setSiteHead] = useState("Fresh bread, every morning");
  const [siteColor, setSiteColor] = useState("#ff5a36");
  const [metric, setMetric] = useState<"users" | "revenue">("users");
  const [clients, setClients] = useState(3);
  const [chat, setChat] = useState<{ from: string; text: string }[]>([
    { from: "agent", text: "Hello. Ask me about prices, opening hours or booking." },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [checkedOut, setCheckedOut] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", build: "Website", budget: "$350–$750", message: "" });
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    tick(); const id = setInterval(tick, 1000); return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const els = rootRef.current?.querySelectorAll("[data-reveal]"); if (!els) return;
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add(styles.shown)); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add(styles.shown); io.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -6% 0px" });
    els.forEach((el) => io.observe(el)); return () => io.disconnect();
  }, []);

  const estimate = useMemo(() => {
    const base = Math.round(type.price * (rush ? 1.4 : 1));
    const weeks = Math.max(1, Math.round(type.weeks * (rush ? 0.7 : 1)));
    return { low: base, high: Math.round(base * 1.6), weeks };
  }, [type, rush]);
  const mail = (subject: string, body: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const heroMail = mail(`Start a project — ${type.label} for ${biz}`, `Hi Zulfiqar,\n\nMy business: ${biz}\nI want: a ${type.label.toLowerCase()}\nMy goal: ${goal}\nEstimate shown: $${estimate.low}–$${estimate.high}, about ${estimate.weeks} week(s)${rush ? ", rush" : ""}${retainer ? ", plus care retainer $250/mo" : ""}.\n\nMore about it:\n`);
  const formMail = mail(`Start a project — ${form.build}`, `Name: ${form.name}\nEmail: ${form.email}\nBuild: ${form.build}\nBudget: ${form.budget}\n\n${form.message}`);
  const cartTotal = cart.reduce((sum, i) => sum + PRODUCTS[i].price, 0);

  const askAgent = (raw: string) => {
    const q = raw.trim(); if (!q) return;
    const low = q.toLowerCase();
    let answer = "I can help with that. A person will confirm the details — leave your number and we reply within the hour.";
    if (low.includes("price") || low.includes("cost") || low.includes("much")) answer = "Projects start from $250. A website is from $350, a SaaS product from $750, and the first audit is $50, credited to your build.";
    else if (low.includes("hour") || low.includes("open") || low.includes("when")) answer = "We reply within minutes to one hour, in all time zones. Zulfiqar is in Faisalabad, Pakistan (UTC+5).";
    else if (low.includes("book") || low.includes("call") || low.includes("start")) answer = "Tell me your name and a good time, and I will hold it. Or press Start a project below and the brief writes itself.";
    else if (low.includes("hello") || low.includes("hi")) answer = "Hello. Tell me what you want built — a website, a SaaS product, an automated agent or a Shopify store.";
    setChat((c) => [...c.slice(-5), { from: "you", text: q }, { from: "agent", text: answer }]);
    setChatInput("");
  };

  const tilt = (e: React.MouseEvent) => {
    const el = heroRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5).toFixed(3)}`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5).toFixed(3)}`);
  };

  return (
    <div ref={rootRef} className={styles.page}>
      <a className={styles.skip} href="#try">Skip to the working demos</a>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>Zulfiqar Ali</a>
        <nav className={styles.nav} aria-label="Sections">
          <a href="#try">Try the work</a><a href="#work">Builds</a><a href="#services">Services</a><a href="#packages">Packages</a><a href="#about">About</a>
        </nav>
        <div className={styles.headRight}>
          <span className={styles.avail}><i />Available now · {clock || "--:--"}</span>
          <a className={styles.headCta} href="#contact">Start a project</a>
        </div>
      </header>

      <main id="top">
        <section ref={heroRef} className={styles.hero} onMouseMove={tilt}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</p>
            <h1><span>This page</span><span>rebuilds itself</span><span className={styles.coral}>around you.</span></h1>
            <p className={styles.lede}>I am Zulfiqar Ali, a software engineer in Faisalabad, Pakistan. Type your business name, pick what you need — watch your product take shape here. Then imagine what I will build when it is really yours.</p>
            <p className={styles.priceLine}>Projects from <strong>$250</strong> · audit $50, credited to your build · replies within minutes to one hour</p>
            <div className={styles.ctas}>
              <a className={styles.primary} href={mail("Message — Zulfiqar Ali", "Hi Zulfiqar,\n\n")}>Message</a>
              <a className={styles.secondary} href="#contact">Start a project</a>
            </div>
          </div>

          <div className={styles.builder} aria-label="Build your product preview">
            <label className={styles.bizLabel}>Your business name
              <input value={biz} maxLength={28} onChange={(e) => setBiz(e.target.value || "your business")} aria-label="Your business name" />
            </label>
            <div className={styles.chips} role="tablist" aria-label="What do you need">
              {TYPES.map((t) => (
                <button key={t.id} type="button" role="tab" aria-selected={type.id === t.id} className={type.id === t.id ? styles.chipOn : styles.chip} onClick={() => setType(t)}>{t.label}</button>
              ))}
            </div>
            <label className={styles.goalLabel}>Your goal
              <select value={goal} onChange={(e) => setGoal(e.target.value)}>
                {GOALS.map((g) => <option key={g}>{g}</option>)}
              </select>
            </label>
            <div className={styles.preview} aria-live="polite">
              <p className={styles.previewBar}><i /><i /><i /><span>{biz.toLowerCase().replace(/[^a-z0-9]+/g, "") || "yourbusiness"}.com</span></p>
              <p className={styles.previewName}>{biz}</p>
              <p className={styles.previewHead}>A {type.label.toLowerCase()} for {biz} that {type.verb} — built for {goal}.</p>
              <p className={styles.previewMeta}>from ${type.price} · about {type.weeks} week{type.weeks > 1 ? "s" : ""} · concept preview, simulated data</p>
              <a className={styles.previewCta} href={heroMail}>Start a project</a>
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

        <section id="try" className={styles.section} data-reveal>
          <h2 className={styles.bigTitle}>Don&rsquo;t read about<br />the work. <span className={styles.blueText}>Use it.</span></h2>
          <p className={styles.secLede}>Four working mini-products, right here. Edit the website. Push the dashboard. Talk to the agent. Buy from the store. Concept builds, simulated data — the craft is real.</p>

          <div className={styles.demoGrid}>
            <article className={styles.demo}>
              <h3>Website — from $350</h3>
              <div className={styles.miniSite} style={{ ["--site" as string]: siteColor }}>
                <p className={styles.miniNav}>Bakery · Menu · Visit</p>
                <p className={styles.miniHead}>{siteHead || "Your headline here"}</p>
                <p className={styles.miniBtn}>Order ahead</p>
              </div>
              <label className={styles.demoLabel}>Change the headline
                <input value={siteHead} maxLength={42} onChange={(e) => setSiteHead(e.target.value)} />
              </label>
              <div className={styles.swatches} aria-label="Pick a colour">
                {["#ff5a36", "#2216ff", "#0c7a4d", "#101014"].map((c) => (
                  <button key={c} type="button" aria-label={`Colour ${c}`} aria-pressed={siteColor === c} className={styles.swatch} style={{ background: c }} onClick={() => setSiteColor(c)} />
                ))}
              </div>
            </article>

            <article className={styles.demo}>
              <h3>SaaS product — from $750</h3>
              <div className={styles.dash}>
                <p className={styles.dashNum}>{metric === "users" ? (128 + clients * 17).toLocaleString() : `$${(4200 + clients * 640).toLocaleString()}`}</p>
                <p className={styles.dashLabel}>{metric === "users" ? "active users this week" : "revenue this month"}</p>
                <div className={styles.bars} aria-hidden="true">
                  {[38, 55, 44, 70, 62, 88, 76].map((h, i) => (
                    <span key={i} style={{ height: `${metric === "users" ? h : 100 - h / 2}%` }} />
                  ))}
                </div>
                <p className={styles.dashLabel}>{clients} client{clients > 1 ? "s" : ""} on the board</p>
              </div>
              <div className={styles.demoBtns}>
                <button type="button" aria-pressed={metric === "users"} onClick={() => setMetric("users")}>Users</button>
                <button type="button" aria-pressed={metric === "revenue"} onClick={() => setMetric("revenue")}>Revenue</button>
                <button type="button" onClick={() => setClients((c) => Math.min(12, c + 1))}>Add a client</button>
              </div>
            </article>

            <article className={styles.demo}>
              <h3>Automated agent — from $250</h3>
              <div className={styles.chatBox} aria-live="polite">
                {chat.map((m, i) => <p key={i} className={m.from === "you" ? styles.chatYou : styles.chatAgent}>{m.text}</p>)}
              </div>
              <div className={styles.demoBtns}>
                <button type="button" onClick={() => askAgent("What does it cost?")}>What does it cost?</button>
                <button type="button" onClick={() => askAgent("When are you open?")}>When are you open?</button>
                <button type="button" onClick={() => askAgent("I want to book a call")}>Book a call</button>
              </div>
              <form className={styles.chatForm} onSubmit={(e) => { e.preventDefault(); askAgent(chatInput); }}>
                <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Ask the agent…" aria-label="Ask the agent" />
                <button type="submit">Send</button>
              </form>
            </article>

            <article className={styles.demo}>
              <h3>Shopify store — from $250</h3>
              <div className={styles.shopGrid}>
                {PRODUCTS.map((p, i) => (
                  <div key={p.name} className={styles.product}>
                    <p className={styles.productArt} aria-hidden="true">{p.name[0]}</p>
                    <p>{p.name}</p><p className={styles.productPrice}>${p.price}</p>
                    <button type="button" onClick={() => { setCart((c) => [...c, i]); setCheckedOut(false); }}>Add to cart</button>
                  </div>
                ))}
              </div>
              <p className={styles.cartLine} aria-live="polite">
                {checkedOut ? "Order placed in this demo. In your store, payment and emails are real." : cart.length ? `${cart.length} item${cart.length > 1 ? "s" : ""} · $${cartTotal}` : "Cart is empty — add something."}
              </p>
              {cart.length > 0 && !checkedOut && (
                <div className={styles.demoBtns}>
                  <button type="button" onClick={() => setCheckedOut(true)}>Checkout · ${cartTotal}</button>
                  <button type="button" onClick={() => setCart([])}>Clear cart</button>
                </div>
              )}
            </article>
          </div>
        </section>

        <div className={styles.marquee} aria-hidden="true"><div>Websites — SaaS products — Automated agents — Shopify stores — Websites — SaaS products — Automated agents — Shopify stores —&nbsp;</div></div>

        <section id="work" className={styles.section} data-reveal>
          <h2 className={styles.bigTitle}>Six builds,<br /><span className={styles.blueText}>thinking shown.</span></h2>
          <p className={styles.secLede}>Concept builds with simulated data, labelled plainly. Problem, the call I made, role, price.</p>
          <div className={styles.rows}>
            {BUILDS.map((b, i) => (
              <article key={b.name} className={styles.row}>
                <button type="button" className={styles.rowHead} aria-expanded={openBuild === i} onClick={() => setOpenBuild(openBuild === i ? -1 : i)}>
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

        <section id="services" className={styles.dark} data-reveal>
          <h2 className={styles.bigTitle}>What I build<br /><span className={styles.coral}>for you.</span></h2>
          <div className={styles.rowsDark}>
            {SERVICES.map((s, i) => (
              <article key={s.name} className={styles.rowDark}>
                <button type="button" className={styles.rowHeadDark} aria-expanded={openService === i} onClick={() => setOpenService(openService === i ? -1 : i)}>
                  <span className={styles.serviceName}>{s.name}</span>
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

        <section id="packages" className={styles.section} data-reveal>
          <h2 className={styles.bigTitle}>Prices, before<br /><span className={styles.blueText}>you even ask.</span></h2>
          <p className={styles.secLede}>Beginner prices, stated plainly. No payment on this page — scope first, then we agree.</p>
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
                {TYPES.map((t) => <button key={t.id} type="button" aria-pressed={type.id === t.id} className={type.id === t.id ? styles.chipOnDark : styles.chipDark} onClick={() => setType(t)}>{t.label}</button>)}
              </div>
              <label className={styles.toggle}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush — +40%, shorter timeline</label>
              <label className={styles.toggle}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Add care retainer — $250/mo</label>
            </div>
            <div className={styles.estOut} aria-live="polite">
              <p className={styles.estPrice}>${estimate.low}–${estimate.high}</p>
              <p>About {estimate.weeks} week{estimate.weeks > 1 ? "s" : ""}{retainer ? " · then $250/mo care" : ""}</p>
              <p className={styles.estNote}>Low end is the base build. High end covers extra scope we agree together. Final price is fixed in the audit, before work starts.</p>
              <a className={styles.primary} href={heroMail}>Start a project</a>
            </div>
          </div>
        </section>

        <section id="about" className={styles.blueSection} data-reveal>
          <h2 className={styles.bigTitle}>One builder.<br />Start to finish.</h2>
          <p className={styles.proof}>No client logos, reviews or earnings are stated here, because I will not invent them. What you can check today: this page rebuilding itself around your business, four working demos you just used, fixed prices, and a $50 audit that puts scope, price and date in writing before you commit to a build. You talk to the person who writes the code.</p>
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
          <h2 className={styles.bigTitle}>Terms, in<br /><span className={styles.blueText}>plain words.</span></h2>
          <ul className={styles.terms}>
            <li><strong>Payment.</strong> Audit $50, credited to your build. Builds split between start and live.</li>
            <li><strong>Revisions.</strong> Two revision rounds included in every build.</li>
            <li><strong>Timeline.</strong> Date agreed in writing before work starts; rush shortens it for +40%.</li>
            <li><strong>Ownership.</strong> The finished work is yours on final payment, in your accounts.</li>
            <li><strong>Defects.</strong> Anything broken by my work is fixed free for 14 days after launch.</li>
          </ul>
          <div className={styles.rows}>
            {FAQS.map((f, i) => (
              <article key={f.q} className={styles.row}>
                <button type="button" className={styles.rowHead} aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span className={styles.rowNameSmall}>{f.q}</span><span className={styles.plus}>{openFaq === i ? "−" : "+"}</span>
                </button>
                <div className={openFaq === i ? styles.open : styles.closed}><div className={styles.rowBody}><p>{f.a}</p></div></div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className={styles.contact} data-reveal>
          <h2 className={styles.contactTitle}>Now make it<br /><span className={styles.coral}>really yours.</span></h2>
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
                <a className={styles.secondaryDark} href={mail("Message — Zulfiqar Ali", "Hi Zulfiqar,\n\n")}>Message</a>
                <button type="button" className={styles.secondaryDark} onClick={async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); } }}>{copied ? "Copied" : "Copy email"}</button>
              </div>
              <p className={styles.sideMeta}>Faisalabad, Pakistan · UTC+5 · {clock}<br />English and Urdu · projects from $250</p>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p className={styles.footName}>Zulfiqar Ali</p>
        <p>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores.</p>
        <p className={styles.footMeta}>Faisalabad, Pakistan · English and Urdu · Pakistan time UTC+5 · Version 44</p>
      </footer>
    </div>
  );
}
