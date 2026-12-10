import React, { useState } from 'react';
import {
  Sparkles,
  Plus,
  Search,
  Filter,
  Calendar,
  User,
  Trash2,
  AlertCircle
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';

export const AnnouncementsPage = () => {
  const { announcements, createAnnouncement, deleteAnnouncement } = useSchedule();
  const { currentRole, currentUser } = useAuth();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [newAnn, setNewAnn] = useState({
    title: '',
    category: 'Examinations',
    content: '',
    important: false,
    author: `${currentUser?.name} (${currentRole.toUpperCase()})`,
    targetRoles: ['all'],
  });

  const handleCreate = (e) => {
    e.preventDefault();
    createAnnouncement(newAnn);
    setIsModalOpen(false);
    setNewAnn({
      title: '',
      category: 'Examinations',
      content: '',
      important: false,
      author: `${currentUser?.name} (${currentRole.toUpperCase()})`,
      targetRoles: ['all'],
    });
  };

  const filteredAnnouncements = announcements.filter((a) => {
    const matchesSearch =
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || a.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const canPost = currentRole === 'admin' || currentRole === 'faculty';

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Broadcast Feed</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            Institutional Bulletins & Notices
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            Exam schedules, university guest lectures, library maintenance and campus affairs.
          </p>
        </div>

        {canPost && (
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Publish Announcement</span>
          </button>
        )}
      </div>

      {/* 2. Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-tymly-border shadow-subtle flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-3.5 h-3.5 text-tymly-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search bulletins..."
            className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-tymly-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary text-xs"
          />
        </div>

        <div className="flex items-center gap-2">
          <span>Category:</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-tymly-border bg-slate-50 font-medium text-tymly-text"
          >
            <option value="all">All Categories</option>
            <option value="Examinations">Examinations</option>
            <option value="Academic Seminars">Academic Seminars</option>
            <option value="Campus Facilities">Campus Facilities</option>
            <option value="Institutional Notice">Institutional Notices</option>
          </select>
        </div>
      </div>

      {/* 3. Bulletins Feed */}
      <div className="space-y-4">
        {filteredAnnouncements.map((ann) => (
          <div
            key={ann.id}
            className={`p-6 rounded-3xl border transition-all card-hover ${
              ann.important
                ? 'bg-rose-50/20 border-rose-200'
                : 'bg-white border-tymly-border shadow-subtle'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Badge variant={ann.important ? 'danger' : 'indigo'} size="sm">
                  {ann.category}
                </Badge>
                {ann.important && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> High Priority
                  </span>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-tymly-muted">
                <span className="flex items-center gap-1 font-mono">
                  <Calendar className="w-3.5 h-3.5" /> {ann.date}
                </span>
                {canPost && (
                  <button
                    onClick={() => deleteAnnouncement(ann.id)}
                    className="text-tymly-muted hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                    title="Delete Notice"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <h3 className="font-heading font-bold text-lg text-tymly-text mb-2">
              {ann.title}
            </h3>

            <p className="text-xs sm:text-sm text-tymly-muted leading-relaxed">
              {ann.content}
            </p>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-tymly-muted">
              <span className="font-medium text-slate-700">Issued by: {ann.author}</span>
              <span className="text-[11px] text-primary">Target: Campus Community</span>
            </div>
          </div>
        ))}
      </div>

      {/* Modal: New Announcement */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Broadcast Campus Notice"
        subtitle="Publish to student, faculty and administrative feeds."
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Headline</label>
            <input
              type="text"
              required
              value={newAnn.title}
              onChange={(e) => setNewAnn({ ...newAnn, title: e.target.value })}
              placeholder="e.g. Schedule Update for Fall Exam Revision"
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Category</label>
            <select
              value={newAnn.category}
              onChange={(e) => setNewAnn({ ...newAnn, category: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
            >
              <option value="Examinations">Examinations</option>
              <option value="Academic Seminars">Academic Seminars</option>
              <option value="Campus Facilities">Campus Facilities</option>
              <option value="Institutional Notice">Institutional Notice</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Notice Body</label>
            <textarea
              rows={4}
              required
              value={newAnn.content}
              onChange={(e) => setNewAnn({ ...newAnn, content: e.target.value })}
              placeholder="Enter announcement text..."
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="new-ann-imp"
              checked={newAnn.important}
              onChange={(e) => setNewAnn({ ...newAnn, important: e.target.checked })}
              className="rounded text-primary focus:ring-primary"
            />
            <label htmlFor="new-ann-imp" className="text-xs font-medium text-tymly-text">
              Mark as High Priority Banner
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-tymly-border">
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-tymly-muted hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl"
            >
              Publish Notice
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

