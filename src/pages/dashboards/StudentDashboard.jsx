import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Plus,
  FileText,
  Bell,
  BookOpen,
  MapPin,
  User,
  ExternalLink,
  ChevronRight,
  Coffee,
  Paperclip,
  Check,
  X,
  FileCheck,
  Layers,
  Upload
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchedule } from '../../context/ScheduleContext';
import { StatCard } from '../../components/common/StatCard';
import { CountdownTimer } from '../../components/common/CountdownTimer';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';

export const StudentDashboard = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { lectures, attendance, leaves, announcements, reminders, holidays, notifications, applyForLeave } = useSchedule();

  // View state
  const [scheduleView, setScheduleView] = useState('today'); // 'today' | 'week'
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
  const [leaveForm, setLeaveForm] = useState({
    type: 'Medical Leave',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    reason: '',
    documentName: 'Medical_Certificate_Aarav.pdf',
    documentSize: '1.4 MB',
  });

  // Time-based greeting
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? 'Good morning' : currentHour < 18 ? 'Good afternoon' : 'Good evening';

  // Format today's day of week
  const todayName = 'Monday'; // Demo anchor
  const activeDay = scheduleView === 'today' ? todayName : selectedDay;
  const activeDayLectures = lectures.filter((l) => l.day.toLowerCase() === activeDay.toLowerCase());
  const nextLecture = activeDayLectures[0] || lectures[0];

  // Dynamic Overall Attendance Calculations (No hardcoding)
  const totalClassesAttended = attendance.reduce((acc, curr) => acc + curr.attended, 0);
  const totalClassesConducted = attendance.reduce((acc, curr) => acc + curr.totalClasses, 0);
  const totalClassesMissed = Math.max(0, totalClassesConducted - totalClassesAttended);
  const overallPercentage = totalClassesConducted > 0
    ? Number(((totalClassesAttended / totalClassesConducted) * 100).toFixed(1))
    : 85.0;

  // Exact dynamic safe-to-skip calculation
  // To stay >= 75%: attended / (conducted + skip) >= 0.75  =>  skip <= (attended - 0.75 * conducted) / 0.75
  const safeToSkipClasses = overallPercentage >= 75
    ? Math.max(0, Math.floor((totalClassesAttended - 0.75 * totalClassesConducted) / 0.75))
    : 0;

  // If < 75%: classes needed to attend consecutively to reach 75%: (attended + x) / (conducted + x) >= 0.75 => x >= (0.75*conducted - attended) / 0.25
  const classesNeededToRecover = overallPercentage < 75
    ? Math.max(0, Math.ceil((0.75 * totalClassesConducted - totalClassesAttended) / 0.25))
    : 0;

  // Student specific leaves
  const studentLeaves = leaves.filter((l) => l.applicantRole === 'student');

  // Academic calendar upcoming events
  const upcomingEvents = [
    { title: 'Mid-Term Exam Week Begins', date: 'Dec 08, 2026', type: 'Exam', color: 'bg-rose-50 text-rose-700 border-rose-200' },
    { title: 'Distributed Systems Project Sprint 2', date: 'Nov 28, 2026', type: 'Assignment', color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { title: 'Fall Thanksgiving Recess', date: 'Nov 26 – Nov 28', type: 'Holiday', color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { title: 'ACM ICPC Collegiate Programming Prelims', date: 'Nov 30, 2026', type: 'Competition', color: 'bg-purple-50 text-purple-700 border-purple-200' },
  ];

  const handleApplyLeave = (e) => {
    e.preventDefault();
    if (!leaveForm.reason.trim()) {
      toast.error('Please state a reason for your leave.');
      return;
    }
    applyForLeave({
      applicantName: currentUser?.name || 'Aarav Sharma',
      applicantRole: 'student',
      applicantId: currentUser?.id || 'usr_student_01',
      ...leaveForm,
    });
    setIsLeaveModalOpen(false);
    setLeaveForm({
      type: 'Medical Leave',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      reason: '',
      documentName: 'Medical_Certificate_Aarav.pdf',
      documentSize: '1.4 MB',
    });
  };

  return (
    <div className="space-y-6">
      {/* 1. Greeting & Profile Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div className="flex items-start sm:items-center gap-4">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'}
            alt={currentUser?.name}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-indigo-200 shadow-sm shrink-0"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{currentUser?.department || 'Computer Science & Engineering'} • Semester 5 • Section A</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-tymly-text tracking-tight">
              {greeting}, {currentUser?.name?.split(' ')[0] || 'Aarav'}! 👋
            </h2>
            <p className="text-xs sm:text-sm text-tymly-muted mt-0.5">
              Roll No: <strong className="text-tymly-text font-mono font-bold">CS-2024-8841</strong> • Advisor: <strong>Prof. Priya Mehta</strong> • Today: <strong className="text-primary">{activeDayLectures.length} classes scheduled</strong>
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsLeaveModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Apply for Leave</span>
          </button>
          <button
            onClick={() => navigate('/timetable')}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-tymly-border text-xs font-semibold text-tymly-text transition-all flex items-center gap-1.5"
          >
            <Clock className="w-4 h-4 text-primary" />
            <span>My Timetable</span>
          </button>
        </div>
      </div>

      {/* 2. Top Metric Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Classes"
          value={`${activeDayLectures.length} Lectures`}
          subtext={`Next: ${nextLecture?.subject?.split('&')[0] || 'Distributed Systems'} at ${nextLecture?.startTime || '09:00'}`}
          icon={Clock}
          colorVariant="indigo"
          badge={`${activeDay} Schedule`}
        />
        <StatCard
          title="Overall Attendance"
          value={`${overallPercentage}%`}
          subtext={`${totalClassesAttended} Attended / ${totalClassesConducted} Conducted (${totalClassesMissed} Missed)`}
          icon={CheckCircle2}
          colorVariant={overallPercentage >= 75 ? 'emerald' : 'rose'}
          badge={overallPercentage >= 75 ? 'In Safe Zone (≥75%)' : 'Critical Warning (<75%)'}
        />
        <StatCard
          title="Safe Classes to Skip"
          value={overallPercentage >= 75 ? `${safeToSkipClasses} Classes` : '0 (At Risk)'}
          subtext={
            overallPercentage >= 75
              ? 'Buffer before falling below 75%'
              : `Must attend ${classesNeededToRecover} classes to recover`
          }
          icon={overallPercentage >= 75 ? FileCheck : AlertTriangle}
          colorVariant={overallPercentage >= 75 ? 'emerald' : 'rose'}
        />
        <StatCard
          title="Leave Requests"
          value={`${studentLeaves.length} Filed`}
          subtext={`${studentLeaves.filter((l) => l.status === 'Approved').length} Approved, ${studentLeaves.filter((l) => l.status === 'Pending').length} Pending`}
          icon={FileText}
          colorVariant="purple"
        />
      </div>

      {/* 3. Live Countdown Ticker */}
      <CountdownTimer nextLecture={nextLecture} />

      {/* 4. Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Timetable, Break Timings & Subject Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Timetable Card with Day/Week Toggle */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-heading font-bold text-lg text-tymly-text">
                    {scheduleView === 'today' ? "Today's Timetable" : `Timetable: ${activeDay}`}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-indigo-50 text-primary border border-indigo-200">
                    CSE Sem 5 - Sec A
                  </span>
                </div>
                <p className="text-xs text-tymly-muted">Classes, break intervals, rooms, and instructor details</p>
              </div>

              {/* View switchers */}
              <div className="flex items-center gap-2">
                <div className="bg-slate-100 p-1 rounded-xl flex items-center text-xs font-semibold">
                  <button
                    onClick={() => setScheduleView('today')}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      scheduleView === 'today' ? 'bg-white text-primary shadow-subtle' : 'text-tymly-muted hover:text-tymly-text'
                    }`}
                  >
                    Today
                  </button>
                  <button
                    onClick={() => setScheduleView('week')}
                    className={`px-3 py-1 rounded-lg transition-colors ${
                      scheduleView === 'week' ? 'bg-white text-primary shadow-subtle' : 'text-tymly-muted hover:text-tymly-text'
                    }`}
                  >
                    Day-by-Day
                  </button>
                </div>

                <button
                  onClick={() => navigate('/timetable')}
                  className="text-xs font-semibold text-primary hover:underline flex items-center gap-0.5"
                >
                  <span>Weekly Matrix</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Day Selector Pills if in Week Mode */}
            {scheduleView === 'week' && (
              <div className="flex flex-wrap gap-1.5 mb-4 p-2 bg-slate-50 rounded-2xl border border-tymly-border">
                {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map((d) => (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(d)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                      activeDay === d ? 'bg-primary text-white shadow-sm' : 'text-tymly-muted hover:bg-white hover:text-tymly-text'
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            )}

            {/* Schedule Items with Scheduled Breaks */}
            <div className="space-y-3">
              {activeDayLectures.length === 0 ? (
                <div className="p-8 text-center text-xs text-tymly-muted bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  No classes scheduled for {activeDay}. Great opportunity for revision and assignment preparation!
                </div>
              ) : (
                <>
                  {/* Class 1 */}
                  {activeDayLectures[0] && (
                    <div
                      className="p-4 rounded-2xl border border-tymly-border hover:border-indigo-300 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 card-hover"
                      style={{ borderLeftColor: activeDayLectures[0].color, borderLeftWidth: '5px' }}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-indigo-50">
                            {activeDayLectures[0].code}
                          </span>
                          <h4 className="font-bold text-sm text-tymly-text">{activeDayLectures[0].subject}</h4>
                          <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                            Confirmed
                          </span>
                        </div>
                        <p className="text-xs text-tymly-muted flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-tymly-muted" />
                            {activeDayLectures[0].faculty}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-tymly-muted" />
                            {activeDayLectures[0].room}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                        <div className="text-right">
                          <span className="text-xs font-bold font-mono text-tymly-text">
                            {activeDayLectures[0].startTime} – {activeDayLectures[0].endTime}
                          </span>
                          <span className="block text-[10px] text-tymly-muted">90 mins</span>
                        </div>
                        <Badge variant="indigo" size="sm">
                          {activeDayLectures[0].credits} Credits
                        </Badge>
                      </div>
                    </div>
                  )}

                  {/* Scheduled Tea/Recess Break */}
                  <div className="py-2.5 px-4 rounded-xl bg-amber-50/70 border border-amber-200/80 flex items-center justify-between text-xs text-amber-900">
                    <div className="flex items-center gap-2 font-semibold">
                      <Coffee className="w-4 h-4 text-amber-600" />
                      <span>Academic Recess & Student Transition</span>
                    </div>
                    <span className="font-mono text-xs text-amber-800 font-bold">10:30 – 11:00 (30 mins)</span>
                  </div>

                  {/* Class 2 */}
                  {activeDayLectures[1] && (
                    <div
                      className="p-4 rounded-2xl border border-tymly-border hover:border-indigo-300 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 card-hover"
                      style={{ borderLeftColor: activeDayLectures[1].color, borderLeftWidth: '5px' }}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-indigo-50">
                            {activeDayLectures[1].code}
                          </span>
                          <h4 className="font-bold text-sm text-tymly-text">{activeDayLectures[1].subject}</h4>
                        </div>
                        <p className="text-xs text-tymly-muted flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-tymly-muted" />
                            {activeDayLectures[1].faculty}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-tymly-muted" />
                            {activeDayLectures[1].room}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                        <div className="text-right">
                          <span className="text-xs font-bold font-mono text-tymly-text">
                            {activeDayLectures[1].startTime} – {activeDayLectures[1].endTime}
                          </span>
                          <span className="block text-[10px] text-tymly-muted">90 mins</span>
                        </div>
                        <Badge variant="indigo" size="sm">
                          {activeDayLectures[1].credits} Credits
                        </Badge>
                      </div>
                    </div>
                  )}

                  {/* Campus Lunch Break */}
                  <div className="py-2.5 px-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-tymly-muted">
                    <div className="flex items-center gap-2 font-semibold text-tymly-text">
                      <Clock className="w-4 h-4 text-primary" />
                      <span>Campus Lunch Break</span>
                    </div>
                    <span className="font-mono text-xs font-bold">12:30 – 13:30 (60 mins)</span>
                  </div>

                  {/* Remaining classes if any */}
                  {activeDayLectures.slice(2).map((lec) => (
                    <div
                      key={lec.id}
                      className="p-4 rounded-2xl border border-tymly-border hover:border-indigo-300 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 card-hover"
                      style={{ borderLeftColor: lec.color, borderLeftWidth: '5px' }}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-indigo-50">
                            {lec.code}
                          </span>
                          <h4 className="font-bold text-sm text-tymly-text">{lec.subject}</h4>
                        </div>
                        <p className="text-xs text-tymly-muted flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-tymly-muted" />
                            {lec.faculty}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-tymly-muted" />
                            {lec.room}
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                        <div className="text-right">
                          <span className="text-xs font-bold font-mono text-tymly-text">
                            {lec.startTime} – {lec.endTime}
                          </span>
                          <span className="block text-[10px] text-tymly-muted">Session</span>
                        </div>
                        <Badge variant="indigo" size="sm">
                          {lec.credits} Credits
                        </Badge>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>

          {/* Subject-Wise Attendance Breakdown Table */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-heading font-bold text-base text-tymly-text">
                  Subject-Wise Attendance Telemetry
                </h3>
                <p className="text-xs text-tymly-muted">Dynamic compliance tracking with statutory 75% cutoff</p>
              </div>
              <button
                onClick={() => navigate('/attendance')}
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
              >
                <span>Full Roll Log</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="divide-y divide-tymly-border">
              {attendance.map((sub) => {
                const isUnder = sub.percentage < 75;
                const missed = Math.max(0, sub.totalClasses - sub.attended);
                const subSafeToSkip = sub.percentage >= 75
                  ? Math.floor((sub.attended - 0.75 * sub.totalClasses) / 0.75)
                  : 0;
                const subNeeded = sub.percentage < 75
                  ? Math.ceil((0.75 * sub.totalClasses - sub.attended) / 0.25)
                  : 0;

                return (
                  <div key={sub.subjectCode} className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded bg-indigo-50">
                          {sub.subjectCode}
                        </span>
                        <h4 className="text-xs font-bold text-tymly-text">{sub.subjectName}</h4>
                      </div>
                      <p className="text-[11px] text-tymly-muted">
                        Conducted: <strong>{sub.totalClasses}</strong> • Attended: <strong className="text-emerald-700">{sub.attended}</strong> • Missed: <strong className="text-rose-600">{missed}</strong> • Faculty: {sub.faculty}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 sm:justify-end">
                      <div className="text-right">
                        <span className={`text-base font-black font-heading ${isUnder ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {sub.percentage}%
                        </span>
                        <span className="block text-[10px] text-tymly-muted">
                          {isUnder ? `Must attend ${subNeeded} class(es)` : `Safe to skip: ${subSafeToSkip} class(es)`}
                        </span>
                      </div>
                      <Badge variant={isUnder ? 'danger' : 'success'} size="sm">
                        {isUnder ? 'Warning' : 'Compliant'}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Academic Calendar, Notifications & Quick Actions */}
        <div className="space-y-6">
          {/* Upcoming Academic Calendar Card */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-heading font-bold text-base text-tymly-text">Academic Calendar</h3>
              <button
                onClick={() => navigate('/calendar')}
                className="text-xs font-semibold text-primary hover:underline"
              >
                View Month
              </button>
            </div>

            <div className="space-y-2.5">
              {upcomingEvents.map((evt, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-slate-50 border border-tymly-border space-y-1">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${evt.color}`}>
                      {evt.type}
                    </span>
                    <span className="text-[10px] font-mono text-tymly-muted">{evt.date}</span>
                  </div>
                  <h4 className="text-xs font-bold text-tymly-text">{evt.title}</h4>
                </div>
              ))}
            </div>
          </div>

          {/* Student Notifications */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" />
                <h3 className="font-heading font-bold text-base text-tymly-text">Notifications</h3>
              </div>
              <span className="text-[10px] font-bold text-primary px-2 py-0.5 rounded-full bg-indigo-50">
                {notifications.filter((n) => n.unread).length} Unread
              </span>
            </div>

            <div className="space-y-2.5">
              {notifications.slice(0, 3).map((notif) => (
                <div key={notif.id} className="p-3 rounded-xl bg-slate-50 border border-tymly-border space-y-0.5">
                  <div className="flex items-center justify-between">
                    <h5 className="text-xs font-bold text-tymly-text line-clamp-1">{notif.title}</h5>
                    <span className="text-[10px] text-tymly-muted">{notif.time}</span>
                  </div>
                  <p className="text-[11px] text-tymly-muted line-clamp-2">{notif.message}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Leave Applications Card */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading font-bold text-base text-tymly-text">My Leave History</h3>
              <button
                onClick={() => navigate('/leaves')}
                className="text-xs font-semibold text-primary hover:underline"
              >
                All Leaves
              </button>
            </div>

            <div className="space-y-2.5">
              {studentLeaves.slice(0, 2).map((lv) => (
                <div key={lv.id} className="p-3.5 rounded-xl bg-slate-50 border border-tymly-border space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-tymly-text">{lv.type}</span>
                    <Badge variant={lv.status === 'Approved' ? 'success' : lv.status === 'Pending' ? 'warning' : 'danger'} size="sm">
                      {lv.status}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-tymly-muted">
                    {lv.startDate} to {lv.endDate}
                  </p>
                  {lv.reviewedBy && (
                    <p className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Approved by {lv.reviewedBy}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Leave Application Modal with Frontend Document Attachment Simulation */}
      <Modal
        isOpen={isLeaveModalOpen}
        onClose={() => setIsLeaveModalOpen(false)}
        title="Submit Academic Leave Application"
      >
        <form onSubmit={handleApplyLeave} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">
              Leave Category
            </label>
            <select
              value={leaveForm.type}
              onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
            >
              <option value="Medical Leave">Medical Leave (Doctor Certificate attached)</option>
              <option value="Academic Event / Hackathon">Academic Event / Hackathon / ICPC</option>
              <option value="Family / Personal Emergency">Family / Personal Emergency</option>
              <option value="Institutional Duty (OD)">Institutional On-Duty (OD)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Start Date</label>
              <input
                type="date"
                required
                value={leaveForm.startDate}
                onChange={(e) => setLeaveForm({ ...leaveForm, startDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">End Date</label>
              <input
                type="date"
                required
                value={leaveForm.endDate}
                onChange={(e) => setLeaveForm({ ...leaveForm, endDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Detailed Reason</label>
            <textarea
              required
              rows={3}
              value={leaveForm.reason}
              onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
              placeholder="Explain the purpose of absence for faculty advisor review..."
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs"
            />
          </div>

          {/* Frontend Supporting Document Attachment Demo */}
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">
              Supporting Document (Frontend Demo)
            </label>
            <div className="p-3 rounded-2xl bg-slate-50 border border-dashed border-slate-300 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Paperclip className="w-4 h-4 text-primary" />
                <div>
                  <p className="text-xs font-bold text-tymly-text">{leaveForm.documentName}</p>
                  <p className="text-[10px] text-tymly-muted">{leaveForm.documentSize} • Ready to upload</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Simulated File Attached
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsLeaveModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
            >
              Submit Application
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

