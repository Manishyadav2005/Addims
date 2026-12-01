import React from 'react';
import type { TeamMember } from '../../types/team';

interface TeamMemberCardProps {
  member: Pick<TeamMember, 'name' | 'role' | 'bio' | 'email' | 'photo'>;
  className?: string;
}

export const TeamMemberCard: React.FC<TeamMemberCardProps> = ({ member, className = '' }) => {
  const initial = (member.name || 'T').trim().charAt(0).toUpperCase();

  return (
    <div
      className={`group relative rounded-2xl p-[2px] bg-gradient-to-br from-teal-400 via-purple-500 to-pink-500 shadow-[0_6px_24px_rgba(15,23,42,0.06)] hover:shadow-[0_14px_34px_rgba(139,92,246,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col ${className}`}
    >
      <div className="bg-white rounded-[14px] overflow-hidden flex flex-col flex-1 h-full">
        {/* Top Portrait Image */}
        <div className="relative w-full aspect-[4/3.7] bg-slate-100 overflow-hidden shrink-0">
          {member.photo ? (
            <img
              src={member.photo}
              alt={member.name}
              className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-teal-50 text-indigo-400 font-display font-black text-4xl">
              {initial}
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-4 flex flex-col flex-1 justify-between">
          <div>
            {/* Member Name */}
            <h3 className="text-[14px] sm:text-[15px] font-black font-display text-slate-950 tracking-tight leading-snug">
              {member.name || 'TEAM MEMBER NAME'}
            </h3>

            {/* Role Pill Badge */}
            <div className="mt-1.5 mb-3">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-600 text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wider leading-tight">
                {member.role || 'TEAM ROLE'}
              </span>
            </div>

            {/* Bio with Left Accent Line & Thin Scrollbar */}
            <div className="border-l-2 border-indigo-400 pl-2.5 pr-1.5 h-[84px] overflow-y-auto team-bio-scroll">
              <p className="text-[11.5px] leading-[1.55] text-slate-600 font-medium whitespace-pre-line">
                {member.bio || 'Team member bio and expertise details will appear here.'}
              </p>
            </div>
          </div>

          {/* Bottom Email Indicator */}
          <div className="mt-3 pt-2 min-h-[24px] flex items-center">
            {member.email ? (
              <a
                href={`mailto:${member.email}`}
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 text-[11px] text-slate-500 hover:text-indigo-600 transition-colors max-w-full truncate font-medium"
                title={member.email}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                <span className="truncate">{member.email}</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
