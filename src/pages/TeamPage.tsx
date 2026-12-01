import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Users, Sparkles } from 'lucide-react';
import type { TeamMember } from '../types/team';
import { getPublishedTeamMembers, TEAM_UPDATED_EVENT } from '../services/teamDb';
import { TeamMemberCard } from '../components/common/TeamMemberCard';

export const TeamPage: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRole, setSelectedRole] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    async function load() {
      const list = await getPublishedTeamMembers();
      setMembers(list);
      setLoading(false);
    }

    load();

    const handleUpdate = () => {
      load();
    };

    window.addEventListener(TEAM_UPDATED_EVENT, handleUpdate);
    window.addEventListener('storage', handleUpdate);

    return () => {
      window.removeEventListener(TEAM_UPDATED_EVENT, handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const roles = useMemo(() => {
    const unique = Array.from(
      new Set(members.map((m) => m.role.trim().toUpperCase()).filter(Boolean))
    );
    return ['ALL', ...unique];
  }, [members]);

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      const matchesRole =
        selectedRole === 'ALL' || m.role.trim().toUpperCase() === selectedRole;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === '' ||
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.bio.toLowerCase().includes(q) ||
        (m.email || '').toLowerCase().includes(q);
      return matchesRole && matchesSearch;
    });
  }, [members, selectedRole, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-slate-900 relative selection:bg-purple-600 selection:text-white">
      {/* Background Ambient Radial Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-10 left-1/4 w-[650px] h-[650px] bg-purple-600/5 rounded-full blur-[160px]" />
        <div className="absolute top-1/2 right-1/4 w-[550px] h-[550px] bg-teal-500/5 rounded-full blur-[180px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 select-none">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-600 hover:text-purple-700 transition-colors mb-8 group cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-purple-600" />
          <span>BACK TO HOMEPAGE</span>
        </button>

        {/* Page Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-200 text-xs font-mono font-extrabold text-purple-700 mb-4 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-purple-600" />
            <span>ADDIMS PEOPLE & ENGINEERING</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-slate-950 uppercase mb-4">
            Our Team
          </h1>
          <p className="text-slate-900 text-sm sm:text-base max-w-2xl font-bold">
            Meet the developers, designers, and business strategists powering ADDIMS technology and client delivery.
          </p>
        </div>

        {/* Filter & Search Bar */}
        {members.length > 0 && (
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
              {roles.map((role) => {
                const active = selectedRole === role;
                return (
                  <button
                    key={role}
                    onClick={() => setSelectedRole(role)}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-black uppercase tracking-wider whitespace-nowrap transition-all duration-300 cursor-pointer ${
                      active
                        ? 'bg-purple-600 text-white shadow-[0_4px_15px_rgba(147,51,234,0.3)]'
                        : 'bg-white text-slate-900 border border-slate-200 hover:text-purple-700 hover:border-purple-300 shadow-xs'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>

            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search team members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-mono font-bold text-slate-950 placeholder:text-slate-400 focus:outline-none focus:border-purple-500 shadow-xs transition-colors"
              />
            </div>
          </div>
        )}

        {/* Team Members Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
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
        ) : filteredMembers.length === 0 ? (
          <div className="rounded-3xl bg-white border border-purple-100 p-16 text-center max-w-lg mx-auto shadow-sm">
            <Users className="w-10 h-10 text-purple-600 mx-auto mb-4" />
            <h3 className="text-lg font-black font-display text-slate-950 mb-2">
              {members.length === 0 ? 'No Team Members Added Yet' : 'No matching team members'}
            </h3>
            <p className="text-slate-700 text-xs font-mono font-semibold">
              {members.length === 0
                ? 'Team members added from the Admin Dashboard will appear here.'
                : 'Try adjusting your role filter or search query.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filteredMembers.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
