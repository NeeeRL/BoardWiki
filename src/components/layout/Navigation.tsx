import Link from "next/link";

export function Navigation({
  label,
  items,
}: {
  label: string;
  items: { label: string; href: string }[];
}) {
  return (
    <nav aria-label={label} className="wiki-navigation">
      <h2 className="panel-heading">{label}</h2>
      <ul>
        {items.map(({ label, href }) => (
          <li key={href}>
            <Link href={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
