import Image from "next/image";
import Link from "next/link";

export function GameCard({
  title,
  summary,
  image,
  href,
}: {
  title: string;
  summary?: string;
  image?: { src: string; alt: string };
  href: string;
}) {
  return (
    <article className="game-card">
      <Link href={href}>
        <div className="game-card-image">
          {image && <Image src={image.src} alt={image.alt} fill className="object-cover" />}
        </div>
        <h3 className="font-bold">{title}</h3>
      </Link>
      {summary && <p>{summary}</p>}
    </article>
  );
}
