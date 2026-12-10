import Link from "next/link";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <Link href="/licenses/">ライセンス</Link>
      </Container>
    </footer>
  );
}
