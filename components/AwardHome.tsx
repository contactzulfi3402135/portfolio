"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

type Build = {
  name: string;
  kind: string;
  day: number;
  problem: string;
  call: string;
  role: string;
  tags: string[];
  weeks: string;
  price: string;
};

const BUILDS: Build[] = [
  {
    name: "Booking Agent",
    kind: "Automated agent",
    day: 7,
    problem: "A clinic takes bookings by phone, so after-hours callers go to whoever answers first.",
    call: "The agent offers real open slots, confirms by message, and writes every booking to a log the owner can check.",
    role: "Design and build",
    tags: ["Next.js", "TypeScript", "Calendar sync"],
    weeks: "1–2 weeks",
    price: "from $250",
  },
  {
    name: "Shopify Storefront",
    kind: "Shopify store",
    day: 9,
    problem: "A good product buried in a default theme, with filters shoppers give up on.",
    call: "A storefront built around the product photography, with fast filtering, quick view, and a cart that stays out of the way.",
    role: "Design and build",
    tags: ["Shopify", "Liquid", "Conversion copy"],
    weeks: "1–2 weeks",
    price: "from $250",
  },
  {
    name: "SaaS Client Portal",
    kind: "SaaS product",
    day: 12,
    problem: "Clients ask for invoices and status by email because there is nowhere to look.",
    call: "One signed-in home for plans, invoices, and progress, with checkout and CSV export built in from day one.",
    role: "Product, design, build",
    tags: ["Next.js", "Payments", "Dashboards"],
    weeks: "3–5 weeks",
    price: "from $750",
  },
  {
    name: "B2B SaaS Site",
    kind: "Website",
    day: 14,
    problem: "A capable tool described in feature lists nobody finishes reading.",
    call: "The page leads with the job the buyer hires it for, then shows the product working instead of describing it.",
    role: "Copy, design, build",
    tags: ["Next.js", "TypeScript", "Motion"],
    weeks: "2–3 weeks",
    price: "from $350",
  },
  {
    name: "Support Agent",
    kind: "Automated agent",
    day: 19,
    problem: "The same twenty questions eat the support inbox every single day.",
    call: "Answers come only from the client's own documents, with the source shown, and a human takes over the moment it is unsure.",
    role: "Design and build",
    tags: ["Retrieval", "Citations", "Handoff"],
    weeks: "1–2 weeks",
    price: "from $250",
  },
  {
    name: "Ops Dashboard",
    kind: "SaaS product",
    day: 21,
    problem: "Orders, approvals, and alerts scattered across four tools and a group chat.",
    call: "One board with live counts, an activity log, and approvals that take one tap instead of a thread.",
    role: "Product, design, build",
    tags: ["Dashboards", "Automation", "Integrations"],
    weeks: "3–5 weeks",
    price: "from $750",
  },
];

const SERVICES = [
  {
    name: "Automated agents",
    includes: "Booking, support, or lead handling wired into your tools, with a log you can audit and a human handoff.",
    duration: "1–2 weeks",
    rate: "from $250",
  },
  {
    name: "Shopify stores",
    includes: "Storefront design and build, product pages, filtering, cart, and checkout set up ready to sell.",
    duration: "1–2 weeks",
    rate: "from $250",
  },
  {
    name: "Websites",
    includes: "A site written and built around one clear offer, fast on phones, easy for you to update.",
    duration: "2–3 weeks",
    rate: "from $350",
  },
  {
    name: "SaaS products",
    includes: "Accounts, payments, dashboards, and the core workflow, scoped to the smallest version worth charging for.",
    duration: "3–5 weeks",
    rate: "from $750",
  },
];

const PROCESS = [
  { step: "Scope call", text: "Thirty minutes. We name the product, the date, and the fixed price. You get it in writing the same day." },
  { step: "First build", text: "You see a working version in the first week, not a slide deck. Feedback goes straight into the build." },
  { step: "Tighten", text: "We cut what does not earn its place, polish what remains, and test on real phones and browsers." },
  { step: "Ship", text: "Live on the date agreed, with handover notes and a short recorded walkthrough of how it works." },
];

