import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Sparkles, Star } from 'lucide-react';
import type { TestimonialStatus } from '../../types/testimonial';
import {
  createTestimonial,
  getTestimonialById,
  updateTestimonial,
} from '../../services/testimonialDb';
import { TestimonialCard } from '../../components/common/TestimonialCard';

export const AdminTestimonialFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [clientName, setClientName] = useState('');
  const [companyOrRole, setCompanyOrRole] = useState('');
  const [rating, setRating] = useState(5);
  const [review, setReview] = useState('');
  const [status, setStatus] = useState<TestimonialStatus>('Published');
  const [displayOrder, setDisplayOrder] = useState(1);

  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(isEdit);
  const [notification, setNotification] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    async function loadEdit() {
      if (!id) return;
      const existing = await getTestimonialById(id);
      if (existing) {
        setClientName(existing.clientName);
        setCompanyOrRole(existing.companyOrRole || '');
        setRating(existing.rating || 5);
        setReview(existing.review);
        setStatus(existing.status);
        setDisplayOrder(existing.displayOrder ?? 1);
      }
      setInitialLoading(false);
    }

    if (isEdit) {
      loadEdit();
    }
  }, [id, isEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName.trim()) {
      setNotification({ type: 'error', message: 'Please enter the client name.' });
      return;
    }
    if (!review.trim()) {
      setNotification({ type: 'error', message: 'Please enter the client review.' });
      return;
    }

    setLoading(true);
    setNotification(null);

    const payload = {
      clientName: clientName.trim(),
      companyOrRole: companyOrRole.trim() || undefined,
      rating,
      review: review.trim(),
      status,
      displayOrder: Number(displayOrder) || 1,
    };

    try {
      if (isEdit && id) {
        await updateTestimonial(id, payload);
        setNotification({ type: 'success', message: 'Testimonial updated successfully!' });
      } else {
        await createTestimonial(payload);
        setNotification({ type: 'success', message: 'Testimonial published to website!' });
      }

      setTimeout(() => {
        navigate('/admin/testimonials');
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
        Loading testimonial...
      </div>
    );
  }

  return (
    <div className="space-y-8 select-none">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button
            type="button"
            onClick={() => navigate('/admin/testimonials')}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold text-slate-500 hover:text-purple-700 transition-colors mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO TESTIMONIALS</span>
          </button>
          <h1 className="text-2xl sm:text-3xl font-black font-display text-slate-950 uppercase tracking-tight">
            {isEdit ? 'Edit Testimonial' : 'Add New Testimonial'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1">
            Published reviews rotate smoothly with a fade transition on the homepage.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-xs uppercase tracking-wider shadow-md transition-all cursor-pointer disabled:opacity-50"
        >
          <Sparkles className="w-4 h-4" />
          <span>{loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Publish Review'}</span>
        </button>
      </div>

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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl border border-purple-100 p-6 sm:p-8 shadow-xs space-y-5">
            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Client Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Rakesh K. Gupta"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 text-sm font-semibold focus:outline-hidden focus:border-sky-600 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Company / Designation <span className="text-slate-400 text-[10px]">(Optional)</span>
              </label>
              <input
                type="text"
                value={companyOrRole}
                onChange={(e) => setCompanyOrRole(e.target.value)}
                placeholder="e.g., Director, MedCare Clinic"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 text-sm font-semibold focus:outline-hidden focus:border-sky-600 focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Star Rating
              </label>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-300 transition-colors cursor-pointer"
                    aria-label={`Set ${star} stars`}
                  >
                    <Star
                      className={`w-5 h-5 ${
                        star <= rating
                          ? 'text-amber-400 fill-amber-400'
                          : 'text-slate-300 fill-slate-200'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-mono font-bold text-slate-600">
                  {rating} / 5
                </span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-2">
                Client Review <span className="text-rose-500">*</span>
              </label>
              <textarea
                rows={4}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Write the client feedback..."
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-950 text-sm font-semibold focus:outline-hidden focus:border-sky-600 focus:bg-white transition-all resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Display Order
                </label>
                <input
                  type="number"
                  min={1}
                  value={displayOrder}
                  onChange={(e) => setDisplayOrder(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-slate-900 focus:outline-hidden focus:border-sky-600"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-800 uppercase tracking-wider mb-1.5">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as TestimonialStatus)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-mono font-bold text-slate-900 focus:outline-hidden focus:border-sky-600 cursor-pointer"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-black text-sm uppercase tracking-wider shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? 'Saving...' : isEdit ? 'Save Changes' : 'Publish Review'}</span>
          </button>
        </form>

        {/* Live Card Preview */}
        <div className="lg:col-span-5 sticky top-24 space-y-3">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-mono font-extrabold text-sky-700 uppercase tracking-widest flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-sky-600" />
              <span>LIVE REVIEW CARD PREVIEW</span>
            </span>
          </div>

          <div className="max-w-sm">
            <TestimonialCard
              item={{
                clientName: clientName || 'Rakesh K. Gupta',
                companyOrRole: companyOrRole || undefined,
                rating,
                review:
                  review ||
                  'ADDIMS transformed our workflow with custom automation and reliable software architecture.',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
