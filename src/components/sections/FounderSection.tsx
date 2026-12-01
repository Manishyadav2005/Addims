import React, { useEffect, useState } from 'react';
import { Target, Lightbulb, TrendingUp, User, Globe } from 'lucide-react';
import { InstagramIcon, LinkedInIcon } from '../common/SocialIcons';
import {
  getFoundersSync,
  FOUNDERS_UPDATED_EVENT,
  type FounderProfile,
} from '../../services/foundersService';

export const FounderSection: React.FC = () => {
  const [founders, setFounders] = useState<FounderProfile[]>(() => getFoundersSync());

  useEffect(() => {
    const refresh = () => {
      setFounders(getFoundersSync());
    };

    window.addEventListener(FOUNDERS_UPDATED_EVENT, refresh);
    window.addEventListener('storage', refresh);

    return () => {
      window.removeEventListener(FOUNDERS_UPDATED_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  const pillars = [
    { label: 'SHARED VISION', icon: Target },
    { label: 'INNOVATION', icon: Lightbulb },
    { label: 'BUILT FOR GROWTH', icon: TrendingUp },
  ];

  return (
    <section
      id="founder"
      className="relative pt-12 pb-14 sm:pt-16 sm:pb-18 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto z-10 select-none scroll-mt-20"
    >
      {/* Background Soft Glow Accents */}
      <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-violet-600/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <span className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-slate-500 block mb-2">
          THE PEOPLE BEHIND ADDIMS
        </span>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-display tracking-tight uppercase text-slate-950 mb-3">
          MEET OUR{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-violet-600 to-purple-600">
            FOUNDERS
          </span>
        </h2>

        <p className="text-sm sm:text-base text-slate-700 font-bold">
          Two Minds. One Vision. Building the Future Together.
        </p>
      </div>

      {/* Two Co-Founders Portrait Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto mb-10">
        {founders.map((founder) => (
          <div
            key={founder.id}
            className="group rounded-3xl bg-white border border-purple-200/80 hover:border-purple-400 p-4 sm:p-5 shadow-[0_6px_28px_rgba(168,85,247,0.06)] hover:shadow-[0_14px_38px_rgba(168,85,247,0.12)] transition-all duration-300 flex flex-col items-center text-center"
          >
            {/* Portrait Frame */}
            <div className="w-full h-72 sm:h-80 md:h-[360px] rounded-2xl overflow-hidden bg-[#13111c] relative">
              {founder.photo ? (
                <img
                  src={founder.photo}
                  alt={`${founder.name} — ${founder.role} at ADDIMS`}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 text-slate-400">
                  <User className="w-10 h-10 stroke-[1.5]" />
                  <span className="text-xs font-medium text-slate-400">Founder portrait</span>
                </div>
              )}
            </div>

            {/* Name, Role & Social Icons */}
            <div className="pt-4 pb-1 px-2">
              <h3 className="font-display font-black text-base text-slate-950 tracking-wider uppercase">
                {founder.name}
              </h3>
              <p className="text-xs font-mono font-extrabold text-purple-600 tracking-wide mt-1">
                {founder.role}
              </p>

              <div className="mt-3 flex items-center justify-center gap-2.5">
                {founder.instagramUrl && (
                  <a
                    href={founder.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} Instagram`}
                    title="Instagram"
                    className="p-2 rounded-xl text-pink-600 bg-pink-50 hover:bg-pink-100 border border-pink-200/80 transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                )}

                {founder.linkedinUrl ? (
                  <a
                    href={founder.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} LinkedIn`}
                    title="LinkedIn"
                    className="p-2 rounded-xl text-[#0A66C2] bg-sky-50 hover:bg-sky-100 border border-sky-200/80 transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                ) : (
                  !founder.portfolioUrl && (
                    <span
                      className="p-2 rounded-xl text-[#0A66C2] bg-sky-50 border border-sky-200/80"
                      title="LinkedIn"
                    >
                      <LinkedInIcon className="w-4 h-4" />
                    </span>
                  )
                )}

                {founder.portfolioUrl && (
                  <a
                    href={founder.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} Portfolio`}
                    title="Portfolio"
                    className="p-2 rounded-xl text-purple-700 bg-purple-50 hover:bg-purple-100 border border-purple-200/80 transition-colors"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Shared Story Copy */}
      <div className="max-w-3xl mx-auto text-center space-y-3.5 mb-8 px-2 text-xs sm:text-sm md:text-[15px] text-slate-800 leading-relaxed font-semibold">
        <p>
          ADDIMS was built on a shared vision to bridge the gap between technology and real-world business challenges.
        </p>
        <p>
          Together, we bring innovation, strategic thinking and technical expertise to create intelligent software, digital experiences and business growth solutions.
        </p>
        <p>
          Our mission is not just to build technology, but to build meaningful solutions that help businesses simplify operations, unlock opportunities and grow with confidence.
        </p>
        <p className="pt-1 text-slate-900 font-bold">
          MSME Registered Enterprise • Udyam Reg. No.: UDYAM-UP-47-0066320
        </p>
      </div>

      {/* OUR SHARED VISION Quote Box */}
      <div className="rounded-2xl bg-purple-50/70 border border-purple-200/90 px-6 py-7 sm:px-10 sm:py-8 text-center shadow-xs mb-6">
        <h3 className="text-sm sm:text-base font-black font-display uppercase tracking-wider text-slate-950 mb-3">
          OUR SHARED VISION
        </h3>
        <p className="font-display italic text-sm sm:text-base md:text-lg text-slate-900 font-semibold leading-relaxed max-w-3xl mx-auto">
          "Great businesses are built through collaboration, innovation and a commitment to creating lasting value."
        </p>
        <span className="block mt-3 text-xs font-mono text-slate-600 font-bold">
          — Founders of ADDIMS
        </span>
      </div>

      {/* 3 Pillars Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-2xl bg-white border border-purple-200/80 py-5 px-4 shadow-xs flex flex-col items-center justify-center text-center gap-2 hover:border-purple-400 transition-colors"
            >
              <Icon className="w-5 h-5 text-purple-600" />
              <span className="text-xs font-black font-mono uppercase tracking-wider text-slate-950">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
