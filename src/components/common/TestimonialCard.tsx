import { useState } from 'react';
import { Star, BadgeCheck } from 'lucide-react';
import type { TestimonialItem } from '../../lib/api';

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
}

interface TestimonialCardProps {
  item: TestimonialItem;
  truncate?: boolean;
}

export function TestimonialCard({ item, truncate = true }: TestimonialCardProps) {
  const [imgError, setImgError] = useState(false);
  const subtitle = [item.designation, item.company_name].filter(Boolean).join(' · ');

  return (
    <article
      className={`relative flex flex-col justify-between h-full rounded-2xl bg-[#070B12] border p-6 overflow-hidden ${
        item.featured ? 'border-[#1769AA]/60' : 'border-white/10'
      }`}
    >
      {/* Subtle blue gradient glow along the bottom of the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1769AA]/22 via-[#1769AA]/6 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#5BB4F5]/70 to-transparent"
      />

      <div className="relative z-10 space-y-4">
        {/* Rating + Verified */}
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5 text-[#F36B21]"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`w-3.5 h-3.5 ${idx < item.rating ? 'fill-[#F36B21]' : 'opacity-20'}`}
                aria-hidden="true"
              />
            ))}
          </div>

          {item.status === 'Published' && (
            <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#5BB4F5]">
              <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
              Verified
            </span>
          )}
        </div>

        {/* Review */}
        <p
          className={`text-sm text-[#EAF4FB]/90 leading-relaxed ${
            truncate ? 'line-clamp-4' : ''
          }`}
        >
          &ldquo;{item.review}&rdquo;
        </p>
      </div>

      {/* Author */}
      <footer className="relative z-10 flex items-center gap-3 pt-5 mt-5 border-t border-white/10">
        {item.photo_url && !imgError ? (
          <img
            src={item.photo_url}
            alt={item.customer_name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-10 h-10 rounded-full object-cover border border-white/15 shrink-0"
          />
        ) : (
          <span className="w-10 h-10 rounded-full bg-[#1769AA]/25 border border-[#1769AA]/45 text-[#5BB4F5] font-display text-xs font-bold flex items-center justify-center shrink-0">
            {getInitials(item.customer_name)}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-sm font-semibold text-white truncate">{item.customer_name}</p>
          {subtitle && (
            <p className="text-xs text-[#9CA3AF] truncate">{subtitle}</p>
          )}
        </div>
      </footer>
    </article>
  );
}
