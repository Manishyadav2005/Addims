import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  PlusCircle,
  Search,
  Edit3,
  Trash2,
  CheckCircle2,
  Clock,
  MessageSquareQuote,
  AlertTriangle,
  Star,
  Check,
} from 'lucide-react';
import type { Testimonial } from '../../types/testimonial';
import {
  getAllTestimonials,
  deleteTestimonial,
  togglePublishTestimonial,
} from '../../services/testimonialDb';

type FilterTab = 'All' | 'Published' | 'Draft';

export const AdminTestimonialsPage: React.FC = () => {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const navigate = useNavigate();

  const loadData = async () => {
    const all = await getAllTestimonials();
    setItems(all);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleTogglePublish = async (id: string) => {
    setActionLoading(true);
    const updated = await togglePublishTestimonial(id);
    await loadData();
    setActionLoading(false);
    showToast(`Testimonial status changed to: ${updated.status}`);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    await deleteTestimonial(deleteTarget.id);
    setDeleteTarget(null);
    await loadData();
    setActionLoading(false);
    showToast('Testimonial deleted successfully.');
  };

  const filtered = items.filter((item) => {
    const matchesTab = activeTab === 'All' || item.status === activeTab;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      item.clientName.toLowerCase().includes(q) ||
      (item.companyOrRole || '').toLowerCase().includes(q) ||
      item.review.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  return (
    <div className="space-y-6 select-none">
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-slate-900 text-white font-mono text-xs font-bold shadow-2xl border border-slate-700">
          <Check className="w-4 h-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
            Client Testimonials
          </h1>
          <p className="text-xs font-mono text-slate-500 mt-1 font-semibold">
            Add and manage client reviews displayed in the rotating Testimonials section on the homepage.
          </p>
        </div>

        <button
          onClick={() => navigate('/admin/testimonials/new')}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white font-bold text-xs font-display uppercase tracking-wider hover:bg-sky-500 transition-all shadow-md cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>+ Add Testimonial</span>
        </button>
      </div>

      {/* Filter & Search */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
        <div className="flex items-center gap-1.5">
          {(['All', 'Published', 'Draft'] as FilterTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === tab
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search client or review..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-900 placeholder-slate-400 focus:outline-none focus:border-sky-500 font-medium"
          />
        </div>
      </div>

      {/* Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm overflow-hidden">
        {loading ? (
          <div className="py-16 text-center text-xs font-mono text-slate-400">
            Loading testimonials...
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <MessageSquareQuote className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-700">No testimonials found</p>
            <p className="text-xs font-mono text-slate-400 mt-1 mb-4">
              Add your first client review to show it on the homepage.
            </p>
            <button
              onClick={() => navigate('/admin/testimonials/new')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white font-mono text-xs font-bold hover:bg-sky-500 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Testimonial</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                  <th className="pb-3 font-semibold">Client</th>
                  <th className="pb-3 font-semibold">Rating</th>
                  <th className="pb-3 font-semibold">Review</th>
                  <th className="pb-3 font-semibold">Order</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-4 pr-4">
                      <div>
                        <span className="text-sm font-bold text-slate-900 block">
                          {item.clientName}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {item.companyOrRole || 'Client'}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star
                            key={s}
                            className={`w-3.5 h-3.5 ${
                              s <= item.rating
                                ? 'text-amber-400 fill-amber-400'
                                : 'text-slate-200 fill-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </td>

                    <td className="py-4 pr-4 max-w-md">
                      <p className="text-xs text-slate-600 line-clamp-2 font-medium">
                        {item.review}
                      </p>
                    </td>

                    <td className="py-4 pr-4">
                      <span className="text-xs font-mono font-bold text-slate-600">
                        #{item.displayOrder ?? 1}
                      </span>
                    </td>

                    <td className="py-4 pr-4">
                      <button
                        onClick={() => handleTogglePublish(item.id)}
                        disabled={actionLoading}
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                          item.status === 'Published'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                            : 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                        }`}
                      >
                        {item.status === 'Published' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                        )}
                        <span>{item.status}</span>
                      </button>
                    </td>

                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => navigate(`/admin/testimonials/edit/${item.id}`)}
                          className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
                          title="Edit Testimonial"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(item)}
                          className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors cursor-pointer"
                          title="Delete Testimonial"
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
                Delete Testimonial?
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Are you sure you want to delete the review by{' '}
              <strong className="text-slate-900">{deleteTarget.clientName}</strong>?
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-mono font-bold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                disabled={actionLoading}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-mono font-bold text-white cursor-pointer"
              >
                {actionLoading ? 'Deleting...' : 'Delete Permanently'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
