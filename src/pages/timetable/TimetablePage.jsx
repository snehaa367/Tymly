import React, { useState } from 'react';
import {
  Clock,
  Plus,
  Calendar,
  Filter,
  Search,
  Trash2,
  Edit,
  AlertTriangle,
  User,
  MapPin,
  Sparkles,
  Layers,
  Coffee,
  Utensils,
  GraduationCap,
  Info,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { useAuth } from '../../context/AuthContext';
import { Modal } from '../../components/common/Modal';
import { ConflictAlertModal } from '../../components/common/ConflictAlertModal';
import { Badge } from '../../components/common/Badge';
import toast from 'react-hot-toast';

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Standard academic break slots defined institutionally
const ACADEMIC_BREAKS = [
  {
    id: 'break_recess',
    name: 'Morning Recess',
    startTime: '10:30',
    endTime: '11:00',
    type: 'recess',
    icon: Coffee,
    badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'break_lunch',
    name: 'Lunch Break & Faculty Hours',
    startTime: '12:30',
    endTime: '13:30',
    type: 'lunch',
    icon: Utensils,
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
];

export const TimetablePage = () => {
  const { lectures, addLecture, updateLecture, deleteLecture, checkLectureConflict, userProfile } = useSchedule();
  const { currentRole } = useAuth();

  const [viewMode, setViewMode] = useState('week'); // 'week' | 'day'
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [facultyFilter, setFacultyFilter] = useState('all');

  // Modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLecture, setEditingLecture] = useState(null);
  const [conflictModalOpen, setConflictModalOpen] = useState(false);
  const [conflictInfo, setConflictInfo] = useState(null);

  // Form State
  const initialForm = {
    subject: '',
    code: '',
    faculty: '',
    room: '',
    day: 'Monday',
    startTime: '09:00',
    endTime: '10:30',
    color: '#4F46E5',
    colorLight: '#EEF2FF',
    description: '',
    credits: 3,
    status: 'scheduled', // 'scheduled' | 'rescheduled' | 'cancelled'
    department: 'CSE',
    semester: 5,
    section: 'A',
  };
  const [formData, setFormData] = useState(initialForm);

  // Distinct list of subjects and faculties for filters
  const uniqueSubjects = Array.from(new Set(lectures.map((l) => l.subject)));
  const uniqueFaculties = Array.from(new Set(lectures.map((l) => l.faculty)));

  const isStudent = currentRole === 'student';
  const canEditSchedule = currentRole === 'faculty' || currentRole === 'admin';

  const handleOpenAdd = () => {
    if (!canEditSchedule) {
      toast.error('Schedule editing is restricted to Faculty and Administrators.');
      return;
    }
    setEditingLecture(null);
    setFormData({ ...initialForm, day: selectedDay });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (lec) => {
    if (!canEditSchedule) {
      toast.error('Schedule editing is restricted to Faculty and Administrators.');
      return;
    }
    setEditingLecture(lec);
    setFormData({
      subject: lec.subject,
      code: lec.code,
      faculty: lec.faculty,
      room: lec.room,
      day: lec.day,
      startTime: lec.startTime,
      endTime: lec.endTime,
      color: lec.color,
      colorLight: lec.colorLight || '#EEF2FF',
      description: lec.description || '',
      credits: lec.credits || 3,
      status: lec.status || 'scheduled',
      department: lec.department || 'CSE',
      semester: lec.semester || 5,
      section: lec.section || 'A',
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    // Check conflict first!
    const conflictResult = checkLectureConflict(formData, editingLecture ? editingLecture.id : null);

    if (conflictResult.hasConflict) {
      setConflictInfo(conflictResult);
      setConflictModalOpen(true);
      return; // Stop saving to prevent unsanctioned collision
    }

    saveLectureSchedule();
  };

  const saveLectureSchedule = () => {
    if (editingLecture) {
      const res = updateLecture(editingLecture.id, formData);
      if (res.success) {
        setIsModalOpen(false);
        setEditingLecture(null);
        toast.success('Lecture updated successfully.');
      }
    } else {
      const res = addLecture(formData);
      if (res.success) {
        setIsModalOpen(false);
        toast.success('New lecture slot scheduled.');
      }
    }
  };

  // Filtered lectures
  const filteredLectures = lectures.filter((lec) => {
    const matchesSubject = subjectFilter === 'all' || lec.subject === subjectFilter;
    const matchesFaculty = facultyFilter === 'all' || lec.faculty === facultyFilter;
    return matchesSubject && matchesFaculty;
  });

  return (
    <div className="space-y-6">
      {/* 1. Header with Role Badges & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Collision Guard Active</span>
            </div>
            {isStudent ? (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
                <GraduationCap className="w-3.5 h-3.5 text-primary" />
                CSE Sem 5 - Sec A (Cohort View)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Instructor & Coordinator Edit Access
              </span>
            )}
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            Smart Academic Timetable
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            Weekly class schedule with real-time room, instructor overlap validation, and scheduled break intervals.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Day / Week View Mode Toggle */}
          <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold">
            <button
              onClick={() => setViewMode('week')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                viewMode === 'week' ? 'bg-white text-primary shadow-subtle' : 'text-tymly-muted hover:text-tymly-text'
              }`}
            >
              Weekly Grid
            </button>
            <button
              onClick={() => setViewMode('day')}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                viewMode === 'day' ? 'bg-white text-primary shadow-subtle' : 'text-tymly-muted hover:text-tymly-text'
              }`}
            >
              Daily View
            </button>
          </div>

          {canEditSchedule && (
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Schedule Lecture</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-tymly-border shadow-subtle flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5 font-semibold text-tymly-muted">
            <Filter className="w-3.5 h-3.5 text-primary" />
            <span>Filters:</span>
          </div>

          {/* Subject Filter */}
          <select
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-tymly-border bg-slate-50 font-medium text-tymly-text focus:outline-none"
          >
            <option value="all">All Subjects ({uniqueSubjects.length})</option>
            {uniqueSubjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          {/* Faculty Filter */}
          <select
            value={facultyFilter}
            onChange={(e) => setFacultyFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-tymly-border bg-slate-50 font-medium text-tymly-text focus:outline-none"
          >
            <option value="all">All Faculty ({uniqueFaculties.length})</option>
            {uniqueFaculties.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        {/* Day selection tabs when in Day View */}
        {viewMode === 'day' && (
          <div className="flex items-center gap-1 overflow-x-auto">
            {WEEKDAYS.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  selectedDay === day
                    ? 'bg-primary text-white'
                    : 'text-tymly-muted hover:bg-slate-100 hover:text-tymly-text'
                }`}
              >
                {day}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Timetable Display: Day View or Week Grid */}
      {viewMode === 'day' ? (
        /* Daily View */
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
          <div className="flex items-center justify-between mb-4 border-b border-tymly-border pb-3">
            <div>
              <h3 className="font-heading font-bold text-lg text-tymly-text">
                Schedule for {selectedDay}
              </h3>
              <p className="text-xs text-tymly-muted">Department of Computer Science & Engineering — Section A</p>
            </div>
            <span className="text-xs text-tymly-muted">
              {filteredLectures.filter((l) => l.day === selectedDay).length} Scheduled Sessions
            </span>
          </div>

          <div className="space-y-3">
            {/* Combine lectures and break slots for the day view */}
            {(() => {
              const dayLectures = filteredLectures
                .filter((l) => l.day === selectedDay)
                .map((l) => ({ ...l, isBreak: false }));

              const breakSlots = ACADEMIC_BREAKS.map((b) => ({
                id: `break_${selectedDay}_${b.id}`,
                subject: b.name,
                code: b.type === 'lunch' ? 'LUNCH' : 'RECESS',
                startTime: b.startTime,
                endTime: b.endTime,
                isBreak: true,
                breakType: b.type,
                badgeColor: b.badgeColor,
                icon: b.icon,
              }));

              const allDayItems = [...dayLectures, ...breakSlots].sort((a, b) =>
                a.startTime.localeCompare(b.startTime)
              );

              if (dayLectures.length === 0) {
                return (
                  <div className="p-12 text-center text-xs text-tymly-muted">
                    No classes scheduled for {selectedDay}.
                  </div>
                );
              }

              return allDayItems.map((item) => {
                if (item.isBreak) {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs ${item.badgeColor} border-dashed`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-xl bg-white/80 flex items-center justify-center shadow-sm">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="font-bold text-xs">{item.subject}</p>
                          <p className="text-[11px] opacity-80">Institutional Campus Recess</p>
                        </div>
                      </div>
                      <span className="font-mono font-bold text-xs">
                        {item.startTime} – {item.endTime}
                      </span>
                    </div>
                  );
                }

                const lec = item;
                return (
                  <div
                    key={lec.id}
                    className="p-5 rounded-2xl border border-tymly-border hover:shadow-subtle transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 card-hover"
                    style={{ borderLeftColor: lec.color, borderLeftWidth: '6px' }}
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-indigo-50">
                          {lec.code}
                        </span>
                        <h4 className="font-bold text-base text-tymly-text">{lec.subject}</h4>
                        {lec.status === 'rescheduled' && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                            Rescheduled
                          </span>
                        )}
                        {lec.status === 'cancelled' && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                            Cancelled
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-tymly-muted flex flex-wrap items-center gap-3">
                        <span className="flex items-center gap-1 font-medium text-slate-700">
                          <User className="w-3.5 h-3.5 text-primary" />
                          {lec.faculty}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-tymly-muted" />
                          {lec.room}
                        </span>
                        {lec.description && (
                          <>
                            <span>•</span>
                            <span className="italic truncate max-w-md">{lec.description}</span>
                          </>
                        )}
                      </p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                      <div className="text-right">
                        <span className="text-sm font-bold font-mono text-tymly-text">
                          {lec.startTime} – {lec.endTime}
                        </span>
                        <span className="block text-[10px] text-tymly-muted">{lec.credits} Credits</span>
                      </div>

                      {canEditSchedule && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleOpenEdit(lec)}
                            className="p-2 text-tymly-muted hover:text-primary rounded-xl hover:bg-indigo-50 transition-colors"
                            title="Edit Timing"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Delete lecture slot for ${lec.subject}?`)) {
                                deleteLecture(lec.id);
                                toast.success('Lecture removed.');
                              }
                            }}
                            className="p-2 text-tymly-muted hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
                            title="Delete Lecture"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        </div>
      ) : (
        /* Weekly View Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
          {WEEKDAYS.slice(0, 5).map((day) => {
            const dayLectures = filteredLectures
              .filter((l) => l.day === day)
              .sort((a, b) => a.startTime.localeCompare(b.startTime));

            return (
              <div
                key={day}
                className="bg-white rounded-3xl p-4 border border-tymly-border shadow-subtle flex flex-col justify-between min-h-[460px]"
              >
                <div>
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-tymly-border">
                    <span className="font-heading font-bold text-sm text-tymly-text">{day}</span>
                    <span className="text-[11px] font-semibold text-tymly-muted px-2 py-0.5 rounded-full bg-slate-100">
                      {dayLectures.length} Classes
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {/* Morning Recess Card */}
                    <div className="p-2 rounded-xl bg-amber-50/70 border border-amber-200/80 text-[10px] text-amber-800 flex items-center justify-between">
                      <span className="font-medium flex items-center gap-1">
                        <Coffee className="w-3 h-3 text-amber-600" /> Morning Recess
                      </span>
                      <span className="font-mono font-semibold">10:30-11:00</span>
                    </div>

                    {dayLectures.length === 0 ? (
                      <div className="p-6 text-center text-xs text-tymly-muted">
                        No scheduled lectures
                      </div>
                    ) : (
                      dayLectures.map((lec) => (
                        <div
                          key={lec.id}
                          className="p-3 rounded-2xl border text-xs card-hover space-y-1.5"
                          style={{
                            borderColor: `${lec.color}40`,
                            backgroundColor: `${lec.color}08`,
                            borderLeftWidth: '4px',
                            borderLeftColor: lec.color,
                          }}
                        >
                          <div className="flex items-start justify-between">
                            <span
                              className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
                              style={{ backgroundColor: `${lec.color}20`, color: lec.color }}
                            >
                              {lec.code}
                            </span>
                            {canEditSchedule && (
                              <div className="flex items-center gap-1">
                                <button
                                  onClick={() => handleOpenEdit(lec)}
                                  className="text-tymly-muted hover:text-primary p-0.5"
                                  title="Edit"
                                >
                                  <Edit className="w-3 h-3" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`Delete slot for ${lec.subject}?`)) {
                                      deleteLecture(lec.id);
                                    }
                                  }}
                                  className="text-tymly-muted hover:text-rose-600 p-0.5"
                                  title="Delete"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            )}
                          </div>

                          <h5 className="font-bold text-tymly-text line-clamp-1">{lec.subject}</h5>

                          <p className="text-[11px] text-tymly-muted flex items-center gap-1 font-mono font-medium">
                            <Clock className="w-3 h-3" />
                            {lec.startTime} – {lec.endTime}
                          </p>

                          <div className="flex items-center justify-between text-[10px] text-tymly-muted pt-1">
                            <span className="truncate">📍 {lec.room}</span>
                            <span className="truncate font-medium">{lec.faculty?.split(' ')[1] || lec.faculty}</span>
                          </div>
                        </div>
                      ))
                    )}

                    {/* Lunch Break Card */}
                    <div className="p-2 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-[10px] text-emerald-800 flex items-center justify-between">
                      <span className="font-medium flex items-center gap-1">
                        <Utensils className="w-3 h-3 text-emerald-600" /> Lunch Break
                      </span>
                      <span className="font-mono font-semibold">12:30-13:30</span>
                    </div>
                  </div>
                </div>

                {canEditSchedule && (
                  <button
                    onClick={() => {
                      setSelectedDay(day);
                      setFormData({ ...initialForm, day });
                      setEditingLecture(null);
                      setIsModalOpen(true);
                    }}
                    className="w-full mt-4 py-2 rounded-xl text-xs font-semibold text-primary hover:bg-indigo-50 border border-dashed border-indigo-200 transition-colors flex items-center justify-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Slot</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Add or Edit Lecture */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingLecture ? 'Edit Lecture Schedule' : 'Schedule New Lecture'}
        subtitle="Automatic conflict detection validates your start and end timings."
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Subject Title</label>
            <input
              type="text"
              required
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="e.g. Distributed Systems & Cloud Computing"
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Course Code</label>
              <input
                type="text"
                required
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                placeholder="e.g. CS-401"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Credits</label>
              <input
                type="number"
                min="1"
                max="6"
                required
                value={formData.credits}
                onChange={(e) => setFormData({ ...formData, credits: parseInt(e.target.value) || 3 })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Faculty Name</label>
              <input
                type="text"
                required
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                placeholder="e.g. Dr. Evelyn Reed"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Classroom / Lab</label>
              <input
                type="text"
                required
                value={formData.room}
                onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                placeholder="e.g. Hall B-204"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Weekday</label>
              <select
                value={formData.day}
                onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
              >
                {WEEKDAYS.map((day) => (
                  <option key={day} value={day}>{day}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Start Time</label>
              <input
                type="time"
                required
                value={formData.startTime}
                onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">End Time</label>
              <input
                type="time"
                required
                value={formData.endTime}
                onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Subject Color Accent</label>
            <div className="flex items-center gap-3">
              {[
                { color: '#4F46E5', name: 'Indigo' },
                { color: '#7C3AED', name: 'Purple' },
                { color: '#0891B2', name: 'Cyan' },
                { color: '#059669', name: 'Emerald' },
                { color: '#D97706', name: 'Amber' },
                { color: '#DB2777', name: 'Pink' },
              ].map((c) => (
                <button
                  key={c.color}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: c.color })}
                  className={`w-7 h-7 rounded-full transition-transform ${
                    formData.color === c.color ? 'ring-2 ring-offset-2 ring-primary scale-110' : ''
                  }`}
                  style={{ backgroundColor: c.color }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Syllabus / Lecture Notes</label>
            <textarea
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Topic summary or lab requirements..."
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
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
              className="px-5 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-sm"
            >
              {editingLecture ? 'Update Lecture' : 'Validate & Save'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Collision Guard Modal (Requirement #9) */}
      <ConflictAlertModal
        isOpen={conflictModalOpen}
        onClose={() => setConflictModalOpen(false)}
        conflictInfo={conflictInfo}
        candidateLecture={formData}
        onForceOverride={() => {
          saveLectureSchedule();
          setConflictModalOpen(false);
          setIsModalOpen(false);
          toast.success('Lecture forced and saved.');
        }}
      />
    </div>
  );
};
