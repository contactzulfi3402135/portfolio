"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";
const mail = (subject: string, body = "") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const PREVIEWS = [
  { id:"website", tab:"Website", url:"your-business.com", price:"from $350", time:"2-3 weeks",
    head:"A website that says one thing clearly", sub:"Product shown working, pricing stated plainly, one action repeated on every screen.", cta:"Start a project" },
  { id:"saas", tab:"SaaS product", url:"app.your-product.com", price:"from $750", time:"3-5 weeks",
    head:"Accounts, billing, dashboard", sub:"One product a paying customer can sign up for and use on day one.", cta:"See plans" },
  { id:"agent", tab:"Automated agent", url:"book.your-clinic.com", price:"from $250", time:"2-4 weeks",
    head:"Bookings checked against the real calendar", sub:"Only open times offered, confirmations written back, staff handoff when unsure.", cta:"Book a time" },
  { id:"shopify", tab:"Shopify store", url:"shop.your-brand.com", price:"from $250", time:"2-3 weeks",
    head:"A store built around the product", sub:"Clear variants, fast pages, and a short path to payment on a phone.", cta:"Add to cart" },
] as const;

type Build = { name:string; kind:string; problem:string; call:string; role:string; tags:string[]; weeks:string; price:string };
const BUILDS: Build[] = [
  { name:"Booking Agent", kind:"Automated agent", problem:"A clinic takes bookings by phone all day and still double-books the same chair.", call:"One agent that checks the real calendar first, offers only open times, and writes the booking back with a confirmation.", role:"Design and build", tags:["Calendar","Confirmations","Handoff to staff"], weeks:"2-3 weeks", price:"from $250" },
  { name:"SaaS Client Portal", kind:"SaaS product", problem:"Clients chase invoices and files over email because there is no single place to look.", call:"Accounts, plans, billing and files in one portal, with the admin view the owner actually needs.", role:"Design and build", tags:["Accounts","Billing","Dashboard"], weeks:"3-5 weeks", price:"from $750" },
  { name:"Shopify Storefront", kind:"Shopify store", problem:"A good product buried in a slow theme, with a checkout nobody finishes on a phone.", call:"A fast storefront built around the product, clear variants, and a short path to payment.", role:"Design and build", tags:["Storefront","Cart","Checkout"], weeks:"2-3 weeks", price:"from $250" },
  { name:"B2B SaaS Website", kind:"Website", problem:"A strong tool explained in feature lists that a busy buyer never finishes reading.", call:"One point per screen, product shown working, pricing stated plainly, one action repeated.", role:"Design and build", tags:["Marketing site","Pricing","Demo path"], weeks:"2-3 weeks", price:"from $350" },
  { name:"Support Agent", kind:"Automated agent", problem:"The same twenty questions answered by hand, and wrong answers when staff guess.", call:"Answers drawn only from the client's own documents, with sources shown and a clean handoff when unsure.", role:"Design and build", tags:["Documents","Citations","Handoff"], weeks:"2-4 weeks", price:"from $250" },
  { name:"Ops Dashboard", kind:"SaaS product", problem:"Work spread across five tools, so nobody can see what is late until a client complains.", call:"One board for jobs, approvals and alerts, fed by the tools already in use.", role:"Design and build", tags:["Workflows","Approvals","Alerts"], weeks:"3-5 weeks", price:"from $750" },
];

const SERVICES = [
  { name:"Websites", detail:"Design and build, copy structure, contact path, speed and launch checks on phone and desktop.", includes:"Up to 8 pages, contact form, basic search setup", time:"2-3 weeks", rate:"from $350" },
  { name:"SaaS products", detail:"Accounts, billing, dashboard and admin, built as one product a paying customer can use on day one.", includes:"Sign-up, plans, payments, admin view", time:"3-5 weeks", rate:"from $750" },
  { name:"Automated agents", detail:"Booking or support flows grounded in your own documents and calendar, with a clean handoff to staff.", includes:"One flow, document grounding, staff handoff", time:"2-4 weeks", rate:"from $250" },
  { name:"Shopify stores", detail:"Storefront, product setup, cart and checkout, tuned for phones where most buyers actually are.", includes:"Theme build, up to 30 products set up, checkout checks", time:"2-3 weeks", rate:"from $250" },
];

