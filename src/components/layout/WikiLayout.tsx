import type { ReactNode } from "react";
import { Container } from "./Container";

export function WikiLayout({
  navigation,
  children,
  sidebar,
}: {
  navigation: ReactNode;
  children: ReactNode;
  sidebar?: ReactNode;
}) {
  return (
    <Container>
      <div className="wiki-banner" aria-hidden="true" />
      <div className="wiki-grid">
        <div className="wiki-menu">{navigation}</div>
        <div className="wiki-content">{children}</div>
        <div className="wiki-sidebar">{sidebar}</div>
      </div>
    </Container>
  );
}
