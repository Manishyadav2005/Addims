import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Upload,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type { TeamMemberStatus } from '../../types/team';
import {
  createTeamMember,
  getTeamMemberById,
  updateTeamMember,
} from '../../services/teamDb';
import { fileToDataUrl } from '../../utils/imageUtils';
import { TeamMemberCard } from '../../components/common/TeamMemberCard';

const ROLE_PRESETS = [
  'FULL STACK DEVELOPER',
  'FLUTTER DEVELOPER',
  'UI/UX DESIGNER',
  'SALES EXECUTIVE',
  'BUSINESS DEVELOPMENT MANAGER',
  'AI ENGINEER',
];

export const AdminTeamFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [role, setRole] = useState('FULL STACK DEVELOPER');
  const [bio, setBio] = useState('');
  const [email, setEmail] = useState('');
  const [photo, setPhoto] = useState('');
  const [status, setStatus] = useState<TeamMemberStatus>('Published');
  const [featured, setFeatured] = useState(true);
  const [displayOrder, setDisplayOrder] = useState(1);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    async function loadEditData() {
      if (!id) return;
      const existing = await getTeamMemberById(id);
      if (existing) {
        setName(existing.name);
        setRole(existing.role);
        setBio(existing.bio);
        setEmail(existing.email || '');
        setPhoto(existing.photo || '');
        setStatus(existing.status);
        setFeatured(existing.featured);
        setDisplayOrder(existing.displayOrder ?? 1);
      }
      setInitialLoading(false);
    }

    if (isEdit) {
      loadEditData();
    }
  }, [id, isEdit]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const base64 = await fileToDataUrl(file, 900, 0.85);
      setPhoto(base64);
    } catch {
      setNotification({ type: 'error', message: 'Failed to process photo file.' });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setNotification({ type: 'error', message: 'Please enter the member name.' });
      return;
    }
    if (!role.trim()) {
      setNotification({ type: 'error', message: 'Please enter the member role/designation.' });
      return;
    }
    if (!bio.trim()) {
      setNotification({ type: 'error', message: 'Please enter a short bio/description.' });
      return;
    }

    setLoading(true);
    setNotification(null);

    const payload = {
      name: name.trim(),
      role: role.trim(),
      bio: bio.trim(),
      email: email.trim() || undefined,
      photo: photo.trim(),
      status,
      featured,
      displayOrder: Number(displayOrder) || 1,
    };

    try {
      if (isEdit && id) {
        await updateTeamMember(id, payload);
        setNotification({ type: 'success', message: 'Team member updated successfully!' });
      } else {
        await createTeamMember(payload);
        setNotification({ type: 'success', message: 'Team member added to website!' });
      }

      setTimeout(() => {
        navigate('/admin/team');
      }, 650);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Database operation failed.';
      setNotification({ type: 'error', message: msg });
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="py-24 text-center text-xs font-mono text-purple-600 animate-pulse font-bold">
        Loading team member profile...
      </div>
    );
  }

  return (
    <div className="space-y-8 select-none">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate('/admin/team')}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-purple-700 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO OUR TEAM</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-black font-display text-slate-950 uppercase tracking-tight">
            {isEdit ? 'Edit Team Member' : 'Add Team Member'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1">
            Profile updates immediately appear on the Homepage Our Team section and /team page.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider shadow-[0_4px_18px_rgba(147,51,234,0.35)] transition-all cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4 text-white" />
          <span>{loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Add To Team'}</span>
        </button>
      </div>

      {/* Notification */}
      {notification && (
        <div
          className={`p-4 rounded-2xl border flex items-center gap-3 text-xs font-mono font-bold ${
            notification.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-rose-50 border-rose-300 text-rose-800'
          }`}
        >
          {notification.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          )}
          <span>{notification.message}</span>
        </div>
      )}

      {/* 2-Column Layout: Form + Live Card Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl border border-purple-100 p-6 sm:p-8 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-5">
            {/* 1. Full Name */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., ADITYA PRATAP SINGH"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 text-sm font-semibold focus:outline-hidden focus:border-purple-600 focus:bg-white transition-all"
              />
            </div>

            {/* 2. Role / Designation */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Role / Designation <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g., FULL STACK DEVELOPER"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 text-sm font-semibold focus:outline-hidden focus:border-purple-600 focus:bg-white transition-all"
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {ROLE_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setRole(preset)}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                      role.toUpperCase() === preset
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-indigo-50 text-indigo-700 border-indigo-100 hover:bg-indigo-100'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Member Photo */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Profile Photo
              </label>

              <label className="flex flex-col items-center justify-center border-2 border-dashed border-purple-200 hover:border-purple-500 rounded-2xl p-5 bg-purple-50/40 hover:bg-purple-50/80 transition-all cursor-pointer group">
                <Upload className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform mb-2" />
                <span className="text-xs font-mono font-bold text-slate-900">
                  Click to Upload Portrait from Device
                </span>
                <span className="text-[11px] text-slate-500 mt-0.5">
                  PNG, JPG, WEBP (Auto-compressed for fast loading)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>

              <div className="mt-3 flex gap-2 items-center">
                <input
                  type="text"
                  value={photo.startsWith('data:') ? '' : photo}
                  onChange={(e) => setPhoto(e.target.value)}
                  placeholder="Or paste an image URL (https://...)"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-purple-600"
                />
                {photo && (
                  <button
                    type="button"
                    onClick={() => setPhoto('')}
                    className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors cursor-pointer"
                    title="Remove photo"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 4. Bio / Description */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Bio / About Member <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="e.g., Results-driven Software Developer with expertise in modern web technologies, scalable application development, and AI-powered solutions."
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 text-sm font-semibold focus:outline-hidden focus:border-purple-600 focus:bg-white transition-all resize-none"
              />
            </div>

            {/* 5. Email (Optional) */}
            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Email Address <span className="text-slate-400 text-[10px]">(Optional)</span>
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g., member@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 text-sm font-semibold focus:outline-hidden focus:border-purple-600 focus:bg-white transition-all"
              />
            </div>

            {/* 6. Order, Status & Homepage Visibility */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Display Order
                </label>
                <input
                  type="number"
                  min={1}
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-slate-900 focus:outline-hidden focus:border-purple-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TeamMemberStatus)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-slate-900 focus:outline-hidden focus:border-purple-600 cursor-pointer"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>

              <div className="flex flex-col justify-end">
                <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-purple-50 border border-purple-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 accent-purple-600 rounded cursor-pointer"
                  />
                  <span className="text-xs font-mono font-bold text-purple-900">
                    Show on Home
                  </span>
                </label>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm uppercase tracking-wider shadow-[0_6px_25px_rgba(147,51,234,0.4)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 text-white" />
            <span>{loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Member To Website'}</span>
          </button>
        </form>

        {/* Live Card Preview */}
        <div className="lg:col-span-5 sticky top-24 space-y-3">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-mono font-extrabold text-purple-700 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-600" />
              <span>LIVE CARD PREVIEW</span>
            </span>
            <span className="text-[10.5px] font-mono text-slate-500 font-bold">
              Exact Website Card
            </span>
          </div>

          <div className="max-w-[290px] mx-auto lg:mx-0">
            <TeamMemberCard
              member={{
                name: name || 'ADITYA PRATAP SINGH',
                role: role || 'FULL STACK DEVELOPER',
                bio:
                  bio ||
                  'Dedicated Software Developer with strong skills in full-stack web development, scalable systems, and modern UI engineering.',
                email: email || 'member@gmail.com',
                photo,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
