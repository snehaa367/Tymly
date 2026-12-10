import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Clock,
  BookOpen,
  Calendar,
  Users,
  CheckCircle2,
  XCircle,
  FileText,
  Plus,
  Sparkles,
  MapPin,
  ChevronRight,
  AlertCircle,
  Check,
  Send,
  UserCheck,
  Edit,
  History,
  Save,
  MessageSquare,
  Coffee,
  HelpCircle,
  BarChart3
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchedule } from '../../context/ScheduleContext';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';

export const FacultyDashboard = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    lectures,
    leaves,
    announcements,
    reviewLeave,
    students,
    subjects,
    rollCalls,
    saveClassAttendance,
    createAnnouncement
  } = useSchedule();

  // Lectures assigned to Prof. Priya Mehta
  const facultyLectures = lectures.filter(
    (l) => l.faculty.includes('Priya Mehta') || l.facultyId === 'usr_faculty_01' || l.faculty.includes('Faculty')
  );
  const assignedCourses = Array.from(new Set(facultyLectures.map((l) => l.subject)));

  // Calculate weekly teaching hours
  const weeklyHours = facultyLectures.length * 2.0;

  // Pending student leaves waiting for advisor review
  const pendingStudentLeaves = leaves.filter((l) => l.status === 'Pending');

  // Interactive Roll-Call Attendance State
  const [isRollCallOpen, setIsRollCallOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState('Section A');
  const [selectedSubject, setSelectedSubject] = useState('CS-401');
  const [rollCallDate, setRollCallDate] = useState('2026-11-20');
  const [attendanceSheet, setAttendanceSheet] = useState(() => {
    const initial = {};
    students.forEach((s) => {
      initial[s.id] = 'present';
    });
    return initial;
  });

  // Announcement modal state
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [announcementForm, setAnnouncementForm] = useState({
    title: '',
    category: 'Class Update',
    content: '',
    important: false,
    author: currentUser?.name || 'Prof. Priya Mehta',
    targetRoles: ['student'],
  });

  // Leave review modal state
  const [reviewingLeave, setReviewingLeave] = useState(null);
  const [reviewDecision, setReviewDecision] = useState('Approved');
  const [reviewComment, setReviewComment] = useState('Approved. Attendance waiver granted for official academic duration.');

  // Open Roll Call Modal and load existing record if any
  const handleOpenRollCall = (subjectCode = 'CS-401') => {
    setSelectedSubject(subjectCode);
    const existing = rollCalls.find(
      (rc) => rc.subjectCode === subjectCode && rc.section === selectedClass && rc.date === rollCallDate
    );
    if (existing) {
      setAttendanceSheet(existing.records);
    } else {
      const fresh = {};
      students.forEach((s) => {
        fresh[s.id] = 'present';
      });
      setAttendanceSheet(fresh);
    }
    setIsRollCallOpen(true);
  };

  const handleToggleStudent = (studentId, status) => {
    setAttendanceSheet((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleMarkAllPresent = () => {
    const sheet = {};
    students.forEach((s) => {
      sheet[s.id] = 'present';
    });
    setAttendanceSheet(sheet);
    toast.success('Marked all students as Present.');
  };

  const handleSaveAttendance = () => {
    saveClassAttendance(selectedSubject, selectedClass, rollCallDate, attendanceSheet, currentUser?.name || 'Prof. Priya Mehta');
    setIsRollCallOpen(false);
  };

  const handlePublishAnnouncement = (e) => {
    e.preventDefault();
    if (!announcementForm.title.trim() || !announcementForm.content.trim()) {
      toast.error('Please enter announcement title and content.');
      return;
    }
    createAnnouncement(announcementForm);
    setIsAnnouncementModalOpen(false);
    setAnnouncementForm({
      title: '',
      category: 'Class Update',
      content: '',
      important: false,
      author: currentUser?.name || 'Prof. Priya Mehta',
      targetRoles: ['student'],
    });
  };

  const handleConfirmLeaveReview = (e) => {
    e.preventDefault();
    if (!reviewingLeave) return;
    reviewLeave(reviewingLeave.id, reviewDecision, currentUser?.name || 'Prof. Priya Mehta', reviewComment);
    setReviewingLeave(null);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div className="flex items-start sm:items-center gap-4">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'}
            alt={currentUser?.name}
            className="w-14 h-14 rounded-2xl object-cover border-2 border-purple-200 shadow-sm shrink-0"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-xs font-semibold text-purple-700 mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Associate Professor & Program Lead • Computer Science</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-tymly-text tracking-tight">
              Welcome, {currentUser?.name || 'Prof. Priya Mehta'}! 🎓
            </h2>
            <p className="text-xs sm:text-sm text-tymly-muted mt-0.5">
              Office: <strong>Turing Hall, Suite 308</strong> • Faculty ID: <strong className="font-mono text-tymly-text">FAC-ENG-104</strong> • <strong className="text-purple-700">{facultyLectures.length} classes scheduled</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => handleOpenRollCall('CS-401')}
            className="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <UserCheck className="w-4 h-4" />
            <span>Mark Class Attendance</span>
          </button>
          <button
            onClick={() => setIsAnnouncementModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-tymly-border text-xs font-semibold text-tymly-text transition-all flex items-center gap-1.5"
          >
            <Send className="w-4 h-4 text-purple-700" />
            <span>Post Class Notice</span>
          </button>
        </div>
      </div>

      {/* 2. Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Weekly Teaching Load"
          value={`${weeklyHours} hrs/wk`}
          subtext="Target Load: 16 hrs (Compliant)"
          icon={Clock}
          colorVariant="purple"
          badge="In Target"
        />
        <StatCard
          title="Assigned Subjects"
          value={`${assignedCourses.length} Subjects`}
          subtext="CS-401, CS-310, CS-420, CS-401L"
          icon={BookOpen}
          colorVariant="indigo"
        />
        <StatCard
          title="Enrolled Students"
          value={`${students.length * 24} Students`}
          subtext="Sections A & B • Fall 2026"
          icon={Users}
          colorVariant="cyan"
          trend={+4.8}
          trendLabel="vs last year"
        />
        <StatCard
          title="Pending Leave Approvals"
          value={`${pendingStudentLeaves.length} Requests`}
          subtext="Requires Faculty Advisor review"
          icon={FileText}
          colorVariant={pendingStudentLeaves.length > 0 ? 'amber' : 'emerald'}
        />
      </div>

      {/* 3. Main Schedule & Workload Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Teaching Schedule & Classroom Allotments */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-heading font-bold text-lg text-tymly-text">Teaching Schedule & Classroom Allotments</h3>
                <p className="text-xs text-tymly-muted">Classes scheduled for this week with room reservations</p>
              </div>
              <button
                onClick={() => navigate('/timetable')}
                className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
              >
                <span>Full Timetable</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {facultyLectures.map((lec) => (
                <div
                  key={lec.id}
                  className="p-4 rounded-2xl border border-tymly-border hover:border-purple-300 transition-all flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 card-hover"
                  style={{ borderLeftColor: lec.color, borderLeftWidth: '5px' }}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-purple-700 px-2 py-0.5 rounded-md bg-purple-50">
                        {lec.code}
                      </span>
                      <h4 className="font-bold text-sm text-tymly-text">{lec.subject}</h4>
                    </div>
                    <p className="text-xs text-tymly-muted flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-tymly-muted" />
                        {lec.day}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-tymly-muted" />
                        {lec.room}
                      </span>
                      <span>•</span>
                      <span className="text-primary font-medium">Sec A (Sem 5)</span>
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    <div className="text-right">
                      <span className="text-xs font-bold font-mono text-tymly-text">
                        {lec.startTime} – {lec.endTime}
                      </span>
                      <span className="block text-[10px] text-tymly-muted">{lec.syllabusProgress}% syllabus</span>
                    </div>

                    <button
                      onClick={() => handleOpenRollCall(lec.code)}
                      className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-primary text-xs font-semibold transition-colors flex items-center gap-1"
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Take Roll</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Student Leave Requests Assigned to Priya Mehta */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-heading font-bold text-base text-tymly-text">Student Leave Applications</h3>
                <p className="text-xs text-tymly-muted">Advisor approvals for attendance exemptions</p>
              </div>
              <Badge variant={pendingStudentLeaves.length > 0 ? 'amber' : 'success'}>
                {pendingStudentLeaves.length} Pending Sign-off
              </Badge>
            </div>

            <div className="space-y-3">
              {pendingStudentLeaves.length === 0 ? (
                <div className="p-6 text-center text-xs text-tymly-muted bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                  No pending student leave requests requiring your review.
                </div>
              ) : (
                pendingStudentLeaves.map((lv) => (
                  <div
                    key={lv.id}
                    className="p-4 rounded-2xl bg-slate-50 border border-tymly-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-xs text-tymly-text">{lv.applicantName}</h4>
                        <Badge variant="indigo" size="sm">Student</Badge>
                        <span className="text-xs font-semibold text-primary px-2 py-0.5 rounded bg-indigo-50">
                          {lv.type}
                        </span>
                      </div>
                      <p className="text-xs text-tymly-muted">
                        Dates: <strong>{lv.startDate}</strong> to <strong>{lv.endDate}</strong> • Applied: {lv.appliedDate}
                      </p>
                      <p className="text-xs text-tymly-text italic bg-white p-2 rounded-xl border border-slate-200">
                        "{lv.reason}"
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 sm:pt-0 shrink-0">
                      <button
                        onClick={() => {
                          setReviewingLeave(lv);
                          setReviewDecision('Approved');
                          setReviewComment('Approved. Please collect practical lecture notes upon return.');
                        }}
                        className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Review & Decide</span>
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right Col: Faculty Workload, Free Periods & Recent Roll Calls */}
        <div className="space-y-6">
          {/* Workload Breakdown Card */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-tymly-text">Faculty Workload</h3>
              <Badge variant="purple">16.0 Total Hrs</Badge>
            </div>

            <div className="space-y-3">
              {[
                { day: 'Monday', hours: '3.0 hrs', courses: 'CS-401, CS-340', status: 'Active' },
                { day: 'Tuesday', hours: '1.5 hrs', courses: 'CS-310 (Auditorium 1)', status: 'Active' },
                { day: 'Wednesday', hours: '2.5 hrs', courses: 'CS-401L (Server Lab 2)', status: 'Lab Day' },
                { day: 'Thursday', hours: '0.0 hrs', courses: 'Office Hours & Research', status: 'Free Teaching Day' },
                { day: 'Friday', hours: '3.75 hrs', courses: 'CS-420, Capstone Reviews', status: 'Heavy' },
              ].map((wl) => (
                <div key={wl.day} className="p-3 rounded-2xl bg-slate-50 border border-tymly-border flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-tymly-text">{wl.day}</p>
                    <p className="text-[10px] text-tymly-muted">{wl.courses}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-bold font-mono text-purple-700">{wl.hours}</span>
                    <span className="block text-[10px] text-tymly-muted">{wl.status}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Free Periods Highlight */}
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <Coffee className="w-4 h-4 text-emerald-600" />
                <span>Free Teaching Periods Today</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                You have unscheduled free periods between <strong>10:30 – 11:00</strong> and <strong>12:30 – 14:00</strong> available for student mentoring and research.
              </p>
            </div>
          </div>

          {/* Recent Roll Call Audit Log */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <History className="w-4 h-4 text-primary" />
                <h3 className="font-heading font-bold text-base text-tymly-text">Recent Roll Calls</h3>
              </div>
              <span className="text-[10px] text-tymly-muted font-mono">{rollCalls.length} Sessions Logged</span>
            </div>

            <div className="space-y-2.5">
              {rollCalls.slice(0, 3).map((rc) => {
                const presentCount = Object.values(rc.records).filter((s) => s === 'present').length;
                const totalMarked = Object.keys(rc.records).length;

                return (
                  <div key={rc.id} className="p-3 rounded-xl bg-slate-50 border border-tymly-border flex items-center justify-between text-xs">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono font-bold text-primary">{rc.subjectCode}</span>
                        <span className="font-medium text-tymly-text">{rc.section}</span>
                      </div>
                      <p className="text-[10px] text-tymly-muted">{rc.date} • by {rc.markedBy}</p>
                    </div>

                    <div className="text-right">
                      <span className="font-bold text-emerald-700">
                        {presentCount}/{totalMarked} Present
                      </span>
                      <button
                        onClick={() => {
                          setSelectedSubject(rc.subjectCode);
                          setSelectedClass(rc.section);
                          setRollCallDate(rc.date);
                          setAttendanceSheet(rc.records);
                          setIsRollCallOpen(true);
                        }}
                        className="block text-[10px] text-primary hover:underline font-semibold"
                      >
                        Edit Roll Call
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Roll-Call Modal (Faculty Marks Students Present/Absent) */}
      <Modal
        isOpen={isRollCallOpen}
        onClose={() => setIsRollCallOpen(false)}
        title={`Roll Call Attendance: ${selectedSubject} (${selectedClass})`}
      >
        <div className="space-y-4">
          <div className="p-3 bg-purple-50 rounded-2xl border border-purple-200 text-xs text-purple-900 flex items-center justify-between">
            <div>
              <p className="font-bold">Shared Database Synchronization</p>
              <p className="text-[11px] text-purple-700">
                Marking students updates their respective dashboards & attendance records immediately via LocalStorage.
              </p>
            </div>
            <button
              onClick={handleMarkAllPresent}
              className="px-3 py-1.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs transition-colors shrink-0"
            >
              Mark All Present
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Subject</label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50 font-medium"
              >
                <option value="CS-401">CS-401: Distributed Systems</option>
                <option value="CS-310">CS-310: Algorithms & Complexity</option>
                <option value="CS-420">CS-420: Software Architecture</option>
                <option value="CS-401L">CS-401L: Distributed Lab</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Section</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50 font-medium"
              >
                <option value="Section A">Semester 5 - Section A</option>
                <option value="Section B">Semester 5 - Section B</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Lecture Date</label>
              <input
                type="date"
                value={rollCallDate}
                onChange={(e) => setRollCallDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50 font-medium"
              />
            </div>
          </div>

          {/* Student Roster List for Roll Call */}
          <div className="max-h-72 overflow-y-auto divide-y divide-tymly-border border border-tymly-border rounded-2xl">
            {students.map((student) => {
              const status = attendanceSheet[student.id] || 'present';

              return (
                <div key={student.id} className="p-3 flex items-center justify-between hover:bg-slate-50/60 transition-colors">
                  <div className="flex items-center gap-3">
                    <img
                      src={student.avatar}
                      alt={student.name}
                      className="w-8 h-8 rounded-full object-cover border border-slate-200"
                    />
                    <div>
                      <p className="text-xs font-bold text-tymly-text">{student.name}</p>
                      <p className="text-[10px] text-tymly-muted font-mono">{student.studentId} • {student.section}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleToggleStudent(student.id, 'present')}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        status === 'present'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-slate-100 text-tymly-muted hover:bg-slate-200'
                      }`}
                    >
                      Present
                    </button>
                    <button
                      type="button"
                      onClick={() => handleToggleStudent(student.id, 'absent')}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all ${
                        status === 'absent'
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'bg-slate-100 text-tymly-muted hover:bg-slate-200'
                      }`}
                    >
                      Absent
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-3 border-t border-tymly-border flex items-center justify-between">
            <span className="text-xs text-tymly-muted">
              Present: <strong className="text-emerald-700">{Object.values(attendanceSheet).filter((s) => s === 'present').length}</strong> | Absent: <strong className="text-rose-600">{Object.values(attendanceSheet).filter((s) => s === 'absent').length}</strong>
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRollCallOpen(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveAttendance}
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm flex items-center gap-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save Attendance Records</span>
              </button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Review Leave Modal */}
      {reviewingLeave && (
        <Modal
          isOpen={true}
          onClose={() => setReviewingLeave(null)}
          title={`Review Student Leave: ${reviewingLeave.applicantName}`}
        >
          <form onSubmit={handleConfirmLeaveReview} className="space-y-4 text-xs">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-tymly-border space-y-1">
              <p className="font-bold text-tymly-text text-sm">{reviewingLeave.applicantName}</p>
              <p className="text-tymly-muted">
                Category: <strong>{reviewingLeave.type}</strong> • Dates: <strong>{reviewingLeave.startDate}</strong> to <strong>{reviewingLeave.endDate}</strong>
              </p>
              <p className="italic text-tymly-text pt-1">"{reviewingLeave.reason}"</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Decision</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setReviewDecision('Approved')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    reviewDecision === 'Approved'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-1 ring-emerald-500'
                      : 'border-tymly-border text-tymly-muted hover:bg-slate-50'
                  }`}
                >
                  ✓ Approve Leave
                </button>
                <button
                  type="button"
                  onClick={() => setReviewDecision('Rejected')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    reviewDecision === 'Rejected'
                      ? 'bg-rose-50 border-rose-500 text-rose-700 ring-1 ring-rose-500'
                      : 'border-tymly-border text-tymly-muted hover:bg-slate-50'
                  }`}
                >
                  ✕ Reject Leave
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">
                Advisor Feedback / Comment
              </label>
              <textarea
                rows={2}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>

            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReviewingLeave(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
              >
                Confirm Decision
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Announcement Modal */}
      <Modal
        isOpen={isAnnouncementModalOpen}
        onClose={() => setIsAnnouncementModalOpen(false)}
        title="Publish Class Announcement"
      >
        <form onSubmit={handlePublishAnnouncement} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Title</label>
            <input
              type="text"
              required
              value={announcementForm.title}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
              placeholder="e.g. Lab 3 Submission Deadline Extension"
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Category</label>
              <select
                value={announcementForm.category}
                onChange={(e) => setAnnouncementForm({ ...announcementForm, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
              >
                <option value="Class Update">Class Update</option>
                <option value="Assignment Notice">Assignment Notice</option>
                <option value="Quiz / Exam Alert">Quiz / Exam Alert</option>
                <option value="Course Material">Course Material</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Target Section</label>
              <select className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50">
                <option>All My Sections (Sec A & B)</option>
                <option>Section A (Sem 5)</option>
                <option>Section B (Sem 5)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Notice Content</label>
            <textarea
              required
              rows={3}
              value={announcementForm.content}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, content: e.target.value })}
              placeholder="Write the announcement for your students..."
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="facultyImportant"
              checked={announcementForm.important}
              onChange={(e) => setAnnouncementForm({ ...announcementForm, important: e.target.checked })}
              className="rounded text-primary focus:ring-primary w-4 h-4"
            />
            <label htmlFor="facultyImportant" className="text-xs text-tymly-text font-medium">
              Mark as high priority bulletin
            </label>
          </div>

          <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAnnouncementModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
            >
              Publish to Class
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};