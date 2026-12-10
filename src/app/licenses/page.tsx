import { Container } from "@/components/layout/Container";
import { games } from "@/data/games";

export const metadata = { title: "ライセンス" };

export default function LicensesPage() {
  return (
    <Container className="simple-page">
      <h1>ライセンス</h1>
      <section>
        <h2>組み込み候補</h2>
        {/* TODO: 採用後、バージョン別のライセンスと素材のクレジットを掲載する。 */}
        <ul className="list-disc pl-6">
          {games.map(({ slug, title, repositoryUrl }) => (
            <li key={slug}>
              <a className="text-link" href={repositoryUrl}>{title}</a>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
