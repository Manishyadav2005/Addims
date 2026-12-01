import React, { useEffect, useState } from 'react';
import { MessageSquareQuote } from 'lucide-react';
import type { Testimonial } from '../../types/testimonial';
import { getPublishedTestimonials, TESTIMONIALS_UPDATED_EVENT } from '../../services/testimonialDb';
import { TestimonialCard } from '../common/TestimonialCard';

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    async function loadReviews() {
      const list = await getPublishedTestimonials();
      setReviews(list);
      setActiveIndex(0);
      setLoading(false);
    }

    loadReviews();

    const handleUpdate = () => {
      loadReviews();
    };

    window.addEventListener(TESTIMONIALS_UPDATED_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(TESTIMONIALS_UPDATED_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  // Auto-fade rotation: hold for 6.5s so both reviews are easy to read, then fade to next pair
  useEffect(() => {
    if (reviews.length <= 2 || isPaused) return;

    let fadeTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setIsFading(true);
      fadeTimer = setTimeout(() => {
        setActiveIndex((prev) => (prev + 2) % reviews.length);
        setIsFading(false);
      }, 550);
    }, 6500);

    return () => {
      clearInterval(interval);
      if (fadeTimer) clearTimeout(fadeTimer);
    };
  }, [reviews.length, isPaused]);

  const handleSelectDot = (idx: number) => {
    if (idx === activeIndex) return;
    setIsFading(true);
    setTimeout(() => {
      setActiveIndex(idx);
      setIsFading(false);
    }, 300);
  };

  // Show up to 2 cards on desktop; always start from left so Card 1 overlaps the photo
  const visibleCards: Testimonial[] =
    reviews.length === 0
      ? []
      : reviews.length === 1
      ? [reviews[0]]
      : [reviews[activeIndex % reviews.length], reviews[(activeIndex + 1) % reviews.length]];

  return (
    <section
      id="testimonials"
      className="relative pt-8 pb-12 sm:pt-10 sm:pb-14 px-4 sm:px-6 lg:px-10 max-w-[1400px] mx-auto z-10 select-none scroll-mt-20"
    >
      <div className="rounded-[28px] bg-white border border-slate-200/80 shadow-[0_14px_45px_rgba(15,23,42,0.07)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 lg:min-h-[450px]">
        {/* LEFT SIDE: Computer Tech & AI Visual Panel */}
        <div className="lg:col-span-5 relative min-h-[240px] sm:min-h-[300px] lg:h-[460px] overflow-hidden bg-slate-900">
          <img
            src="/assets/testimonials_ai_girl.jpg"
            onError={(e) => {
              e.currentTarget.src = '/assets/panel_3_ai.jpg';
            }}
            alt="ADDIMS AI Assistant"
            className="w-full h-full object-cover object-top"
            loading="lazy"
          />
          {/* Subtle Cyan-Teal Duotone Overlay matching Reference Aesthetic */}
          <div className="absolute inset-0 bg-gradient-to-tr from-teal-600/35 via-cyan-500/20 to-indigo-600/25 pointer-events-none" />
        </div>

        {/* RIGHT SIDE: Testimonials Header + Overlapping Fading Review Cards */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 lg:py-10 lg:pr-10 lg:pl-4 flex flex-col justify-center relative">
          {/* Header */}
          <div className="text-center max-w-md mx-auto mb-7 sm:mb-8 lg:pl-6">
            <h2 className="text-3xl sm:text-4xl font-black font-display tracking-tight text-slate-950">
              Testimonials
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 font-medium leading-relaxed">
              Real client stories and authentic feedback from businesses powered by ADDIMS.
            </p>
          </div>

          {/* Floating Overlapping Cards Area — always overlaps left photo on desktop */}
          <div
            className="lg:-ml-28 relative z-20"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {[1, 2].map((n) => (
                  <div
                    key={n}
                    className="h-44 rounded-2xl bg-white border border-slate-100 shadow-[0_12px_35px_rgba(15,23,42,0.08)] p-6 animate-pulse"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-full bg-slate-100" />
                      <div className="space-y-2 flex-1">
                        <div className="w-24 h-3 rounded bg-slate-100" />
                        <div className="w-32 h-3.5 rounded bg-slate-100" />
                      </div>
                    </div>
                    <div className="mt-4 space-y-2">
                      <div className="w-full h-3 rounded bg-slate-100" />
                      <div className="w-5/6 h-3 rounded bg-slate-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : visibleCards.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 shadow-[0_12px_35px_rgba(15,23,42,0.08)] border border-dashed border-purple-200 text-center max-w-lg mx-auto">
                <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-3">
                  <MessageSquareQuote className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black font-display text-slate-900 mb-1">
                  Client Testimonials Coming Soon
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Reviews added from the Admin Dashboard will appear here automatically.
                </p>
              </div>
            ) : (
              <div
                className={`transition-opacity duration-500 ease-in-out ${
                  isFading ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
                  {visibleCards.map((item, idx) => (
                    <TestimonialCard
                      key={`${item.id}-${activeIndex}-${idx}`}
                      item={item}
                      className={idx === 1 ? 'hidden md:flex' : 'flex'}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Subtle Navigation Dots when more than 2 reviews exist */}
            {reviews.length > 2 && (
              <div className="flex items-center justify-center lg:pl-28 gap-2 mt-6">
                {reviews.map((rev, idx) => (
                  <button
                    key={rev.id}
                    type="button"
                    onClick={() => handleSelectDot(idx)}
                    aria-label={`Show review ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-6 bg-sky-600'
                        : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