const PACKAGES = [
  { name:"Audit first", price:"$50", note:"Credited in full if we build together", includes:["Written review of your site or idea","Fixed scope and price for the build","Ship date agreed before work starts","Yours to keep either way"] },
  { name:"Launch build", price:"from $250", note:"Agent, Shopify store or landing build", includes:["One clear outcome, fixed scope","Working link in the first week","Two revision rounds in scope","14 days of defect fixes after launch"] },
  { name:"Product build", price:"from $750", note:"SaaS product or full website", includes:["Accounts, billing and dashboard where needed","Weekly working link, not screenshots","Two revision rounds in scope","14 days of defect fixes after launch"] },
  { name:"Care retainer", price:"$250/mo", note:"After launch, pause or cancel monthly", includes:["Up to 8 requests a month","Small fixes and improvements","Replies within minutes to one hour","Pause or cancel at month end"] },
];

const TYPES = [
  { id:"website", label:"Website", base:350, weeks:3 },
  { id:"saas", label:"SaaS product", base:750, weeks:5 },
  { id:"agent", label:"Automated agent", base:250, weeks:3 },
  { id:"shopify", label:"Shopify store", base:250, weeks:3 },
] as const;

const FAQS = [
  { q:"Are the builds on this page real client work?", a:"No. They are concept builds with simulated data, labelled that way everywhere they appear. I would rather show honest concepts than invent clients, reviews or earnings." },
  { q:"How fast do you reply, and which time zones?", a:"Replies within minutes to one hour, and I am available in all time zones. I am based in Faisalabad, Pakistan, and I work in English and Urdu." },
  { q:"What does the $50 audit cover?", a:"A written review of your site or idea, a fixed scope, a fixed price and a ship date. The $50 is credited in full if we build together, and the review is yours to keep either way." },
  { q:"Why is the estimate a range?", a:"The low end is the base build at the stated starting price. The high end allows for extra pages, integrations or content. Rush adds 40% and shortens the timeline shown. The audit fixes one exact price before work starts." },
  { q:"What does the retainer include, exactly?", a:"Up to 8 requests a month for $250, covering small fixes and improvements after launch. Pause or cancel at month end; unused requests do not roll over." },
  { q:"Who owns the work?", a:"You do, on final payment: code, content and accounts set up in your name. Terms are stated plainly further up this page." },
];

const TERMS = [
  { h:"Payment", p:"Half to start, half on launch. The $50 audit is credited in full against the build price." },
  { h:"Revisions", p:"Two revision rounds inside the agreed scope. New scope is priced in writing before it is built." },
  { h:"Timeline", p:"A ship date is agreed before work starts. Rush work costs 40% more and ships sooner; the estimator shows both." },
  { h:"Ownership", p:"Code, content and accounts are yours on final payment, set up in your name from the start." },
  { h:"After launch", p:"14 days of defect fixes are included. Ongoing changes run on the care retainer, up to 8 requests a month." },
];

function useClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Karachi"}).format(new Date()));
    tick(); const id = setInterval(tick, 30000); return () => clearInterval(id);
  }, []);
  return now;
}

