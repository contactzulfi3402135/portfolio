import IdeaPage from "../../../components/Ideas";
const SLUGS = ["break-in","night-shift","eight-roads","one-thread","reverse-build","proposal-letter","handover-keys","two-edges","one-man-factory","the-interview","the-receipt","the-weather","the-menu","the-ticket","the-museum","the-garden","the-newspaper","the-auction","the-postcard","the-chessboard"];
export function generateStaticParams() { return SLUGS.map((slug) => ({ slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <IdeaPage slug={slug} />;
}
