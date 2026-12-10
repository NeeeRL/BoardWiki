import Link from "next/link";
import { Container } from "./Container";

export function Header() {
  return (
    <header className="site-header">
      <Container>
        <Link href="/" className="site-brand">
          <span className="site-brand-mark" aria-hidden="true" />
          BoardWiki
        </Link>
      </Container>
    </header>
  );
}