const PROFILE: [string, string][] = [
  ["Headline", "Product Engineer for SaaS Founders"],
  ["Based in", "Faisalabad, Pakistan"],
  ["Timezone", "PKT, UTC+5 — overlaps Europe's day and the US morning"],
  ["Languages", "English and Urdu"],
  ["Rate", "Founding rates, fixed per build, agreed before work starts"],
  ["Availability", "One build slot, January 2027"],
  ["Response time", "Within one working day"],
  ["Tools", "Next.js, TypeScript, Shopify, payments, automation"],
];

const FAQS = [
  {
    q: "Are the builds on this page real client work?",
    a: "They are concept builds with simulated data, labelled that way everywhere they appear. They show how I think and what I can ship, without dressing up invented clients as proof.",
  },
  {
    q: "What does the $50 audit cover?",
    a: "A written teardown of your current site or product: what is costing you customers, what to fix first, and what a build would cost. The $50 comes off the price if you book the build.",
  },
  {
    q: "How does the January slot work?",
    a: "One build at a time. We agree the scope, price, and ship date before starting, and that date is the one on the calendar. A deposit holds the slot.",
  },
  {
    q: "What if my build does not fit the listed prices?",
    a: "Use the estimator for a range, then email me the scope. You get a fixed number in writing before any work starts, and it does not move afterwards.",
  },
  {
    q: "Do you work across time zones?",
    a: "Yes. Faisalabad time overlaps the European working day and the US morning, so feedback usually lands the same day you send it.",
  },
];

type EstimateKind = "agent" | "shopify" | "website" | "saas";
const ESTIMATES: Record<EstimateKind, { label: string; low: number; high: number; weeks: [number, number] }> = {
  agent: { label: "Automated agent", low: 250, high: 400, weeks: [1, 2] },
  shopify: { label: "Shopify store", low: 250, high: 400, weeks: [1, 2] },
  website: { label: "Website", low: 350, high: 550, weeks: [2, 3] },
  saas: { label: "SaaS product", low: 750, high: 1200, weeks: [3, 5] },
};

const DAY_NOTES: Record<number, { title: string; text: string }> = {
  5: { title: "The slot opens", text: "One build starts here. Scope, price, and ship date are agreed in writing before this day." },
  26: { title: "Audit day", text: "The $50 teardown: what is costing you customers, what to fix first, credited against a build." },
  29: { title: "A ship date, kept", text: "This is the point of the calendar. The date we agree at the start is the date it goes live." },
};

