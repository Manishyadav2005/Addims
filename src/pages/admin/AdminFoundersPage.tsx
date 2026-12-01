import React, { useState } from 'react';
import { Upload, CheckCircle2, RotateCcw, Sparkles, User, Trash2 } from 'lucide-react';
import {
  getFoundersSync,
  saveFounders,
  resetFounders,
  type FounderProfile,
} from '../../services/foundersService';
import { fileToDataUrl } from '../../utils/imageUtils';

export const AdminFoundersPage: React.FC = () => {
  const [founders, setFounders] = useState<FounderProfile[]>(() => getFoundersSync());
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState<string | null>(null);

  const updateField = (index: number, field: keyof FounderProfile, value: string) => {
    setFounders((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handlePhotoUpload = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const base64 = await fileToDataUrl(file, 1000, 0.85);
    updateField(index, 'photo', base64);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await saveFounders(founders);
    setSaving(false);
    setSavedToast('Founders profiles saved and updated on website!');
    setTimeout(() => setSavedToast(null), 3000);
  };

  const handleReset = async () => {
    const defaults = await resetFounders();
    setFounders(defaults);
    setSavedToast('Founders reset to defaults.');
    setTimeout(() => setSavedToast(null), 3000);
  };

  return (
    <div className="space-y-6 select-none">
      {savedToast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold shadow-2xl border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{savedToast}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
            Meet Our Founders
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1 font-semibold">
            Update both co-founders&apos; names, roles, portrait photos, Instagram, LinkedIn, and portfolio URLs.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 font-mono text-xs font-bold cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {founders.map((founder, index) => (
            <div
              key={founder.id}
              className="bg-white rounded-3xl border border-purple-100 p-6 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-mono font-black text-purple-700 uppercase tracking-wider">
                  Co-Founder #{index + 1}
                </span>
              </div>

              {/* Portrait Preview & Upload */}
              <div className="flex items-center gap-4">
                <div className="w-24 h-24 rounded-2xl bg-[#13111c] overflow-hidden shrink-0 border border-slate-200 flex items-center justify-center">
                  {founder.photo ? (
                    <img
                      src={founder.photo}
                      alt={founder.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <User className="w-7 h-7 text-slate-400" />
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 text-xs font-mono font-bold cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Portrait</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload(index, e)}
                      className="hidden"
                    />
                  </label>
                  {founder.photo && (
                    <button
                      type="button"
                      onClick={() => updateField(index, 'photo', '')}
                      className="ml-2 inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs font-mono font-bold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={founder.name}
                  onChange={(e) => updateField(index, 'name', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-950 focus:outline-none focus:border-purple-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Title / Role
                </label>
                <input
                  type="text"
                  value={founder.role}
                  onChange={(e) => updateField(index, 'role', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-950 focus:outline-none focus:border-purple-600"
                />
              </div>

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={founder.instagramUrl || ''}
                    onChange={(e) => updateField(index, 'instagramUrl', e.target.value)}
                    placeholder="https://www.instagram.com/username/"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-950 focus:outline-none focus:border-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={founder.linkedinUrl || ''}
                    onChange={(e) => updateField(index, 'linkedinUrl', e.target.value)}
                    placeholder="https://www.linkedin.com/in/username/"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-950 focus:outline-none focus:border-purple-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                    Portfolio URL
                  </label>
                  <input
                    type="url"
                    value={founder.portfolioUrl || ''}
                    onChange={(e) => updateField(index, 'portfolioUrl', e.target.value)}
                    placeholder="https://example.page/"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-950 focus:outline-none focus:border-purple-600"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-xs uppercase tracking-wider shadow-[0_4px_18px_rgba(147,51,234,0.35)] transition-all cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>{saving ? 'Saving...' : 'Save Founders Section'}</span>
        </button>
      </form>
    </div>
  );
};
