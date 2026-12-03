import { site } from "@/lib/site";

function StarIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M10 1.5l2.59 5.25 5.8.84-4.2 4.09.99 5.77L10 14.77l-5.18 2.68.99-5.77-4.2-4.09 5.8-.84L10 1.5z" />
    </svg>
  );
}

export function GoogleRatingBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.googleBusinessProfileUrl}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-2 ${className}`}
    >
      <span className="flex items-center gap-0.5 text-gold-400">
        {Array.from({ length: Math.round(site.googleRating.value) }, (_, i) => (
          <StarIcon key={i} className="h-4 w-4" />
        ))}
      </span>
      <span>
        {site.googleRating.value.toLocaleString("pt-BR", { minimumFractionDigits: 1 })} ·{" "}
        {site.googleRating.count} avaliações no Google
      </span>
    </a>
  );
}
