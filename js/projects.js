/* The index. Adding a project later = adding one entry here + dropping
   its cover loop into assets/films/ and a poster into assets/stills/.
   Every claim below is taken from the project's own live site and its
   published Contra case study — nothing invented, nothing rounded up. */
window.PROJECTS = [
  {
    name: "Parkview Dental",
    kind: "Clinic website + booking assistant",
    place: "Austin, Texas",
    claim: "The price list is the homepage — and the front desk books itself.",
    story:
      "A family clinic whose whole pitch is honest prices, so the prices became " +
      "the design: every treatment on the home page, each row a booking link. " +
      "The front-desk assistant answers from the real price list — a cleaning " +
      "is $120, whitening is $450 — and books into a staff view where the " +
      "front desk confirms.",
    live: "https://parkview-dental.vercel.app",
    study: "https://contra.com/p/WsUBg2OR-parkview-dental-clinic-website-and-booking-assistant",
    film: "assets/films/parkview.mp4",
    still: "assets/stills/parkview.png",
    stillAlt: "Parkview Dental home page with the front-desk chat open"
  },
  {
    name: "Daybook",
    kind: "Invoicing app for freelancers",
    place: "A working demo, loaded with a real month",
    claim: "Overdue is never a status you set. The app works it out.",
    story:
      "Sign up, add your clients, send an invoice. Daybook totals the tax, " +
      "keeps the list of who owes you, and drafts the awkward reminder when " +
      "an invoice runs late — real amount, real number of days. The demo " +
      "account opens on $1,760 owed and four invoices overdue, so the whole " +
      "thing explains itself in ten seconds.",
    live: "https://daybook-seven-liart.vercel.app",
    study: "https://contra.com/p/oOPBLAgs-daybook-invoicing-app-for-freelancers",
    film: "assets/films/daybook.mp4",
    still: "assets/stills/daybook.png",
    stillAlt: "Daybook dashboard — who owes what, and what is overdue"
  },
  {
    name: "Relay",
    kind: "AI lead-handling agent",
    place: "A product, not a prototype",
    claim: "A lead lands at 9 pm. By morning it is scored, answered and booked.",
    story:
      "Small service businesses lose leads in the inbox overnight. Relay is " +
      "the fix as a product: wire a workflow on a canvas — lead form, AI " +
      "agent, follow-up actions — and press Run. The agent reads the lead, " +
      "scores it out of 100, pulls out the job and the callback time, then " +
      "drafts the reply, files the CRM row and books the diary slot.",
    live: "https://relay-two-ecru.vercel.app",
    study: "https://contra.com/p/YmlZ2YZl-relay-ai-lead-handling-agent-for-small-businesses",
    film: "assets/films/relay.mp4",
    still: "assets/stills/relay.png",
    stillAlt: "Relay mid-run — the agent's analysis on the canvas"
  },
  {
    name: "The Saltbox Inn",
    kind: "Inn website + direct booking engine",
    place: "Camden, Maine",
    claim: "The whole bill, tax included, before you commit to anything.",
    story:
      "Six rooms, run by Martha and Tom Ellery, who were paying booking " +
      "sites for their own guests. This site takes the booking itself: real " +
      "availability, weekends priced higher, Maine's 9% lodging tax in the " +
      "open — Thursday to Sunday in the Captain's Room comes to $604.95, " +
      "shown before you commit. The concierge chat can start the booking " +
      "from one typed sentence.",
    live: "https://saltbox-stays.vercel.app",
    study: "https://contra.com/p/vrNcZQ2v-the-saltbox-inn-website-and-direct-booking-engine",
    film: "assets/films/saltbox.mp4",
    still: "assets/stills/saltbox.png",
    stillAlt: "The Saltbox Inn home page above Penobscot Bay"
  },
  {
    name: "Millrace Coffee",
    kind: "Roastery store + coffee finder",
    place: "Portland, Oregon",
    claim: "Honest maths: $6 shipping, free at $40 — and the cart says how far you are.",
    story:
      "Eight coffees, roasted every Tuesday and Friday, each card carrying " +
      "its origin, process and altitude. The Help me pick assistant asks " +
      "three questions and points at one bag, with the reason. Checkout " +
      "issues a real order number, and the roastery's own view moves every " +
      "order from New to Packed to Shipped.",
    live: "https://millrace-coffee.vercel.app",
    study: "https://contra.com/p/Ps7elWNg-millrace-coffee-roastery-store-and-coffee-finder",
    film: "assets/films/millrace.mp4",
    still: "assets/stills/millrace.png",
    stillAlt: "Millrace Coffee storefront — this week's roast"
  }
];
