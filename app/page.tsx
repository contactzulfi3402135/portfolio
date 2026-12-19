import { IDEAS } from "../components/ideas-data";
export default function Page() {
  return (
    <div className="page">
      <header className="topbar"><span className="brand">Zulfiqar Ali</span><span className="avail">20 ideas · pick one</span></header>
      <main className="ideaMain">
        <p className="kicker">Twenty ideas, built — not described</p>
        <h1>Open each one.<br /><em>Keep the one you like.</em></h1>
        <div className="ideaGrid">
          {IDEAS.map(([slug, name, line], i) => (
            <a key={slug} className="ideaCard" href={`/idea/${slug}`}>
              <span>Idea {i + 1}</span><h3>{name}</h3><p>{line}</p>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
}
