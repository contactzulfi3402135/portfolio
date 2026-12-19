"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";
const mail = (subject: string, body = "") =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

type Build = { name:string; kind:string; alt:string; x:number; y:number; problem:string; call:string; role:string; tags:string[]; weeks:string; price:string };
const BUILDS: Build[] = [
  { name:"Booking Agent", kind:"Automated agent", alt:"1,240 m", x:14, y:78, problem:"A clinic takes bookings by phone all day and still double-books the same chair.", call:"One agent that checks the real calendar first, offers only open times, and writes the booking back with a confirmation.", role:"Design and build", tags:["Calendar","Confirmations","Handoff to staff"], weeks:"2–3 weeks", price:"from $250" },
  { name:"SaaS Client Portal", kind:"SaaS product", alt:"2,180 m", x:30, y:62, problem:"Clients chase invoices and files over email because there is no single place to look.", call:"Accounts, plans, billing and files in one portal, with the admin view the owner actually needs.", role:"Design and build", tags:["Accounts","Billing","Dashboard"], weeks:"3–5 weeks", price:"from $750" },
  { name:"Shopify Storefront", kind:"Shopify store", alt:"2,960 m", x:46, y:50, problem:"A good product buried in a slow theme, with a checkout nobody finishes on a phone.", call:"A fast storefront built around the product, clear variants, and a short path to payment.", role:"Design and build", tags:["Storefront","Cart","Checkout"], weeks:"2–3 weeks", price:"from $250" },
  { name:"B2B SaaS Website", kind:"Website", alt:"3,640 m", x:60, y:40, problem:"A strong tool explained in feature lists that a busy buyer never finishes reading.", call:"One point per screen, product shown working, pricing stated plainly, one action repeated.", role:"Design and build", tags:["Marketing site","Pricing","Demo path"], weeks:"2–3 weeks", price:"from $350" },
  { name:"Support Agent", kind:"Automated agent", alt:"4,210 m", x:73, y:30, problem:"The same twenty questions answered by hand, and wrong answers when staff guess.", call:"Answers drawn only from the client's own documents, with sources shown and a clean handoff when unsure.", role:"Design and build", tags:["Documents","Citations","Handoff"], weeks:"2–4 weeks", price:"from $250" },
  { name:"Ops Dashboard", kind:"SaaS product", alt:"4,884 m", x:86, y:18, problem:"Work spread across five tools, so nobody can see what is late until a client complains.", call:"One board for jobs, approvals and alerts, fed by the tools already in use.", role:"Design and build", tags:["Workflows","Approvals","Alerts"], weeks:"3–5 weeks", price:"from $750" },
];

const SERVICES = [
  { name:"Websites", includes:"Design, build, copy structure, contact path, launch checks", time:"2–3 weeks", rate:"from $350" },
  { name:"SaaS products", includes:"Accounts, billing, dashboard, admin, launch checks", time:"3–5 weeks", rate:"from $750" },
  { name:"Automated agents", includes:"Booking or support flow, document grounding, staff handoff", time:"2–4 weeks", rate:"from $250" },
  { name:"Shopify stores", includes:"Storefront, product setup, cart, checkout, launch checks", time:"2–3 weeks", rate:"from $250" },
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
  { q:"Why is the estimate a range?", a:"The low end is the base build at the stated starting price. The high end allows for extra pages, integrations or content. Rush adds 40% and shortens the timeline. The audit fixes one exact price before work starts." },
  { q:"Who owns the work?", a:"You do, on final payment — code, content and accounts set up in your name. Terms are stated plainly further up this page." },
];

function useClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Karachi"}).format(new Date()));
    tick(); const id = setInterval(tick, 30000); return () => clearInterval(id);
  }, []);
  return now;
}

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const clock = useClock();
  const [pin, setPin] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const [faq, setFaq] = useState<number | null>(0);
  const [type, setType] = useState<(typeof TYPES)[number]>(TYPES[0]);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", kind:"Website", budget:"$350–$750", message:"" });

  const estimate = useMemo(() => {
    const mult = rush ? 1.4 : 1;
    const low = Math.round(type.base * mult / 10) * 10;
    const high = Math.round(type.base * 1.6 * mult / 10) * 10;
    const weeks = rush ? Math.max(1, Math.ceil(type.weeks * 0.7)) : type.weeks;
    return { low, high, weeks };
  }, [type, rush]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.from(`.${s.line} span`, { yPercent: 115, duration: 1.1, stagger: 0.12, ease: "power4.out", delay: 0.15 });
      gsap.from(`.${s.heroMeta}`, { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", delay: 0.7 });
      const route = root.current?.querySelector<SVGPathElement>(`.${s.routePath}`);
      if (route && typeof route.getTotalLength === "function") {
        const len = route.getTotalLength();
        gsap.fromTo(route, { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", delay: 0.4,
            onComplete: () => { route.style.strokeDasharray = "7 7"; route.style.strokeDashoffset = "0"; } });
      }
      gsap.to(`.${s.contours}`, { yPercent: -6, ease: "none",
        scrollTrigger: { trigger: `.${s.hero}`, start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>(`.${s.reveal}`).forEach((el) => {
        gsap.from(el, { opacity: 0, y: 44, duration: 0.95, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" } });
      });
      gsap.utils.toArray<HTMLElement>(`.${s.clip}`).forEach((el) => {
        gsap.from(el, { clipPath: "inset(0 0 100% 0)", duration: 1.1, ease: "power4.inOut",
          scrollTrigger: { trigger: el, start: "top 84%" } });
      });
      gsap.utils.toArray<HTMLElement>(`.${s.count}`).forEach((el) => {
        const end = Number(el.dataset.end || 0);
        const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 1.6, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%" },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); } });
      });
      gsap.to(`.${s.progress}`, { scaleY: 1, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.3 } });
      gsap.to(`.${s.footName}`, { xPercent: -4, ease: "none",
        scrollTrigger: { trigger: `.${s.footer}`, start: "top bottom", end: "bottom bottom", scrub: true } });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    const body = `Name: ${form.name}\nEmail: ${form.email}\nBuild: ${form.kind}\nBudget: ${form.budget}\n\n${form.message}`;
    window.location.href = mail(`Start a project — ${form.kind}`, body);
  };

  const active = BUILDS[pin];

  return (
    <div ref={root} className={s.page}>
      <a className={s.skip} href="#work">Skip to work</a>
      <div className={s.progress} aria-hidden="true" />
      <header className={s.header}>
        <a className={s.brand} href="#top" aria-label="Zulfiqar Ali, home"><span className={s.mark}>ZA</span><span className={s.brandText}>Zulfiqar Ali</span></a>
        <nav className={s.nav} aria-label="Sections">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#packages">Packages</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <div className={s.headActions}>
          <span className={s.avail}><span className={s.dot} />Available now{clock ? ` · Faisalabad ${clock} PKT` : ""}</span>
          <a className={s.btnGhost} href={mail("Message for Zulfiqar Ali")}>Message</a>
          <a className={s.btn} href="#contact">Start a project</a>
        </div>
      </header>

      <main id="top">
        <section className={s.hero}>
          <div className={s.heroGrid}>
            <div className={s.heroCopy}>
              <p className={s.kicker}>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</p>
              <h1 className={s.h1}>
                <span className={s.line}><span>Your product,</span></span>
                <span className={s.line}><span>taken to <em>the top.</em></span></span>
              </h1>
              <p className={s.lede}>One builder, a fixed scope, and a ship date agreed before work starts. You talk to the person doing the work — replies within minutes to one hour, in all time zones.</p>
              <div className={s.ctaRow}>
                <a className={s.btnBig} href="#contact">Start a project</a>
                <a className={s.btnGhostBig} href="#work">See the builds</a>
              </div>
              <p className={s.priceLine}>Websites from $350 · SaaS from $750 · Agents and Shopify from $250 · Audit $50, credited</p>
              <dl className={s.heroMeta}>
                <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
                <div><dt>Languages</dt><dd>English and Urdu</dd></div>
                <div><dt>Time zone</dt><dd>Pakistan time, UTC+5{clock ? ` · ${clock}` : ""}</dd></div>
                <div><dt>Replies</dt><dd>Within minutes to one hour</dd></div>
                <div><dt>Availability</dt><dd>All time zones</dd></div>
                <div><dt>Projects</dt><dd>From $250</dd></div>
              </dl>
            </div>

            <div className={s.mapWrap}>
              <div className={s.map} role="group" aria-label="Route map of six concept builds. Choose a waypoint.">
                <svg className={s.contours} viewBox="0 0 600 520" preserveAspectRatio="none" aria-hidden="true">
                  <g fill="none" stroke="#c9b99b" strokeWidth="1.6">
                    <ellipse cx="470" cy="120" rx="330" ry="215"/><ellipse cx="470" cy="120" rx="265" ry="170"/>
                    <ellipse cx="470" cy="120" rx="200" ry="128"/><ellipse cx="470" cy="120" rx="140" ry="88"/>
                    <ellipse cx="470" cy="120" rx="84" ry="52"/><ellipse cx="470" cy="120" rx="36" ry="22"/>
                    <ellipse cx="90" cy="470" rx="190" ry="110"/><ellipse cx="90" cy="470" rx="120" ry="68"/>
                  </g>
                  <path className={s.routePath} d="M84 406 C150 370 150 330 180 322 S250 272 276 260 S340 216 360 208 S420 164 438 156 S500 104 516 94" fill="none" stroke="#c73e1d" strokeWidth="3.5" strokeLinecap="round"/>
                </svg>
                {BUILDS.map((b, i) => (
                  <button key={b.name} type="button" className={`${s.pin} ${pin === i ? s.pinOn : ""}`}
                    style={{ left: `${b.x}%`, top: `${b.y}%` }} aria-pressed={pin === i}
                    aria-label={`${b.name}, ${b.kind}, ${b.price}`} onClick={() => setPin(i)}>
                    <span>{i + 1}</span>
                  </button>
                ))}
                <span className={s.summit} aria-hidden="true">▲ Launch</span>
                <span className={s.baseCamp} aria-hidden="true">Base camp · Faisalabad</span>
              </div>
              <div className={s.mapCard} aria-live="polite">
                <div>
                  <p className={s.mapKind}>{active.kind} · {active.alt}</p>
                  <h2>{active.name}</h2>
                  <p>{active.call}</p>
                </div>
                <div className={s.mapFacts}>
                  <span>{active.price}</span><span>{active.weeks}</span>
                  <span className={s.stamp}>Concept build · simulated data</span>
                </div>
              </div>
            </div>
          </div>
          <div className={s.stats}>
            <div><strong><span className={s.count} data-end="6">6</span></strong><span>concept builds, honestly labelled</span></div>
            <div><strong>$<span className={s.count} data-end="50">50</span></strong><span>audit, credited in full</span></div>
            <div><strong><span className={s.count} data-end="1">1</span> hr</strong><span>longest wait for a reply</span></div>
            <div><strong><span className={s.count} data-end="14">14</span> days</strong><span>of defect fixes after launch</span></div>
          </div>
        </section>

        <section id="work" className={s.section}>
          <div className={`${s.secHead} ${s.reveal}`}>
            <p className={s.secTag}>The route</p>
            <h2>Six waypoints, opened one at a time.</h2>
            <p>Every build here is a concept with simulated data. No invented clients, reviews or earnings — the thinking is the proof.</p>
          </div>
          <div className={s.workList}>
            {BUILDS.map((b, i) => (
              <article key={b.name} className={`${s.workRow} ${s.reveal}`}>
                <button type="button" className={s.workHead} aria-expanded={open === i}
                  onClick={() => { setOpen(open === i ? null : i); setPin(i); }}>
                  <span className={s.alt}>{b.alt}</span>
                  <span className={s.workName}>{b.name}</span>
                  <span className={s.workKind}>{b.kind}</span>
                  <span className={s.workPrice}>{b.price}</span>
                  <span className={s.plus} aria-hidden="true">{open === i ? "−" : "+"}</span>
                </button>
                <div className={`${s.workBody} ${open === i ? s.workOpen : ""}`}>
                  <div className={s.workInner}>
                    <div><h3>The problem</h3><p>{b.problem}</p></div>
                    <div><h3>The call</h3><p>{b.call}</p></div>
                    <div>
                      <h3>Role and parts</h3><p>{b.role}</p>
                      <ul className={s.tags}>{b.tags.map(t => <li key={t}>{t}</li>)}</ul>
                      <p className={s.workMeta}>{b.weeks} · {b.price}</p>
                      <span className={s.stamp}>Concept build · simulated data</span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={`${s.proof} ${s.clip}`}>
          <div className={s.proofInner}>
            <h2>Proof, without inventing any.</h2>
            <div className={s.proofGrid}>
              <div><h3>Fixed scope first</h3><p>Price and ship date agreed in writing before work starts. No open-ended billing.</p></div>
              <div><h3>A working link in week one</h3><p>You watch the real thing take shape, not screenshots of promises.</p></div>
              <div><h3>Honest labels</h3><p>Concept builds say so. Simulated data says so. Nothing here is dressed up as client work.</p></div>
              <div><h3>One person, start to finish</h3><p>The builder answers your messages — within minutes to one hour, in all time zones.</p></div>
            </div>
          </div>
        </section>

        <section id="services" className={s.section}>
          <div className={`${s.secHead} ${s.reveal}`}>
            <p className={s.secTag}>What I build</p>
            <h2>Four services. Prices stated.</h2>
          </div>
          <div className={s.serviceList}>
            {SERVICES.map(sv => (
              <div key={sv.name} className={`${s.serviceRow} ${s.reveal}`}>
                <h3>{sv.name}</h3><p>{sv.includes}</p><span>{sv.time}</span><strong>{sv.rate}</strong>
                <a href={mail(`Start a project — ${sv.name}`)}>Start a project</a>
              </div>
            ))}
          </div>
        </section>

        <section id="packages" className={s.section}>
          <div className={`${s.secHead} ${s.reveal}`}>
            <p className={s.secTag}>Packages</p>
            <h2>Know the cost before you write.</h2>
          </div>
          <div className={s.packGrid}>
            {PACKAGES.map(p => (
              <article key={p.name} className={`${s.pack} ${s.reveal}`}>
                <h3>{p.name}</h3><p className={s.packPrice}>{p.price}</p><p className={s.packNote}>{p.note}</p>
                <ul>{p.includes.map(x => <li key={x}>{x}</li>)}</ul>
                <a className={s.btn} href={mail(`Start a project — ${p.name}`)}>Start a project</a>
              </article>
            ))}
          </div>

          <div className={`${s.estimator} ${s.reveal}`}>
            <div>
              <h3>Price your build</h3>
              <p>The low end is the base build. The high end allows for extra pages, integrations or content. Rush adds 40% and shortens the timeline. The $50 audit fixes one exact price.</p>
              <div className={s.chips} role="group" aria-label="Build type">
                {TYPES.map(t => (
                  <button key={t.id} type="button" aria-pressed={type.id === t.id}
                    className={type.id === t.id ? s.chipOn : s.chip} onClick={() => setType(t)}>{t.label}</button>
                ))}
              </div>
              <label className={s.toggle}><input type="checkbox" checked={rush} onChange={e => setRush(e.target.checked)} /> Rush — 40% more, faster delivery</label>
              <label className={s.toggle}><input type="checkbox" checked={retainer} onChange={e => setRetainer(e.target.checked)} /> Add care retainer — $250/mo, up to 8 requests</label>
            </div>
            <div className={s.estOut} aria-live="polite">
              <p className={s.estRange}>${estimate.low.toLocaleString()}–${estimate.high.toLocaleString()}{retainer ? " + $250/mo" : ""}</p>
              <p>About {estimate.weeks} {estimate.weeks === 1 ? "week" : "weeks"} to launch{rush ? " on the rush route" : ""}. No payment on this page.</p>
              <a className={s.btnBig} href={mail(`Start a project — ${type.label}`,
                `Build: ${type.label}\nEstimate: $${estimate.low}–$${estimate.high}${retainer ? " + $250/mo retainer" : ""}\nRush: ${rush ? "yes" : "no"}\nTimeline: about ${estimate.weeks} weeks\n\nMy project:`)}>
                Start a project with this scope</a>
            </div>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.secHead} ${s.reveal}`}>
            <p className={s.secTag}>The climb</p>
            <h2>Four stages, no surprises.</h2>
          </div>
          <ol className={s.process}>
            <li className={s.reveal}><span>Base camp</span><h3>Scope</h3><p>The audit fixes the outcome, the price and the ship date in writing.</p></li>
            <li className={s.reveal}><span>Ascent</span><h3>Build</h3><p>A working link in the first week, updated as the build climbs.</p></li>
            <li className={s.reveal}><span>High camp</span><h3>Check</h3><p>Two revision rounds in scope, tested on phone and desktop before launch.</p></li>
            <li className={s.reveal}><span>Summit</span><h3>Ship</h3><p>Launched on the agreed date, with 14 days of defect fixes after.</p></li>
          </ol>
        </section>

        <section id="about" className={s.section}>
          <div className={`${s.secHead} ${s.reveal}`}>
            <p className={s.secTag}>The builder</p>
            <h2>One builder. No handoffs.</h2>
            <p>I am Zulfiqar Ali, a full-stack product builder in Faisalabad, Pakistan. Websites first, then SaaS products, automated agents and Shopify stores — designed and built by the same person you message.</p>
          </div>
          <dl className={`${s.profile} ${s.reveal}`}>
            <div><dt>Title</dt><dd>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</dd></div>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Languages</dt><dd>English and Urdu</dd></div>
            <div><dt>Time zone</dt><dd>Pakistan time, UTC+5{clock ? ` · ${clock} now` : ""}</dd></div>
            <div><dt>Availability</dt><dd>All time zones</dd></div>
            <div><dt>Replies</dt><dd>Within minutes to one hour</dd></div>
            <div><dt>Projects</dt><dd>From $250 · audit $50, credited</dd></div>
            <div><dt>Tools</dt><dd>Next.js, TypeScript, Shopify, GSAP</dd></div>
          </dl>
        </section>

        <section className={s.section}>
          <div className={`${s.secHead} ${s.reveal}`}>
            <p className={s.secTag}>Terms, in plain words</p>
            <h2>Before you ask, here it is.</h2>
          </div>
          <div className={`${s.terms} ${s.reveal}`}>
            <div><h3>Payment</h3><p>Agreed in the fixed scope before work starts. No payment is taken on this page.</p></div>
            <div><h3>Revisions</h3><p>Two revision rounds are included in every build scope. Extra rounds are priced before they happen.</p></div>
            <div><h3>Timeline</h3><p>A ship date is agreed up front. Rush shortens it for 40% more, stated in the estimate.</p></div>
            <div><h3>Ownership</h3><p>Code, content and accounts are yours on final payment, set up in your name.</p></div>
            <div><h3>After launch</h3><p>14 days of defect fixes included. After that, the care retainer covers up to 8 requests a month, pause or cancel monthly.</p></div>
          </div>
        </section>

        <section className={s.section}>
          <div className={`${s.secHead} ${s.reveal}`}>
            <p className={s.secTag}>Questions</p>
            <h2>Asked often, answered plainly.</h2>
          </div>
          <div className={s.faqList}>
            {FAQS.map((f, i) => (
              <div key={f.q} className={s.faq}>
                <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? null : i)}>
                  <span>{f.q}</span><span aria-hidden="true">{faq === i ? "−" : "+"}</span>
                </button>
                <div className={`${s.faqBody} ${faq === i ? s.faqOpen : ""}`}><p>{f.a}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className={`${s.contact} ${s.clip}`}>
          <div className={s.contactInner}>
            <div>
              <p className={s.secTagLight}>Summit</p>
              <h2>Tell me what you are building.</h2>
              <p>Replies within minutes to one hour, in all time zones. The form opens a prefilled email — nothing is sent until you press send.</p>
              <div className={s.contactBtns}>
                <a className={s.btnLight} href={mail("Message for Zulfiqar Ali")}>Message</a>
                <button type="button" className={s.btnOutlineLight} onClick={copyEmail}>{copied ? "Email copied" : "Copy email"}</button>
              </div>
              <p className={s.emailLine}>{EMAIL}</p>
            </div>
            <form className={s.form} onSubmit={submitForm}>
              <label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} autoComplete="name" /></label>
              <label>Your email<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} autoComplete="email" /></label>
              <label>Build type
                <select value={form.kind} onChange={e => setForm({...form, kind:e.target.value})}>
                  <option>Website</option><option>SaaS product</option><option>Automated agent</option><option>Shopify store</option><option>Audit first</option>
                </select>
              </label>
              <label>Budget
                <select value={form.budget} onChange={e => setForm({...form, budget:e.target.value})}>
                  <option>$50 audit</option><option>$250–$350</option><option>$350–$750</option><option>$750+</option>
                </select>
              </label>
              <label className={s.formWide}>Your project<textarea required rows={4} value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="What should it do, and who is it for?" /></label>
              <button type="submit" className={s.btnBig}>Start a project</button>
            </form>
          </div>
        </section>
      </main>

      <footer className={s.footer}>
        <div className={s.footTop}>
          <span className={s.mark}>ZA</span>
          <nav aria-label="Footer"><a href="#work">Work</a><a href="#packages">Packages</a><a href="#about">About</a><a href="#contact">Contact</a><a href="#top">Back to top</a></nav>
          <div className={s.footBtns}>
            <a className={s.btnGhost} href={mail("Message for Zulfiqar Ali")}>Message</a>
            <a className={s.btn} href="#contact">Start a project</a>
          </div>
        </div>
        <p className={s.footName} aria-hidden="true">ZULFIQAR ALI</p>
        <p className={s.colophon}>Version 39 — Zulfiqar Ali, Faisalabad, Pakistan. Concept builds use simulated data. No client logos, reviews or earnings are stated on this page.</p>
      </footer>
    </div>
  );
}
