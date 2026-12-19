"use client";
import { useEffect, useMemo, useRef, useState } from "react";

const EMAIL = "contact.zulfi3402135@icloud.com";

const FILES = [
  { id: "readme", name: "README.md", hint: "who I am" },
  { id: "work", name: "work/", hint: "try the demos" },
  { id: "builds", name: "builds.log", hint: "six concept builds" },
  { id: "services", name: "services.tsx", hint: "what I build" },
  { id: "pricing", name: "pricing.json", hint: "fixed starting prices" },
  { id: "process", name: "process.gitlog", hint: "how a project runs" },
  { id: "contact", name: "contact.sh", hint: "start a project" },
] as const;

const TYPES = [
  { id: "website", label: "Website", price: 350, weeks: 2 },
  { id: "saas", label: "SaaS product", price: 750, weeks: 4 },
  { id: "agent", label: "Automated agent", price: 250, weeks: 1 },
  { id: "shopify", label: "Shopify store", price: 250, weeks: 2 },
] as const;

const BUILDS = [
  ["Northloop client portal", "SaaS", "Clients asked for invoices and files by email, every week.", "One login where each client sees plans, invoices and files. Nothing sent by hand.", "Next.js · TypeScript · Payments"],
  ["Reception desk agent", "Agent", "Calls and messages arrived after hours and went unanswered.", "An agent that answers, offers open times and writes the booking into the calendar.", "Chat · Calendar · Email"],
  ["Ledgerline marketing site", "Website", "A good product explained badly. Visitors left before the pricing page.", "One clear promise, proof beside it, pricing a child could read.", "Next.js · Motion · SEO"],
  ["Premium storefront", "Shopify", "Products were listed, but buying took too many taps.", "Filters that work, quick view, a cart that stays put, checkout in three steps.", "Shopify · Cart · Checkout"],
  ["Support answers agent", "Agent", "The same twenty questions ate the support day.", "Answers drawn only from the help pages, with a human handoff when unsure.", "Docs · Chat · Handoff"],
  ["Ops control board", "SaaS", "Work status lived in five chats and one tired spreadsheet.", "One board: jobs, owners, approvals and a live log of what changed.", "Dashboard · Approvals · Logs"],
];

const SERVICES = [
  ["Websites", "from $350", "1–3 weeks", "A site that says what you do, proves it, and makes contact easy. Fast on phones, readable on every screen.", "Home and inner pages · contact form · speed and phone checks · launch on your domain"],
  ["SaaS products", "from $750", "3–6 weeks", "The smallest real version of your product: accounts, the core screen, billing where needed, and an admin view for you.", "Sign-up and login · dashboard and core flow · payment screens · admin view"],
  ["Automated agents", "from $250", "1–2 weeks", "An agent that answers customers, takes bookings or sorts messages, and hands over to a person when it should.", "Answers from your own pages · booking or lead capture · human handoff · tested before launch"],
  ["Shopify stores", "from $250", "1–3 weeks", "A store set up to sell: products placed well, cart and checkout checked end to end, order emails in your words.", "Theme and product setup · cart and checkout checks · order emails · launch checks"],
];

const PROCESS = [
  ["a1b2c3d", "scope", "Price and date in writing, before any build starts. The $50 audit is credited to your build."],
  ["e4f5a6b", "build", "You see progress in a live preview link, not silence. One person designs and writes the code."],
  ["c7d8e9f", "check", "Phone, computer and real content checked with you. Two revision rounds included."],
  ["0a1b2c3", "ship", "Live on your domain, in your accounts, handed over. Defects from my work fixed free for 14 days."],
];

