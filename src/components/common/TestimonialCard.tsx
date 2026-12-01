import React from 'react';
import { Star } from 'lucide-react';
import type { Testimonial } from '../../types/testimonial';

interface TestimonialCardProps {
  item: Pick<Testimonial, 'clientName' | 'companyOrRole' | 'rating' | 'review'>;
  className?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'CL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ item, className = '' }) => {
  const initials = getInitials(item.clientName || 'Client');
  const clampedRating = Math.max(1, Math.min(5, Math.round(item.rating || 5)));

  return (
    <div
      className={`rounded-2xl bg-white p-5 sm:p-6 shadow-[0_14px_38px_rgba(15,23,42,0.10)] border border-slate-100 min-h-[185px] h-full flex flex-col justify-between transition-all duration-300 ${className}`}
    >
      <div>
        {/* Top Row: Initials Avatar + Stars & Client Name */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full bg-gradient-to-br from-sky-500 via-indigo-600 to-purple-600 text-white font-display font-black text-xs tracking-wider flex items-center justify-center shrink-0 shadow-xs">
            {initials}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-0.5 mb-0.5" aria-label={`${clampedRating} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= clampedRating
                      ? 'text-amber-400 fill-amber-400'
                      : 'text-slate-200 fill-slate-200'
                  }`}
                />
              ))}
            </div>

            <h4 className="text-sm font-black font-display text-sky-700 leading-normal truncate">
              {item.clientName || 'Client Name'}
            </h4>
            {item.companyOrRole && (
              <p className="text-[11px] font-mono font-semibold text-slate-500 leading-normal truncate">
                {item.companyOrRole}
              </p>
            )}
          </div>
        </div>

        {/* Review Body */}
        <p className="mt-4 text-xs sm:text-[13.5px] text-slate-600 leading-relaxed font-medium line-clamp-4">
          {item.review || 'Client testimonial feedback will appear here.'}
        </p>
      </div>
    </div>
  );
};
