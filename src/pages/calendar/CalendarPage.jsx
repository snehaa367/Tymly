import React, { useState } from 'react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Clock,
  Sparkles,
  MapPin,
  Tag
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';

export const CalendarPage = () => {
  const { holidays, lectures, reminders } = useSchedule();
  const [currentMonth, setCurrentMonth] = useState('November 2026');
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [filterType, setFilterType] = useState('all');

  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '2026-11-20',
    type: 'Academic Event',
    room: 'Turing Hall',
  });

  // Calendar event list
  const [events, setEvents] = useState([
    { id: 'ev_1', title: 'Mid-Semester Examinations Commencement', date: '2026-11-16', type: 'Exam', color: 'rose' },
    { id: 'ev_2', title: 'ACM Collegiate Programming Contest Prelims', date: '2026-11-18', type: 'Academic Event', color: 'indigo' },
    { id: 'ev_3', title: 'Datadog & Netflix Scalable Architecture Seminar', date: '2026-11-19', type: 'Seminar', color: 'purple' },
    { id: 'ev_4', title: 'Lab 3: gRPC Stream Protocol Due', date: '2026-11-18', type: 'Deadline', color: 'amber' },
    { id: 'ev_5', title: 'Thanksgiving & Fall Break Recess', date: '2026-11-26', type: 'Holiday', color: 'emerald' },
  ]);

  const handleAddEvent = (e) => {
    e.preventDefault();
    setEvents((prev) => [
      ...prev,
      {
        id: `ev_${Date.now()}`,
        ...newEvent,
        color: newEvent.type === 'Exam' ? 'rose' : newEvent.type === 'Holiday' ? 'emerald' : 'indigo',
      },
    ]);
    setIsEventModalOpen(false);
    toast.success('Calendar event saved!');
  };

  const filteredEvents = events.filter((e) => filterType === 'all' || e.type === filterType);

  // Generate 30 days for November 2026
  const daysInMonth = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Registry Synchronization</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            Academic Calendar & Key Dates
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            Exam milestones, project submission deadlines, and university recess schedules.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsEventModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Add Event</span>
          </button>
        </div>
      </div>

      {/* 2. Month Selector & Filters */}
      <div className="bg-white p-4 rounded-2xl border border-tymly-border shadow-subtle flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <button className="p-1.5 rounded-lg border border-tymly-border hover:bg-slate-50">
            <ChevronLeft className="w-4 h-4 text-tymly-muted" />
          </button>
          <span className="font-heading font-bold text-sm text-tymly-text px-2">{currentMonth}</span>
          <button className="p-1.5 rounded-lg border border-tymly-border hover:bg-slate-50">
            <ChevronRight className="w-4 h-4 text-tymly-muted" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-tymly-muted" />
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-tymly-border bg-slate-50 font-medium text-tymly-text"
          >
            <option value="all">All Events & Milestones</option>
            <option value="Exam">Examinations</option>
            <option value="Deadline">Deadlines</option>
            <option value="Holiday">Holidays</option>
            <option value="Academic Event">Academic Events</option>
          </select>
        </div>
      </div>

      {/* 3. Calendar Grid & Upcoming Events List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Month Visual Grid */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
          {/* Weekday headers */}
          <div className="grid grid-cols-7 text-center font-heading font-bold text-xs text-tymly-muted pb-3 mb-2 border-b border-tymly-border">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-2">
            {/* Nov 1, 2026 starts on Sunday (offset 0) */}
            {daysInMonth.map((day) => {
              const dateStr = `2026-11-${String(day).padStart(2, '0')}`;
              const dayEvents = events.filter((e) => e.date === dateStr);
              const isToday = day === 12;

              return (
                <div
                  key={day}
                  className={`min-h-[75px] p-2 rounded-2xl border text-xs flex flex-col justify-between transition-colors ${
                    isToday
                      ? 'border-primary bg-indigo-50/40 ring-1 ring-primary'
                      : 'border-slate-100 bg-slate-50/30 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                        isToday ? 'bg-primary text-white' : 'text-tymly-text'
                      }`}
                    >
                      {day}
                    </span>
                    {dayEvents.length > 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                  </div>

                  <div className="space-y-1 mt-1">
                    {dayEvents.slice(0, 2).map((ev) => (
                      <div
                        key={ev.id}
                        className={`text-[9px] font-semibold truncate px-1.5 py-0.5 rounded ${
                          ev.color === 'rose'
                            ? 'bg-rose-100 text-rose-700'
                            : ev.color === 'emerald'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-indigo-100 text-primary'
                        }`}
                        title={ev.title}
                      >
                        {ev.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming List & Holidays */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <h3 className="font-heading font-bold text-base text-tymly-text mb-1">
              Events This Month
            </h3>
            <p className="text-xs text-tymly-muted mb-4">Chronological list of milestones</p>

            <div className="space-y-3">
              {filteredEvents.map((ev) => (
                <div key={ev.id} className="p-3.5 rounded-xl bg-slate-50 border border-tymly-border space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-tymly-muted">{ev.date}</span>
                    <Badge variant={ev.color === 'rose' ? 'danger' : ev.color === 'emerald' ? 'success' : 'indigo'} size="sm">
                      {ev.type}
                    </Badge>
                  </div>
                  <h5 className="font-bold text-xs text-tymly-text">{ev.title}</h5>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modal: Add Event */}
      <Modal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        title="Schedule Academic Event"
        subtitle="Add a milestone, submission deadline or seminar to your calendar."
      >
        <form onSubmit={handleAddEvent} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Event Title</label>
            <input
              type="text"
              required
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              placeholder="e.g. Distributed Systems Final Project Demo"
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Date</label>
              <input
                type="date"
                required
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Type</label>
              <select
                value={newEvent.type}
                onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
              >
                <option value="Academic Event">Academic Event</option>
                <option value="Exam">Examination</option>
                <option value="Deadline">Submission Deadline</option>
                <option value="Holiday">Institutional Holiday</option>
                <option value="Seminar">Seminar / Workshop</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-tymly-border">
            <button
              type="button"
              onClick={() => setIsEventModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-tymly-muted hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl"
            >
              Save Event
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

