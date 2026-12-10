import React, { useState } from 'react';
import {
  Bell,
  Plus,
  Volume2,
  VolumeX,
  CheckCircle2,
  Trash2,
  Clock,
  Sparkles,
  Tag,
  AlertTriangle
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';

export const RemindersPage = () => {
  const {
    reminders,
    addReminder,
    toggleReminderComplete,
    deleteReminder,
    playAlertSound,
    lectures
  } = useSchedule();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterPriority, setFilterPriority] = useState('all');

  const [newRem, setNewRem] = useState({
    title: '',
    subject: lectures[0]?.subject || 'Distributed Systems',
    dueDate: '2026-11-16T09:00',
    priority: 'high',
    soundAlert: true,
    notificationOffsetMin: 30,
    tags: ['Academic'],
  });

  const handleAdd = (e) => {
    e.preventDefault();
    addReminder(newRem);
    setIsModalOpen(false);
    setNewRem({
      title: '',
      subject: lectures[0]?.subject || 'Distributed Systems',
      dueDate: '2026-11-16T09:00',
      priority: 'high',
      soundAlert: true,
      notificationOffsetMin: 30,
      tags: ['Academic'],
    });
  };

  const filteredReminders = reminders.filter(
    (r) => filterPriority === 'all' || r.priority === filterPriority
  );

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Smart Timing Engine</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            Intelligent Lecture Reminders
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            Sound alert notifications, assignment lead-time warnings, and priority revision cues.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              playAlertSound();
              toast.success('Audible reminder chime tested! 🔔');
            }}
            className="px-3 py-2.5 rounded-xl border border-tymly-border hover:bg-slate-50 text-xs font-semibold text-tymly-text transition-all flex items-center gap-1.5"
            title="Test Web Audio Reminder Ping"
          >
            <Volume2 className="w-4 h-4 text-primary" />
            <span>Test Sound Ping</span>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Create Reminder</span>
          </button>
        </div>
      </div>

      {/* 2. Priority Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-tymly-border shadow-subtle flex items-center justify-between text-xs">
        <span className="font-semibold text-tymly-muted">
          Showing {filteredReminders.length} Active & Completed Reminders
        </span>
        <div className="flex items-center gap-2">
          <span>Priority:</span>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-tymly-border bg-slate-50 font-medium text-tymly-text"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* 3. Reminders List */}
      <div className="space-y-3">
        {filteredReminders.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-3xl border border-tymly-border text-xs text-tymly-muted">
            No reminders found in this category.
          </div>
        ) : (
          filteredReminders.map((rem) => {
            const isCompleted = rem.completed;
            const priorityVariant =
              rem.priority === 'urgent'
                ? 'danger'
                : rem.priority === 'high'
                ? 'warning'
                : rem.priority === 'medium'
                ? 'indigo'
                : 'neutral';

            return (
              <div
                key={rem.id}
                className={`p-5 rounded-3xl border transition-all card-hover flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 ${
                  isCompleted ? 'bg-slate-50 border-tymly-border opacity-70' : 'bg-white border-tymly-border'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <button
                    onClick={() => toggleReminderComplete(rem.id)}
                    className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                      isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 hover:border-primary'
                    }`}
                  >
                    {isCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </button>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className={`text-sm font-bold ${isCompleted ? 'line-through text-tymly-muted' : 'text-tymly-text'}`}>
                        {rem.title}
                      </h4>
                      <Badge variant={priorityVariant} size="sm">
                        {rem.priority.toUpperCase()}
                      </Badge>
                      {rem.soundAlert && (
                        <span className="p-1 rounded bg-indigo-50 text-primary" title="Audible Alert Active">
                          <Volume2 className="w-3 h-3" />
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-tymly-muted flex flex-wrap items-center gap-3">
                      <span>Course: <strong className="text-slate-700">{rem.subject}</strong></span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        Due: {new Date(rem.dueDate).toLocaleString()} ({rem.notificationOffsetMin}m lead warning)
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  <div className="flex items-center gap-1.5">
                    {rem.tags?.map((t, i) => (
                      <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => deleteReminder(rem.id)}
                    className="p-2 text-tymly-muted hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
                    title="Delete Reminder"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal: Add Reminder */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Intelligent Reminder"
        subtitle="Set scheduled alert with sound chime and pre-notification interval."
      >
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Reminder Title</label>
            <input
              type="text"
              required
              value={newRem.title}
              onChange={(e) => setNewRem({ ...newRem, title: e.target.value })}
              placeholder="e.g. Read Raft whitepaper section 7 before lecture"
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Subject / Course</label>
            <select
              value={newRem.subject}
              onChange={(e) => setNewRem({ ...newRem, subject: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
            >
              {lectures.map((l) => (
                <option key={l.id} value={l.subject}>{l.subject} ({l.code})</option>
              ))}
              <option value="General Study">General Academic Task</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Due Date & Time</label>
              <input
                type="datetime-local"
                required
                value={newRem.dueDate}
                onChange={(e) => setNewRem({ ...newRem, dueDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Priority</label>
              <select
                value={newRem.priority}
                onChange={(e) => setNewRem({ ...newRem, priority: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
              >
                <option value="urgent">Urgent</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Lead Alert (Minutes Prior)</label>
              <select
                value={newRem.notificationOffsetMin}
                onChange={(e) => setNewRem({ ...newRem, notificationOffsetMin: parseInt(e.target.value) || 15 })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
              >
                <option value="15">15 minutes before</option>
                <option value="30">30 minutes before</option>
                <option value="60">1 hour before</option>
                <option value="120">2 hours before</option>
              </select>
            </div>
            <div className="flex items-center pt-5">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-tymly-text">
                <input
                  type="checkbox"
                  checked={newRem.soundAlert}
                  onChange={(e) => setNewRem({ ...newRem, soundAlert: e.target.checked })}
                  className="rounded text-primary focus:ring-primary"
                />
                <span>Enable Sound Alert Chime</span>
              </label>
            </div>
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
              Schedule Reminder
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