function usePktClock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        }).format(new Date()),
      );
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function AwardHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const clock = usePktClock();
  const [selectedDay, setSelectedDay] = useState(5);
  const [openBuild, setOpenBuild] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [kind, setKind] = useState<EstimateKind>("saas");
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [copied, setCopied] = useState(false);

  const estimate = useMemo(() => {
    const base = ESTIMATES[kind];
    const factor = rush ? 1.4 : 1;
    const low = Math.round((base.low * factor) / 10) * 10;
    const high = Math.round((base.high * factor) / 10) * 10;
    const ship = new Date(2027, 0, 5 + base.weeks[1] * 7);
    const shipLabel = ship.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    return { ...base, low, high, shipLabel };
  }, [kind, rush]);

  const claimHref = useMemo(() => {
    const subject = encodeURIComponent(`January slot — ${estimate.label}`);
    const body = encodeURIComponent(
      `Hi Zulfiqar,\n\nI want to claim the January 2027 slot for a ${estimate.label.toLowerCase()}.\nEstimate from your site: $${estimate.low}–$${estimate.high}${rush ? " (rush)" : ""}${retainer ? ", plus the $250/mo retainer" : ""}.\nShip date shown: ${estimate.shipLabel}.\n\nAbout the product:\n`,
    );
    return `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  }, [estimate, rush, retainer]);

  const dayDetail = useMemo(() => {
    const build = BUILDS.find((b) => b.day === selectedDay);
    if (build)
      return {
        title: `${build.name} — ${build.kind.toLowerCase()}`,
        text: `${build.problem} ${build.call} Concept build, simulated data. ${build.weeks}, ${build.price}.`,
      };
    return DAY_NOTES[selectedDay] ?? { title: `January ${selectedDay}`, text: "An ordinary day. The marked days are the ones that matter." };
  }, [selectedDay]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-line]", {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: 0.09,
        delay: 0.1,
      });
      gsap.from("[data-cell]", {
        opacity: 0,
        y: 14,
        duration: 0.5,
        ease: "power2.out",
        stagger: { each: 0.012, from: "start" },
        delay: 0.35,
      });
      const circle = root.querySelector<SVGEllipseElement>("[data-circle]");
      if (circle) {
        const length = 340;
        gsap.fromTo(
          circle,
          { strokeDasharray: length, strokeDashoffset: length },
          { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", delay: 1 },
        );
      }
      gsap.to("[data-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.3 },
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
      gsap.fromTo(
        "[data-footer-name]",
        { xPercent: 2 },
        {
          xPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: 0.4 },
        },
      );
    }, root);
    return () => {
      ctx.revert();
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  // January 2027: the 1st is a Friday. Weeks start Monday.
  const cells: (number | null)[] = [...Array(4).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)];
  while (cells.length % 7 !== 0) cells.push(null);
  const marked = new Set([...BUILDS.map((b) => b.day), ...Object.keys(DAY_NOTES).map(Number)]);

  return (
    <div ref={rootRef} className={styles.page}>
      <a className={styles.skip} href="#work">Skip to the work</a>
      <div className={styles.progress} data-progress aria-hidden="true" />

      <header className={styles.header}>
        <a className={styles.brand} href="#top">Zulfiqar Ali</a>
        <nav className={styles.nav} aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#rates">Rates</a>
          <a href="#about">About</a>
        </nav>
        <p className={styles.clock}>Faisalabad {clock} PKT</p>
        <a className={styles.claimBtn} href={claimHref}>Claim the January slot</a>
      </header>

      <main id="top" className={styles.wrap}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1 className={styles.headline}>
              <span className={styles.lineMask}><span data-hero-line>One slot.</span></span>
              <span className={styles.lineMask}><span data-hero-line>One product.</span></span>
              <span className={styles.lineMask}><span data-hero-line>One date, kept.</span></span>
            </h1>
            <p className={styles.lede}>
              I am Zulfiqar Ali, a product engineer in Faisalabad. I build SaaS products, automated
              agents, websites, and Shopify stores for founders who need customers, not prototypes —
              one build at a time, shipped on the date we agree.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryBtn} href={claimHref}>Claim the January slot</a>
              <a className={styles.ghostBtn} href="#rates">Price your build</a>
            </div>
            <dl className={styles.stats}>
              <div><dt>Build slot</dt><dd>1, January 2027</dd></div>
              <div><dt>Audit</dt><dd>$50, credited</dd></div>
              <div><dt>Builds from</dt><dd>$250 fixed</dd></div>
              <div><dt>Reply</dt><dd>1 working day</dd></div>
            </dl>
          </div>

          <figure className={styles.sheet} aria-label="January 2027 calendar">
            <figcaption className={styles.sheetHead}>
              <span className={styles.month}>January</span>
              <span className={styles.year}>2027</span>
              <span className={styles.sheetNote}>Marked days open. Press one.</span>
            </figcaption>
            <div className={styles.weekdays} aria-hidden="true">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <span key={d} className={d === "Sun" ? styles.sundayHead : undefined}>{d}</span>
              ))}
            </div>
            <div className={styles.grid}>
              {cells.map((day, i) => {
                if (day === null) return <span key={i} className={styles.blank} data-cell aria-hidden="true" />;
                const isSunday = i % 7 === 6;
                const isMarked = marked.has(day);
                const build = BUILDS.find((b) => b.day === day);
                return (
                  <button
                    key={i}
                    type="button"
                    data-cell
                    aria-pressed={selectedDay === day}
                    aria-label={`January ${day}${build ? `, ${build.name} concept build` : ""}${day === 5 ? ", the slot opens" : ""}`}
                    className={[
                      styles.cell,
                      isSunday ? styles.sunday : "",
                      isMarked ? styles.marked : "",
                      selectedDay === day ? styles.selected : "",
                    ].join(" ")}
                    onClick={() => setSelectedDay(day)}
                  >
                    <span className={styles.dayNum}>{day}</span>
                    {build && <span className={styles.cellLabel}>{build.name}</span>}
                    {day === 5 && <span className={styles.cellLabel}>Slot opens</span>}
                    {day === 26 && <span className={styles.cellLabel}>Audit day</span>}
                    {day === 29 && <span className={styles.cellLabel}>Ship date</span>}
                    {day === 5 && (
                      <svg className={styles.circleSvg} viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
                        <ellipse data-circle cx="50" cy="35" rx="46" ry="30" fill="none" strokeWidth="3.5" />
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
            <div className={styles.dayDetail} aria-live="polite">
              <p className={styles.dayDetailTitle}>January {selectedDay} — {dayDetail.title}</p>
              <p className={styles.dayDetailText}>{dayDetail.text}</p>
            </div>
          </figure>
        </section>

        <section id="work" className={styles.section} data-reveal>
          <h2 className={styles.sectionTitle}>The work, dated</h2>
          <p className={styles.sectionLede}>
            Six concept builds with simulated data, each one the kind of thing the January slot is for.
            Open one to see the problem and the call I made.
          </p>
          <div className={styles.buildList}>
            {BUILDS.map((build, i) => {
              const open = openBuild === i;
              return (
                <article key={build.name} className={styles.build}>
                  <button
                    type="button"
                    className={styles.buildHead}
                    aria-expanded={open}
                    onClick={() => setOpenBuild(open ? -1 : i)}
                  >
                    <span className={styles.buildDate}>Jan {build.day}</span>
                    <span className={styles.buildName}>{build.name}</span>
                    <span className={styles.buildKind}>{build.kind}</span>
                    <span className={styles.buildPrice}>{build.price}</span>
                    <span className={styles.buildToggle} aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>
                  {open && (
                    <div className={styles.buildBody}>
                      <div>
                        <h3>The problem</h3>
                        <p>{build.problem}</p>
                      </div>
                      <div>
                        <h3>The call</h3>
                        <p>{build.call}</p>
                      </div>
                      <div>
                        <h3>Details</h3>
                        <p>{build.role}. {build.weeks}. {build.price}.</p>
                        <p className={styles.tags}>{build.tags.join(", ")}</p>
                        <p className={styles.stamp}>Concept build, simulated data</p>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="services" className={styles.section} data-reveal>
          <h2 className={styles.sectionTitle}>Services</h2>
          <div className={styles.serviceList}>
            {SERVICES.map((service) => (
              <article key={service.name} className={styles.service}>
                <h3>{service.name}</h3>
                <p>{service.includes}</p>
                <p className={styles.serviceMeta}>{service.duration}</p>
                <p className={styles.serviceRate}>{service.rate}</p>
              </article>
            ))}
          </div>
          <p className={styles.auditLine}>
            Not sure where to start? The audit is $50, written, and credited against any build you book.
          </p>
        </section>

        <section className={styles.section} data-reveal>
          <h2 className={styles.sectionTitle}>How the month runs</h2>
          <ol className={styles.process}>
            {PROCESS.map((item, i) => (
              <li key={item.step}>
                <span className={styles.stepNum}>{i + 1}</span>
                <h3>{item.step}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="rates" className={styles.section} data-reveal>
          <h2 className={styles.sectionTitle}>Rates, and your estimate</h2>
          <p className={styles.sectionLede}>
            Founding rates while the January slot is the first of its kind. Fixed before work starts,
            and the number does not move afterwards.
          </p>
          <div className={styles.ratesGrid}>
            <ul className={styles.rateList}>
              <li><span>Audit, credited</span><strong>$50</strong></li>
              <li><span>Automated agent</span><strong>from $250</strong></li>
              <li><span>Shopify store</span><strong>from $250</strong></li>
              <li><span>Website</span><strong>from $350</strong></li>
              <li><span>SaaS product</span><strong>from $750</strong></li>
              <li><span>Retainer after launch</span><strong>$250/mo</strong></li>
            </ul>
            <div className={styles.estimator}>
              <h3>Price your build</h3>
              <div className={styles.kindRow} role="group" aria-label="Build type">
                {(Object.keys(ESTIMATES) as EstimateKind[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={kind === key}
                    className={kind === key ? styles.kindActive : styles.kindBtn}
                    onClick={() => setKind(key)}
                  >
                    {ESTIMATES[key].label}
                  </button>
                ))}
              </div>
              <label className={styles.toggle}>
                <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} />
                Rush it, plus 40%
              </label>
              <label className={styles.toggle}>
                <input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} />
                Add the $250/mo retainer after launch
              </label>
              <p className={styles.estimateOut} aria-live="polite">
                <strong>${estimate.low}–${estimate.high}</strong>
                <span>
                  {estimate.weeks[0]}–{estimate.weeks[1]} weeks, shipped by {estimate.shipLabel}
                  {retainer ? ", then $250/mo" : ""}. No payment on this page.
                </span>
              </p>
              <a className={styles.primaryBtn} href={claimHref}>Claim the slot with this scope</a>
            </div>
          </div>
        </section>

        <section id="about" className={styles.section} data-reveal>
          <div className={styles.aboutHead}>
            <span className={styles.monogram} aria-hidden="true">ZA</span>
            <div>
              <h2 className={styles.sectionTitle}>One builder. No handoffs.</h2>
              <p className={styles.sectionLede}>
                You talk to the person building it. That is the whole pitch, and it is why the
                calendar has one slot instead of ten.
              </p>
            </div>
          </div>
          <dl className={styles.profile}>
            {PROFILE.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={styles.section} data-reveal>
          <h2 className={styles.sectionTitle}>Questions</h2>
          <div className={styles.faqList}>
            {FAQS.map((faq, i) => {
              const open = openFaq === i;
              return (
                <article key={faq.q} className={styles.faq}>
                  <button
                    type="button"
                    className={styles.faqHead}
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                  >
                    <span>{faq.q}</span>
                    <span aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>
                  {open && <p className={styles.faqBody}>{faq.a}</p>}
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <footer className={styles.footer} data-footer>
        <div className={styles.wrap}>
          <h2 className={styles.footerTitle}>January has one slot. Take it before someone else does.</h2>
          <div className={styles.footerActions}>
            <a className={styles.primaryBtn} href={claimHref}>Claim the January slot</a>
            <button type="button" className={styles.ghostBtn} onClick={copyEmail}>
              {copied ? "Copied" : EMAIL}
            </button>
            <p className={styles.clock}>Faisalabad {clock} PKT, UTC+5</p>
          </div>
          <p className={styles.footerName} data-footer-name aria-hidden="true">Zulfiqar Ali</p>
          <p className={styles.colophon}>
            Version 30. Concept builds use simulated data. Faisalabad, Pakistan. English and Urdu.
          </p>
        </div>
      </footer>
    </div>
  );
}