function PreviewBody({ id, head, sub, cta }: { id:string; head:string; sub:string; cta:string }) {
  return (
    <div className={s.previewBody} key={id}>
      <p className={s.previewHead}>{head}</p>
      <p className={s.previewSub}>{sub}</p>
      {id === "saas" && (
        <div className={s.mockBars} aria-hidden="true">
          {[42,68,55,84,63,96].map((h,i)=>(<span key={i} style={{height:`${h}%`}} />))}
        </div>
      )}
      {id === "agent" && (
        <div className={s.mockChat} aria-hidden="true">
          <span className={s.bubbleThem}>Any time Thursday?</span>
          <span className={s.bubbleMe}>Thursday 10:30 or 14:00 are open. Booked: 10:30, confirmation sent.</span>
        </div>
      )}
      {id === "shopify" && (
        <div className={s.mockGrid} aria-hidden="true">
          {[0,1,2].map((i)=>(<span key={i} className={s.mockProduct}><i /><b>$49</b></span>))}
        </div>
      )}
      {id === "website" && (
        <div className={s.mockRows} aria-hidden="true"><span /><span /><span /></div>
      )}
      <span className={s.previewCta}>{cta}</span>
    </div>
  );
}

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const clock = useClock();
  const [preview, setPreview] = useState<(typeof PREVIEWS)[number]["id"]>("website");
  const [device, setDevice] = useState<"desktop"|"phone">("desktop");
  const [openBuild, setOpenBuild] = useState(0);
  const [openService, setOpenService] = useState(0);
  const [openFaq, setOpenFaq] = useState(-1);
  const [typeId, setTypeId] = useState<(typeof TYPES)[number]["id"]>("website");
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", build:"Website", budget:"$250-$750", message:"" });
  const active = PREVIEWS.find((p) => p.id === preview) ?? PREVIEWS[0];

  const est = useMemo(() => {
    const t = TYPES.find((x) => x.id === typeId) ?? TYPES[0];
    const low = Math.round((t.base * (rush ? 1.4 : 1)) / 10) * 10;
    const high = Math.round((low * 1.6) / 10) * 10;
    const weeks = rush ? Math.max(1, Math.ceil(t.weeks * 0.7)) : t.weeks;
    return { t, low, high, weeks };
  }, [typeId, rush]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.fromTo(`.${s.line} span`, { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: "power4.out", stagger: 0.08, delay: 0.05 });
      gsap.fromTo(`.${s.browser}`, { y: 44, opacity: 0, rotateX: 4 }, { y: 0, opacity: 1, rotateX: 0, duration: 1.05, ease: "power3.out", delay: 0.2 });
      gsap.to(`.${s.browser}`, { y: -26, ease: "none", scrollTrigger: { trigger: `.${s.hero}`, start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(`.${s.reveal}`).forEach((el) => {
        gsap.fromTo(el, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%" } });
      });
      gsap.fromTo(`.${s.progress}`, { scaleX: 0 }, { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* mailto still available */ }
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nBuild: ${form.build}\nBudget: ${form.budget}\n\n${form.message}`;
    window.location.href = mail(`Start a project: ${form.build}`, body);
  };

  return (
    <div className={s.page} ref={root}>
      <a className={s.skip} href="#work">Skip to work</a>
      <div className={s.progress} aria-hidden="true" />
      <header className={s.header}>
        <a className={s.brand} href="#top"><span className={s.brandMark} aria-hidden="true">&lt;/&gt;</span>Zulfiqar Ali</a>
        <nav className={s.nav} aria-label="Main">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#packages">Packages</a>
          <a href="#rates">Rates</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <span className={s.avail}><span className={s.dot} aria-hidden="true" />Available now</span>
        <a className={s.btnGhost} href={mail("Message for Zulfiqar Ali")}>Message</a>
        <a className={s.btn} href="#contact">Start a project</a>
      </header>

      <main id="top">
        <section className={s.hero}>
          <div className={s.heroCopy}>
            <p className={s.kicker}>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</p>
            <h1 className={s.h1}>
              <span className={s.line}><span>I build the</span></span>
              <span className={s.line}><span>product, then</span></span>
              <span className={s.line}><span className={s.accent}>ship it live.</span></span>
            </h1>
            <p className={s.lede}>One web developer from first scope to launch day. Fixed price, a working link in the first week, and the person who scopes it is the person who ships it. Try the tabs: this is the work, in the browser, where it belongs.</p>
            <p className={s.priceLine}>Websites from $350 · SaaS from $750 · Agents and Shopify from $250 · Audit $50, credited</p>
            <div className={s.actions}>
              <a className={s.btnBig} href="#contact">Start a project</a>
              <a className={s.btnGhostBig} href="#work">See the builds</a>
            </div>
          </div>

          <div className={s.browserWrap}>
            <div className={`${s.browser} ${device === "phone" ? s.browserPhone : ""}`}>
              <div className={s.chromeBar}>
                <span className={s.chromeDots} aria-hidden="true"><i /><i /><i /></span>
                <span className={s.urlBar}><span className={s.lock} aria-hidden="true" />{active.url}</span>
                <span className={s.deviceToggle} role="group" aria-label="Preview size">
                  <button type="button" aria-pressed={device === "desktop"} className={device === "desktop" ? s.deviceOn : ""} onClick={() => setDevice("desktop")}>Desktop</button>
                  <button type="button" aria-pressed={device === "phone"} className={device === "phone" ? s.deviceOn : ""} onClick={() => setDevice("phone")}>Phone</button>
                </span>
              </div>
              <div className={s.tabBar} role="tablist" aria-label="Build types">
                {PREVIEWS.map((p) => (
                  <button key={p.id} type="button" role="tab" aria-selected={preview === p.id}
                    className={`${s.tab} ${preview === p.id ? s.tabOn : ""}`}
                    onClick={() => setPreview(p.id)}>{p.tab}</button>
                ))}
              </div>
              <PreviewBody id={active.id} head={active.head} sub={active.sub} cta={active.cta} />
              <div className={s.statusBar}>
                <span><span className={s.dot} aria-hidden="true" />Live preview</span>
                <span>{active.tab} · {active.price} · {active.time}</span>
              </div>
            </div>
            <p className={s.browserNote}>Concept preview with simulated data. Your build gets a real working link in the first week.</p>
          </div>

          <dl className={s.strip}>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Languages</dt><dd>English and Urdu</dd></div>
            <div><dt>Time zone</dt><dd>Pakistan time, UTC+5{clock ? ` · ${clock}` : ""}</dd></div>
            <div><dt>Availability</dt><dd>Available in all time zones</dd></div>
            <div><dt>Replies</dt><dd>Within minutes to one hour</dd></div>
            <div><dt>Projects</dt><dd>From $250</dd></div>
          </dl>
        </section>

        <section className={s.section} id="work">
          <div className={s.secHead}>
            <h2 className={s.h2}>Selected builds</h2>
            <p>Six concept builds, each with the problem, the call, the role and the price. Open one to read it. Every build is labelled honestly: concept build, simulated data.</p>
          </div>
          <div className={s.builds}>
            {BUILDS.map((b, i) => (
              <article key={b.name} className={`${s.build} ${s.reveal}`}>
                <button type="button" className={s.buildHead} aria-expanded={openBuild === i}
                  onClick={() => setOpenBuild(openBuild === i ? -1 : i)}>
                  <span className={s.buildName}>{b.name}</span>
                  <span className={s.kindPill}>{b.kind}</span>
                  <span className={s.buildMeta}>{b.weeks} · {b.price}</span>
                  <span className={s.plus} aria-hidden="true">{openBuild === i ? "–" : "+"}</span>
                </button>
                <div className={`${s.expand} ${openBuild === i ? s.open : ""}`}>
                  <div className={s.expandInner}>
                    <p className={s.stamp}>Concept build · simulated data</p>
                    <div className={s.cols}>
                      <div><h3>The problem</h3><p>{b.problem}</p></div>
                      <div><h3>The call</h3><p>{b.call}</p></div>
                      <div><h3>Role and parts</h3><p>{b.role}</p>
                        <ul className={s.tags}>{b.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={s.section} id="services">
          <div className={s.secHead}>
            <h2 className={s.h2}>What I build</h2>
            <p>Four services, stated with what is included, how long it takes, and the starting price, before you ever send a message.</p>
          </div>
          <div className={s.services}>
            {SERVICES.map((sv, i) => (
              <article key={sv.name} className={`${s.service} ${s.reveal}`}>
                <button type="button" className={s.serviceHead} aria-expanded={openService === i}
                  onClick={() => setOpenService(openService === i ? -1 : i)}>
                  <span className={s.serviceName}>{sv.name}</span>
                  <span className={s.serviceMeta}>{sv.time} · {sv.rate}</span>
                  <span className={s.plus} aria-hidden="true">{openService === i ? "–" : "+"}</span>
                </button>
                <div className={`${s.expand} ${openService === i ? s.open : ""}`}>
                  <div className={s.serviceInner}>
                    <p>{sv.detail}</p>
                    <p className={s.includes}>Included: {sv.includes}</p>
                    <a className={s.textLink} href="#contact">Start a project: {sv.name}</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <ol className={s.process}>
            <li className={s.reveal}><strong>Scope</strong><span>Fixed scope, price and ship date in writing, from the $50 audit.</span></li>
            <li className={s.reveal}><strong>Build</strong><span>A working link in the first week, updated as it grows.</span></li>
            <li className={s.reveal}><strong>Check</strong><span>Phone and desktop, payment paths, forms and speed, tested before launch.</span></li>
            <li className={s.reveal}><strong>Ship</strong><span>Launch on the date agreed, 14 days of defect fixes included.</span></li>
          </ol>
        </section>

        <section className={`${s.section} ${s.dark}`} id="packages">
          <div className={s.secHead}>
            <h2 className={s.h2}>Packages, priced plainly</h2>
            <p>Starting prices with limits stated. The audit fixes one exact price before any build starts.</p>
          </div>
          <div className={s.packages}>
            {PACKAGES.map((p) => (
              <article key={p.name} className={`${s.package} ${s.reveal}`}>
                <h3>{p.name}</h3>
                <p className={s.pkgPrice}>{p.price}</p>
                <p className={s.pkgNote}>{p.note}</p>
                <ul>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                <a className={s.btn} href="#contact">Start a project</a>
              </article>
            ))}
          </div>
        </section>

        <section className={s.section} id="rates">
          <div className={s.secHead}>
            <h2 className={s.h2}>Price your build</h2>
            <p>The low end is the base build. The high end allows extra pages, integrations or content. Rush adds 40% and shortens the timeline. No payment on this page.</p>
          </div>
          <div className={s.estimator}>
            <div className={s.estControls}>
              <div className={s.chips} role="group" aria-label="Build type">
                {TYPES.map((t) => (
                  <button key={t.id} type="button" aria-pressed={typeId === t.id}
                    className={`${s.chip} ${typeId === t.id ? s.chipOn : ""}`}
                    onClick={() => setTypeId(t.id)}>{t.label}</button>
                ))}
              </div>
              <label className={s.toggle}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush: +40%, ships sooner</label>
              <label className={s.toggle}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Add care retainer, $250/mo, up to 8 requests</label>
            </div>
            <div className={s.estOut} aria-live="polite">
              <span className={s.estLabel}>{est.t.label}{rush ? ", rush" : ""}</span>
              <strong>${est.low.toLocaleString()}–${est.high.toLocaleString()}{retainer ? " + $250/mo" : ""}</strong>
              <span>About {est.weeks} week{est.weeks === 1 ? "" : "s"} to launch. Audit $50 credited if we build.</span>
              <a className={s.btnBig} href={mail(`Start a project: ${est.t.label}`,
                `Build: ${est.t.label}\nEstimate: $${est.low}-$${est.high}${retainer ? " + $250/mo retainer" : ""}\nRush: ${rush ? "yes" : "no"}\nTimeline: about ${est.weeks} weeks\n\nAbout my project:\n`)}>Start a project with this scope</a>
            </div>
          </div>
        </section>

        <section className={s.section} id="proof">
          <div className={s.secHead}>
            <h2 className={s.h2}>Proof, without inventing any</h2>
            <p>No client logos, reviews or earnings are stated on this page, because none are being stated. What you can check before paying anything:</p>
          </div>
          <ul className={s.proof}>
            <li className={s.reveal}><strong>Fixed scope first.</strong> Price and ship date in writing from the audit, before the build.</li>
            <li className={s.reveal}><strong>A working link in week one.</strong> You watch the real product grow, not screenshots.</li>
            <li className={s.reveal}><strong>Honest labels.</strong> Concept builds say simulated data, everywhere they appear.</li>
            <li className={s.reveal}><strong>One person.</strong> The builder who scopes it answers your messages, within minutes to one hour.</li>
          </ul>
        </section>

        <section className={s.section} id="about">
          <div className={s.secHead}>
            <h2 className={s.h2}>About the builder</h2>
            <p>One web developer, no handoffs. The same details top freelancers put on their profiles, nothing added and nothing hidden.</p>
          </div>
          <dl className={s.profile}>
            <div><dt>Name</dt><dd>Zulfiqar Ali</dd></div>
            <div><dt>Title</dt><dd>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</dd></div>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Languages</dt><dd>English and Urdu</dd></div>
            <div><dt>Time zone</dt><dd>Pakistan time, UTC+5{clock ? ` · ${clock} now` : ""}</dd></div>
            <div><dt>Availability</dt><dd>Available in all time zones</dd></div>
            <div><dt>Replies</dt><dd>Within minutes to one hour</dd></div>
            <div><dt>Projects</dt><dd>From $250 · audit $50, credited</dd></div>
            <div><dt>Tools</dt><dd>Next.js, TypeScript, Shopify, GSAP</dd></div>
          </dl>
        </section>

        <section className={s.section} id="terms">
          <div className={s.secHead}><h2 className={s.h2}>Terms, in plain words</h2></div>
          <div className={s.terms}>
            {TERMS.map((t) => (<article key={t.h} className={s.reveal}><h3>{t.h}</h3><p>{t.p}</p></article>))}
          </div>
        </section>

        <section className={s.section} id="faq">
          <div className={s.secHead}><h2 className={s.h2}>Questions</h2></div>
          <div className={s.faqs}>
            {FAQS.map((f, i) => (
              <article key={f.q} className={s.faq}>
                <button type="button" className={s.faqHead} aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                  <span>{f.q}</span><span className={s.plus} aria-hidden="true">{openFaq === i ? "–" : "+"}</span>
                </button>
                <div className={`${s.expand} ${openFaq === i ? s.open : ""}`}>
                  <div className={s.faqInner}><p>{f.a}</p></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${s.section} ${s.contact}`} id="contact">
          <div className={s.secHead}>
            <h2 className={s.h2}>Start a project</h2>
            <p>Tell me what you are building. The form opens a prefilled email; nothing is paid or submitted on this page. Replies within minutes to one hour, in all time zones.</p>
          </div>
          <form className={s.form} onSubmit={submitForm}>
            <label>Your name<input required value={form.name} onChange={(e) => setForm({...form, name:e.target.value})} autoComplete="name" /></label>
            <label>Your email<input required type="email" value={form.email} onChange={(e) => setForm({...form, email:e.target.value})} autoComplete="email" /></label>
            <label>Build type
              <select value={form.build} onChange={(e) => setForm({...form, build:e.target.value})}>
                <option>Website</option><option>SaaS product</option><option>Automated agent</option>
                <option>Shopify store</option><option>Audit first</option><option>Not sure yet</option>
              </select>
            </label>
            <label>Budget
              <select value={form.budget} onChange={(e) => setForm({...form, budget:e.target.value})}>
                <option>$50 audit first</option><option>$250-$750</option><option>$750-$2,000</option><option>$2,000+</option>
              </select>
            </label>
            <label className={s.wide}>About the project
              <textarea required rows={5} value={form.message} onChange={(e) => setForm({...form, message:e.target.value})}
                placeholder="What it is, who it is for, and when you need it live." />
            </label>
            <div className={s.formActions}>
              <button type="submit" className={s.btnBig}>Start a project</button>
              <a className={s.btnGhostBig} href={mail("Message for Zulfiqar Ali")}>Message instead</a>
              <button type="button" className={s.btnGhostBig} onClick={copyEmail}>{copied ? "Email copied" : "Copy email"}</button>
            </div>
            <p className={s.formNote}>{EMAIL} · Faisalabad, Pakistan · English and Urdu</p>
          </form>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footTop}>
          <span className={s.brand}><span className={s.brandMark} aria-hidden="true">&lt;/&gt;</span>Zulfiqar Ali · Faisalabad, Pakistan</span>
          <span>Available in all time zones · replies within minutes to one hour</span>
          <span className={s.footLinks}>
            <a href="#work">Work</a><a href="#packages">Packages</a><a href="#contact">Start a project</a>
            <button type="button" className={s.copyBtn} onClick={copyEmail}>{copied ? "Copied" : "Copy email"}</button>
          </span>
        </div>
        <p className={s.colophon}>Version 41 · Concept builds on this page use simulated data and are labelled as such. No client logos, reviews or earnings are stated.</p>
      </footer>
    </div>
  );
}
