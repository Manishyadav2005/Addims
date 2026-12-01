import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UserPlus,
  Search,
  Edit3,
  Trash2,
  ExternalLink,
  CheckCircle2,
  Clock,
  Users,
  AlertTriangle,
  Sparkles,
  Check,
} from 'lucide-react';
import type { TeamMember } from '../../types/team';
import {
  getAllTeamMembers,
  deleteTeamMember,
  togglePublishTeamMember,
  toggleFeaturedTeamMember,
} from '../../services/teamDb';

type FilterTab = 'All' | 'Published' | 'Draft' | 'Homepage';

export const AdminTeamPage: React.FC = () => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<TeamMember | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [successToast, setSuccessToast] = useState<string | null>(null);
  const navigate = useNavigate();

  const loadTeam = async () => {
    const all = await getAllTeamMembers();
    setMembers(all);
    setLoading(false);
  };

  useEffect(() => {
    loadTeam();
  }, []);

  const showToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  const handleTogglePublish = async (id: string) => {
    setActionLoading(true);
    const updated = await togglePublishTeamMember(id);
    await loadTeam();
    setActionLoading(false);
    showToast(`Member status changed to: ${updated.status}`);
  };

  const handleToggleFeatured = async (id: string) => {
    setActionLoading(true);
    const updated = await toggleFeaturedTeamMember(id);
    await loadTeam();
    setActionLoading(false);
    showToast(
      updated.featured
        ? `"${updated.name}" will appear in Homepage Our Team section!`
        : `"${updated.name}" hidden from Homepage section (still on /team).`
    );
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    await deleteTeamMember(deleteTarget.id);
    setDeleteTarget(null);
    await loadTeam();
    setActionLoading(false);
    showToast('Team member deleted successfully.');
  };

  const filteredMembers = members.filter((m) => {
    let matchesTab = true;
    if (activeTab === 'Published') matchesTab = m.status === 'Published';
    else if (activeTab === 'Draft') matchesTab = m.status === 'Draft';
    else if (activeTab === 'Homepage') matchesTab = m.featured === true;

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      (m.email || '').toLowerCase().includes(q);

    return matchesTab && matchesSearch;
  });

  const homepageList = members.filter((m) => m.featured && m.status === 'Published');

  return (
    <div className="space-y-6 select-none">
      {/* Toast */}
      {successToast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold shadow-2xl animate-fade-in border border-slate-700">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
            Our Team Directory
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1 font-semibold">
            Add, edit, and manage team member profiles shown on the Homepage &amp; /team page.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/team"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-purple-700 hover:border-purple-300 font-bold text-xs font-mono transition-all shadow-xs"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View /team Page</span>
          </a>

          <button
            onClick={() => navigate('/admin/team/new')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 text-white font-bold text-xs font-display uppercase tracking-wider hover:bg-purple-700 transition-all shadow-md cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>+ Add Team Member</span>
          </button>
        </div>
      </div>

      {/* Homepage Spotlight Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-teal-50 via-purple-50 to-indigo-50 border border-purple-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-extrabold font-display text-slate-900">
                Homepage Our Team Selection ({homepageList.length} Active)
              </h2>
              <span className="px-2 py-0.5 rounded-md bg-purple-200/80 text-purple-900 text-[10px] font-mono font-bold">
                TOP 5 ON HOME
              </span>
            </div>
            <p className="text-xs text-slate-600 font-medium mt-0.5">
              All Published members appear on the dedicated /team page. Up to 5 featured members appear in the Homepage Our Team section.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {(['All', 'Published', 'Draft', 'Homepage'] as FilterTab[]).map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-mono whitespace-nowrap transition-all cursor-pointer font-bold ${
                  active
                    ? 'bg-purple-600 text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search name, role, email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 placeholder-slate-400 focus:outline-none focus:border-purple-500 font-medium"
          />
        </div>
      </div>

      {/* Team Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs font-mono text-slate-400">
            Loading team directory...
          </div>
        ) : filteredMembers.length === 0 ? (
          <div className="py-16 text-center">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">No team members found</p>
            <p className="text-xs font-mono text-slate-400 mt-1 mb-4">
              Add your first team member so they appear on the website and /team page.
            </p>
            <button
              onClick={() => navigate('/admin/team/new')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white font-mono text-xs font-bold hover:bg-purple-700 transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Team Member</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 font-semibold">Member</th>
                  <th className="pb-3 font-semibold">Role</th>
                  <th className="pb-3 font-semibold">Order</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Homepage</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMembers.map((m) => (
                  <tr key={m.id} className="hover:bg-slate-50/70 transition-colors">
                    {/* Member Photo + Name + Email */}
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0 border border-slate-200">
                          {m.photo ? (
                            <img
                              src={m.photo}
                              alt={m.name}
                              className="w-full h-full object-cover object-top"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400 font-bold text-sm">
                              {(m.name || 'T').charAt(0).toUpperCase()}
                            </div>
                          )}
                        </div>
                        <div>
                          <span className="text-sm font-bold text-slate-900 block">
                            {m.name}
                          </span>
                          <span className="text-[11px] font-mono text-slate-500 block">
                            {m.email || 'No email added'}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Role Pill */}
                    <td className="py-4 pr-4">
                      <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-mono font-bold uppercase tracking-wider">
                        {m.role}
                      </span>
                    </td>

                    {/* Display Order */}
                    <td className="py-4 pr-4">
                      <span className="text-xs font-mono font-bold text-slate-600">
                        #{m.displayOrder ?? 1}
                      </span>
                    </td>

                    {/* Publish Status */}
                    <td className="py-4 pr-4">
                      <button
                        onClick={() => handleTogglePublish(m.id)}
                        disabled={actionLoading}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                          m.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        {m.status === 'Published' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                        )}
                        <span>{m.status}</span>
                      </button>
                    </td>

                    {/* Show on Homepage Toggle */}
                    <td className="py-4 pr-4">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(m.id)}
                        disabled={actionLoading}
                        className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                          m.featured
                            ? 'bg-purple-100 border-purple-300 text-purple-900 shadow-xs'
                            : 'bg-slate-100 border-slate-200 text-slate-500 hover:border-slate-300'
                        }`}
                      >
                        <div
                          className={`w-9 h-5 rounded-full p-0.5 transition-colors flex items-center ${
                            m.featured ? 'bg-purple-600 justify-end' : 'bg-slate-300 justify-start'
                          }`}
                        >
                          <div className="w-4 h-4 rounded-full bg-white shadow-md" />
                        </div>
                        <span className="text-xs font-mono font-bold">
                          {m.featured ? 'ON Home' : '/team Only'}
                        </span>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => navigate(`/admin/team/edit/${m.id}`)}
                          className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
                          title="Edit Member"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(m)}
                          className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors cursor-pointer"
                          title="Delete Member"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
          <div className="w-full max-w-md p-6 rounded-2xl bg-white border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <div className="p-2.5 rounded-xl bg-rose-50">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold font-display text-slate-900">
                Remove Team Member?
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to permanently remove{' '}
              <strong className="text-slate-900">{deleteTarget.name}</strong> from your team?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-mono font-bold text-slate-700 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={actionLoading}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-mono font-bold text-white transition-colors cursor-pointer"
              >
                {actionLoading ? 'Removing...' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
