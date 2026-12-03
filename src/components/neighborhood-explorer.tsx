import Image from "next/image";
import Link from "next/link";
import type { Property } from "@/data/properties";
import { slugify } from "@/lib/slug";

function buildNeighborhoods(properties: Property[]) {
  const map = new Map<string, { count: number; image: string }>();
  for (const property of properties) {
    if (!property.neighborhood) continue;
    const existing = map.get(property.neighborhood);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(property.neighborhood, { count: 1, image: property.image });
    }
  }
  return Array.from(map.entries())
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => b.count - a.count);
}

function NeighborhoodTile({
  name,
  count,
  image,
  className = "",
}: {
  name: string;
  count: number;
  image: string;
  className?: string;
}) {
  return (
    <Link
      href={`/imoveis/bairro/${slugify(name)}`}
      className={`group relative block overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src={image}
        alt={`Imóveis em ${name}`}
        fill
        sizes="(min-width: 640px) 33vw, 100vw"
        className="object-cover transition duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-serif-display text-xl text-cream md:text-2xl">{name}</h3>
        <p className="mt-0.5 text-sm text-cream/70">
          {count} {count === 1 ? "imóvel" : "imóveis"}
        </p>
      </div>
    </Link>
  );
}

export function NeighborhoodExplorer({ properties }: { properties: Property[] }) {
  const neighborhoods = buildNeighborhoods(properties);
  if (neighborhoods.length === 0) return null;

  const [first, second, third, ...rest] = neighborhoods;

  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold-600">
        Explorar por localização
      </p>
      <h2 className="font-serif-display text-3xl text-navy-900 md:text-4xl">Onde você quer morar?</h2>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <NeighborhoodTile {...first} className="h-72 sm:h-[22rem]" />
        {second && third && (
          <div className="grid grid-rows-2 gap-4">
            <NeighborhoodTile {...second} className="h-32 sm:h-[10.5rem]" />
            <NeighborhoodTile {...third} className="h-32 sm:h-[10.5rem]" />
          </div>
        )}
      </div>

      {rest.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {rest.map((neighborhood) => (
            <NeighborhoodTile key={neighborhood.name} {...neighborhood} className="h-48" />
          ))}
        </div>
      )}
    </section>
  );
}
