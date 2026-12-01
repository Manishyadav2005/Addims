import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users } from 'lucide-react';
import type { TeamMember } from '../../types/team';
import { getHomepageTeamMembers, TEAM_UPDATED_EVENT } from '../../services/teamDb';
import { TeamMemberCard } from '../common/TeamMemberCard';

export const OurTeamSection: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadTeam() {
      const list = await getHomepageTeamMembers(5);
      setMembers(list);
      setLoading(false);
    }

    loadTeam();

    const handleUpdate = () => {
      loadTeam();
    };

    window.addEventListener(TEAM_UPDATED_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(TEAM_UPDATED_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  return (
    <section
      id="team"
      className="relative pt-12 pb-14 sm:pt-14 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto z-10 select-none scroll-mt-20"
    >
      {/* Background Soft Glow Accents */}
      <div className="absolute top-1/4 left-10 w-80 h-80 bg-teal-500/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[160px] pointer-events-none" />

      {/* Section Header */}
      <div className="flex flex-col items-center justify-center text-center mb-10 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-xs font-mono font-extrabold text-purple-700 mb-3 shadow-xs">
          <Users className="w-3.5 h-3.5 text-purple-600" />
          <span>PEOPLE BEHIND ADDIMS</span>
        </div>

        <h2
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-display tracking-wider uppercase text-slate-950 px-4"
          style={{
            letterSpacing: '0.06em',
            textShadow:
              '0 1px 0 #94a3b8, 0 2px 0 #64748b, 0 3px 0 #475569, 0 4px 0 #334155, 0 6px 14px rgba(15, 23, 42, 0.35)',
          }}
        >
          OUR TEAM
        </h2>

        <p className="mt-3 text-black text-sm sm:text-base font-extrabold tracking-wide max-w-xl">
          Engineers, builders, and strategists crafting real-world technology.
        </p>

        <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent mt-3 opacity-80 shadow-[0_0_12px_rgba(168,85,247,0.6)]" />
      </div>

      {/* Team Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mb-10">
          {[1, 2, 3, 4, 5].map((n) => (
            <div
              key={n}
              className="h-[380px] rounded-2xl bg-white border border-purple-100 animate-pulse p-4 flex flex-col justify-between shadow-sm"
            >
              <div className="w-full aspect-[4/3.7] rounded-xl bg-slate-100" />
              <div className="space-y-2.5 mt-3">
                <div className="w-3/4 h-4 rounded bg-slate-100" />
                <div className="w-1/2 h-4 rounded-full bg-slate-100" />
                <div className="w-full h-16 rounded bg-slate-100" />
                <div className="w-2/3 h-3 rounded bg-slate-100" />
              </div>
            </div>
          ))}
        </div>
      ) : members.length === 0 ? (
        <div className="rounded-3xl bg-white/90 border border-dashed border-purple-200/90 p-10 sm:p-12 text-center max-w-lg mx-auto shadow-xs mb-10">
          <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-200/60 flex items-center justify-center mx-auto mb-3 shadow-xs">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 mb-1">
            Team Profiles Coming Soon
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            Team members added from the Admin Dashboard will appear here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 mb-12">
          {members.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      )}

      {/* Open Dedicated /team Page Button */}
      <div className="text-center">
        <button
          type="button"
          onClick={() => navigate('/team')}
          className="inline-flex items-center justify-center px-8 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-xs sm:text-sm font-black font-display uppercase tracking-wider text-white transition-all shadow-[0_4px_20px_rgba(0,0,0,0.15)] hover:shadow-[0_6px_25px_rgba(0,0,0,0.25)] cursor-pointer"
        >
          <span>Explore Our Team</span>
        </button>
      </div>
    </section>
  );
};