const FAQS = [
  ["Are the builds on this page real client work?", "They are concept builds with simulated data, labelled that way on purpose. I will not invent client logos, reviews or earnings. Use the working demos, judge the craft, then start with the $50 audit."],
  ["What do you need from me to start?", "One message: what you want built, who it is for, and any date that matters. I reply with scope, price and a ship date before you pay for the build."],
  ["How does payment work?", "The audit is $50 and credited to your build. Builds are split: part to start, the rest when the work is live and checked with you."],
  ["What if I need changes after launch?", "Defects are fixed free for 14 days. After that, a care retainer covers up to 8 requests a month for $250, and you can pause or cancel monthly."],
  ["Which time zones do you work with?", "All of them. I am in Faisalabad, Pakistan (UTC+5), reply within minutes to one hour, and set call times around your day."],
];

const PRODUCTS = [
  ["Canvas tote", 24],
  ["Ceramic mug", 16],
  ["Desk lamp", 48],
  ["Notebook set", 12],
] as const;

export default function Workbench() {
  const [active, setActive] = useState<string>("readme");
  const [clock, setClock] = useState("");
  const [palette, setPalette] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState("");
  const [type, setType] = useState<(typeof TYPES)[number]>(TYPES[0]);
  const [rush, setRush] = useState(false);
  const [headline, setHeadline] = useState("Fresh bread, every morning");
  const [clients, setClients] = useState(3);
  const [chat, setChat] = useState<{ from: string; text: string }[]>([
    { from: "agent", text: "Hello. Ask me about prices, opening hours or booking." },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [form, setForm] = useState({ name: "", email: "", build: "Website", message: "" });
  const paletteInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const tick = () =>
      setClock(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const sections = FILES.map((f) => document.getElementById(f.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
      if (e.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (palette) paletteInput.current?.focus();
  }, [palette]);

  const estimate = useMemo(() => {
    const low = Math.round(type.price * (rush ? 1.4 : 1));
    return { low, high: Math.round(low * 1.6), weeks: Math.max(1, Math.round(type.weeks * (rush ? 0.7 : 1))) };
  }, [type, rush]);

  const go = (id: string) => {
    setPalette(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(label);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setCopied("");
    }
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
    else if (low.includes("hour") || low.includes("open") || low.includes("when"))
      answer = "We reply within minutes to one hour, in all time zones. Zulfiqar is in Faisalabad, Pakistan (UTC+5).";
    else if (low.includes("book") || low.includes("call") || low.includes("start"))
      answer = "Tell me your name and a good time, and I will hold it. Or open contact.sh below and the brief writes itself.";
    else if (low.includes("hello") || low.includes("hi"))
      answer = "Hello. Tell me what you want built — a website, a SaaS product, an automated agent or a Shopify store.";
    setChat((c) => [...c.slice(-5), { from: "you", text: q }, { from: "agent", text: answer }]);
    setChatInput("");
  };

  const cartTotal = cart.reduce((sum, i) => sum + PRODUCTS[i][1], 0);
  const commands = [
    ...FILES.map((f) => ({ label: `Open ${f.name}`, hint: f.hint, run: () => go(f.id) })),
    { label: "Copy my email", hint: EMAIL, run: () => { copy(EMAIL, "email"); setPalette(false); } },
    { label: "Start a project", hint: "contact.sh", run: () => go("contact") },
  ].filter((c) => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="shell">
      <a className="skip" href="#work">Skip to the working demos</a>

      <aside className="sidebar" aria-label="Files">
        <div className="sideHead">
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
          <span className="sideTitle">zulfiqar-ali — workbench</span>
        </div>
        <p className="sideLabel">Explorer</p>
        <nav className="tree">
          {FILES.map((f) => (
            <button key={f.id} className={active === f.id ? "file on" : "file"} onClick={() => go(f.id)} aria-current={active === f.id}>
              <span className="fileName">{f.name}</span>
              <span className="fileHint">{f.hint}</span>
            </button>
          ))}
        </nav>
        <div className="sideFoot">
          <p><span className="pulse" aria-hidden="true" /> Available for new projects</p>
          <p>Faisalabad, Pakistan<br />English · Urdu · UTC+5</p>
          <button className="paletteBtn" onClick={() => setPalette(true)}>
            Jump to… <kbd>Ctrl K</kbd>
          </button>
        </div>
      </aside>

      <div className="main">
        <header className="tabbar">
          <span className="tab on">{FILES.find((f) => f.id === active)?.name}</span>
          <span className="tabMeta">main · no errors · replies within minutes to one hour</span>
          <a className="headCta" href="#contact" onClick={(e) => { e.preventDefault(); go("contact"); }}>Start a project</a>
        </header>

        <main className="editor">
          <section id="readme" className="section hero">
            <p className="comment">{"// README.md — start here"}</p>
            <h1>I build the whole product.<br /><em>Design, code, launch — one person.</em></h1>
            <p className="lede">
              I am <strong>Zulfiqar Ali</strong>, a software developer in Faisalabad, Pakistan. I build custom
              websites, SaaS products, Shopify stores and automated agents for clients who want one accountable
              person instead of a handoff chain. This page is my workbench — open the files, try the demos.
            </p>
            <pre className="code" aria-label="About Zulfiqar in code form"><code>
              <span className="kw">const</span> zulfiqar = {"{"}{"\n"}
              {"  "}role: <span className="str">&quot;software developer&quot;</span>,{"\n"}
              {"  "}builds: [<span className="str">&quot;websites&quot;</span>, <span className="str">&quot;SaaS&quot;</span>, <span className="str">&quot;Shopify&quot;</span>, <span className="str">&quot;agents&quot;</span>],{"\n"}
              {"  "}stack: [<span className="str">&quot;Next.js&quot;</span>, <span className="str">&quot;React&quot;</span>, <span className="str">&quot;TypeScript&quot;</span>],{"\n"}
              {"  "}based: <span className="str">&quot;Faisalabad, Pakistan (UTC+5)&quot;</span>,{"\n"}
              {"  "}projectsFrom: <span className="num">250</span>, <span className="cm">{"// USD, audit $50 credited"}</span>{"\n"}
              {"}"};
            </code></pre>
            <div className="ctaRow">
              <button className="btn primary" onClick={() => go("work")}>Try the work ↓</button>
              <button className="btn" onClick={() => go("contact")}>Start a project</button>
              <button className="btn ghost" onClick={() => copy(EMAIL, "email")}>
                {copied === "email" ? "Email copied ✓" : "Copy my email"}
              </button>
            </div>
            <ul className="facts">
              <li><span>Location</span>Faisalabad, Pakistan</li>
              <li><span>Languages</span>English and Urdu</li>
              <li><span>My time</span>{clock || "--:--:--"} PKT</li>
              <li><span>Reply</span>Within minutes to one hour</li>
              <li><span>Projects</span>From $250</li>
            </ul>
          </section>

          <section id="work" className="section">
            <p className="comment">{"// work/ — four working mini-products. Use them."}</p>
            <h2>Don&apos;t read about the work. <em>Use it.</em></h2>
            <p className="sub">Concept builds, simulated data — the craft is real. Edit the website. Push the dashboard. Talk to the agent. Buy from the store.</p>
            <div className="demoGrid">
              <article className="demo">
                <header><span>website.tsx</span><span className="price">from $350</span></header>
                <p className="demoKind">Bakery · Menu · Visit</p>
                <h3>{headline || "Your headline here"}</h3>
                <label className="field">Change the headline
                  <input value={headline} maxLength={48} onChange={(e) => setHeadline(e.target.value)} />
                </label>
                <p className="demoNote">A website your customers can read, trust and contact you from.</p>
              </article>

              <article className="demo">
                <header><span>saas-dashboard.tsx</span><span className="price">from $750</span></header>
                <p className="demoKind">Client portal</p>
                <p className="bigNum">{179 + clients * 7}</p>
                <p className="demoNote">active users this week · {clients} clients on the board</p>
                <div className="btnRow">
                  <button className="btn small" onClick={() => setClients((c) => Math.min(12, c + 1))}>Add a client</button>
                  <button className="btn small ghost" onClick={() => setClients(3)}>Reset</button>
                </div>
              </article>

              <article className="demo">
                <header><span>agent.ts</span><span className="price">from $250</span></header>
                <div className="chatLog" aria-live="polite">
                  {chat.map((m, i) => (
                    <p key={i} className={m.from === "you" ? "msg you" : "msg"}><span>{m.from}</span>{m.text}</p>
                  ))}
                </div>
                <form className="chatForm" onSubmit={(e) => { e.preventDefault(); askAgent(); }}>
                  <input value={chatInput} onChange={(e) => setChatInput(e.target.value)} placeholder="Ask about prices…" aria-label="Ask the agent" />
                  <button className="btn small primary" type="submit">Send</button>
                </form>
              </article>

              <article className="demo">
                <header><span>shopify-store.tsx</span><span className="price">from $250</span></header>
                <ul className="products">
                  {PRODUCTS.map(([name, price], i) => (
                    <li key={name}>
                      <span>{name}</span><span>${price}</span>
                      <button className="btn small" onClick={() => setCart((c) => [...c, i])}>Add</button>
                    </li>
                  ))}
                </ul>
                <p className="demoNote" aria-live="polite">
                  {cart.length === 0 ? "Cart is empty — add something." : `${cart.length} item(s) · $${cartTotal} · checkout in three steps.`}
                  {cart.length > 0 && <button className="linkBtn" onClick={() => setCart([])}> Clear</button>}
                </p>
              </article>
            </div>
          </section>

          <section id="builds" className="section">
            <p className="comment">{"// builds.log — six builds, thinking shown"}</p>
            <h2>Problem. <em>The call I made.</em></h2>
            <p className="sub">Concept builds with simulated data, labelled plainly. No invented client logos, reviews or earnings.</p>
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
            <p className="comment">{"// services.tsx"}</p>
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
          </section>

          <section id="pricing" className="section">
            <p className="comment">{"// pricing.json — prices, before you even ask"}</p>
            <h2>Fixed starting prices. <em>No surprises.</em></h2>
            <div className="priceGrid">
              <pre className="code" aria-label="Pricing in JSON form"><code>
                {"{"}{"\n"}
                {"  "}<span className="str">&quot;audit&quot;</span>: <span className="num">50</span>, <span className="cm">{"// credited to your build"}</span>{"\n"}
                {"  "}<span className="str">&quot;agent_or_shopify&quot;</span>: <span className="str">&quot;from $250&quot;</span>,{"\n"}
                {"  "}<span className="str">&quot;website&quot;</span>: <span className="str">&quot;from $350&quot;</span>,{"\n"}
                {"  "}<span className="str">&quot;saas_product&quot;</span>: <span className="str">&quot;from $750&quot;</span>,{"\n"}
                {"  "}<span className="str">&quot;care_retainer&quot;</span>: <span className="str">&quot;$250/mo, up to 8 requests&quot;</span>{"\n"}
                {"}"}
              </code></pre>
              <div className="estimator">
                <h3>Estimate your build</h3>
                <div className="chipRow" role="group" aria-label="Build type">
                  {TYPES.map((t) => (
                    <button key={t.id} className={type.id === t.id ? "chip on" : "chip"}
                      onClick={() => { setType(t); setForm((f) => ({ ...f, build: t.label })); }}>
                      {t.label}
                    </button>
                  ))}
                </div>
                <label className="check">
                  <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} />
                  Rush — +40%, shorter timeline
                </label>
                <p className="estimate">${estimate.low}–${estimate.high}</p>
                <p className="demoNote">About {estimate.weeks} week(s). Low end is the base build; high end covers extra scope we agree together. Final price is fixed in the audit, before work starts.</p>
                <button className="btn primary" onClick={() => go("contact")}>Start with the $50 audit</button>
              </div>
            </div>
            <ul className="terms">
              <li><strong>Payment.</strong> Audit $50, credited to your build. Builds split between start and live.</li>
              <li><strong>Revisions.</strong> Two revision rounds included in every build.</li>
              <li><strong>Ownership.</strong> The finished work is yours on final payment, in your accounts.</li>
              <li><strong>Defects.</strong> Anything broken by my work is fixed free for 14 days after launch.</li>
            </ul>
          </section>

          <section id="process" className="section">
            <p className="comment">{"// process.gitlog"}</p>
            <h2>Four commits <em>to live.</em></h2>
            <ol className="gitlog">
              {PROCESS.map(([hash, step, detail]) => (
                <li key={hash}>
                  <span className="hash">{hash}</span>
                  <div><strong>{step}</strong><p>{detail}</p></div>
                </li>
              ))}
            </ol>
            <div className="faq">
              {FAQS.map(([q, a]) => (
                <details key={q}><summary>{q}</summary><p>{a}</p></details>
              ))}
            </div>
          </section>

          <section id="contact" className="section contact">
            <p className="comment">{"// contact.sh — run it"}</p>
            <h2>Tell me what <em>to build.</em></h2>
            <p className="sub">One message: what you want built, who it is for, and any date that matters. I reply with scope, price and a ship date before you pay for the build.</p>
            <form className="terminal" onSubmit={(e) => { e.preventDefault(); window.location.href = mailto; }}>
              <p className="termHead">zulfiqar@faisalabad:~/your-project$ ./start</p>
              <label>your name
                <input required value={form.name} autoComplete="name" onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Jane Smith" />
              </label>
              <label>your email
                <input required type="email" value={form.email} autoComplete="email" onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="jane@company.com" />
              </label>
              <label>build type
                <select value={form.build} onChange={(e) => {
                  const t = TYPES.find((x) => x.label === e.target.value);
                  if (t) setType(t);
                  setForm({ ...form, build: e.target.value });
                }}>
                  {TYPES.map((t) => <option key={t.id}>{t.label}</option>)}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label>your idea, in plain words
                <textarea required rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="We need…" />
              </label>
              <p className="termNote">Estimate carried over: ${estimate.low}–${estimate.high}, about {estimate.weeks} week(s){rush ? ", rush" : ""}.</p>
              <div className="btnRow">
                <button className="btn primary" type="submit">Send by email →</button>
                <button className="btn" type="button" onClick={() => copy(brief, "brief")}>
                  {copied === "brief" ? "Brief copied ✓" : "Copy the brief instead"}
                </button>
              </div>
            </form>
          </section>

          <footer className="footer">
            <p className="footName">Zulfiqar Ali</p>
            <p>Software developer — websites, SaaS products, Shopify stores and automated agents.</p>
            <p className="footMeta">Faisalabad, Pakistan · English and Urdu · UTC+5 · {EMAIL}</p>
          </footer>
        </main>
      </div>

      <footer className="statusbar" aria-label="Status">
        <span>⎇ main</span>
        <span className="ok">✓ 0 errors</span>
        <span className="hideSm">{FILES.find((f) => f.id === active)?.name}</span>
        <span className="spacer" />
        <span className="hideSm">Faisalabad {clock || "--:--"} PKT</span>
        <span>Available now</span>
      </footer>

      {palette && (
        <div className="paletteWrap" role="dialog" aria-modal="true" aria-label="Jump to" onClick={() => setPalette(false)}>
          <div className="palette" onClick={(e) => e.stopPropagation()}>
            <input ref={paletteInput} value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a file or action…" aria-label="Search commands"
              onKeyDown={(e) => { if (e.key === "Enter" && commands[0]) commands[0].run(); }} />
            <ul>
              {commands.map((c) => (
                <li key={c.label}><button onClick={c.run}>{c.label}<span>{c.hint}</span></button></li>
              ))}
              {commands.length === 0 && <li className="none">Nothing matches.</li>}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
