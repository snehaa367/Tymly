import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Sparkles,
  BarChart3,
  Calendar,
  UserCheck,
  Save,
  Users,
  History,
  BookOpen,
  Filter,
  Check,
  ShieldCheck
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import toast from 'react-hot-toast';

export const AttendancePage = () => {
  const { currentRole, currentUser } = useAuth();
  const {
    attendance,
    recordAttendance,
    students,
    subjects,
    rollCalls,
    saveClassAttendance
  } = useSchedule();

  // Student view state
  const [selectedSubject, setSelectedSubject] = useState(attendance[0]?.subjectCode);

  // Faculty Roll-Call State
  const [facultyClass, setFacultyClass] = useState('Section A');
  const [facultySubject, setFacultySubject] = useState('CS-401');
  const [facultyDate, setFacultyDate] = useState('2026-11-20');
  const [facultySheet, setFacultySheet] = useState(() => {
    const sheet = {};
    students.forEach((s) => {
      sheet[s.id] = 'present';
    });
    return sheet;
  });

  // Dynamic calculations for Student
  const totalClassesAttended = attendance.reduce((acc, curr) => acc + curr.attended, 0);
  const totalClassesConducted = attendance.reduce((acc, curr) => acc + curr.totalClasses, 0);
  const totalClassesMissed = Math.max(0, totalClassesConducted - totalClassesAttended);
  const overallPercentage = totalClassesConducted > 0
    ? Number(((totalClassesAttended / totalClassesConducted) * 100).toFixed(1))
    : 85.0;

  // Safe-to-skip dynamic formula:
  // (attended) / (conducted + skip) >= 0.75  =>  skip <= (attended - 0.75 * conducted) / 0.75
  const safeToSkipClasses = overallPercentage >= 75
    ? Math.max(0, Math.floor((totalClassesAttended - 0.75 * totalClassesConducted) / 0.75))
    : 0;

  // Classes needed to reach 75%:
  const classesNeededToRecover = overallPercentage < 75
    ? Math.max(0, Math.ceil((0.75 * totalClassesConducted - totalClassesAttended) / 0.25))
    : 0;

  const activeSubjectData = attendance.find((a) => a.subjectCode === selectedSubject) || attendance[0];

  // Faculty Handlers
  const handleToggleStudent = (studentId, status) => {
    setFacultySheet((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleMarkAllPresent = () => {
    const fresh = {};
    students.forEach((s) => {
      fresh[s.id] = 'present';
    });
    setFacultySheet(fresh);
    toast.success('All students set to Present.');
  };

  const handleSaveFacultyAttendance = () => {
    saveClassAttendance(facultySubject, facultyClass, facultyDate, facultySheet, currentUser?.name || 'Prof. Priya Mehta');
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Attendance Telemetry & Statutory 75% Limit</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            {currentRole === 'faculty'
              ? 'Faculty Class Roll-Call & Attendance Registry'
              : currentRole === 'admin'
              ? 'Campus-Wide Attendance Compliance Overview'
              : 'Student Attendance Tracker & Safe-to-Skip Telemetry'}
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            {currentRole === 'faculty'
              ? 'Record class roll call. Changes synchronize in real-time with enrolled students.'
              : 'Dynamic evaluation against university minimum attendance requirements.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge
            variant={overallPercentage >= 75 ? 'success' : 'danger'}
            size="lg"
          >
            {currentRole === 'faculty'
              ? `${facultyClass} Active`
              : `Standing: ${overallPercentage}%`}
          </Badge>
        </div>
      </div>

      {/* 2. ROLE: FACULTY VIEW */}
      {currentRole === 'faculty' && (
        <div className="space-y-6">
          {/* Roll Call Setup Controls */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="font-heading font-bold text-base text-tymly-text">Take Class Roll Call</h3>
                <p className="text-xs text-tymly-muted">Select course, cohort section, and lecture session date</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleMarkAllPresent}
                  className="px-3.5 py-1.5 rounded-xl bg-purple-50 text-purple-700 border border-purple-200 hover:bg-purple-100 text-xs font-bold transition-colors"
                >
                  ✓ Mark All Present
                </button>
                <button
                  type="button"
                  onClick={handleSaveFacultyAttendance}
                  className="px-4 py-1.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Records</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Subject</label>
                <select
                  value={facultySubject}
                  onChange={(e) => setFacultySubject(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50 font-medium"
                >
                  <option value="CS-401">CS-401: Distributed Systems & Cloud</option>
                  <option value="CS-310">CS-310: Algorithms & Complexity</option>
                  <option value="CS-420">CS-420: Software Architecture</option>
                  <option value="CS-401L">CS-401L: Distributed Systems Lab</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Section</label>
                <select
                  value={facultyClass}
                  onChange={(e) => setFacultyClass(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50 font-medium"
                >
                  <option value="Section A">Semester 5 - Section A</option>
                  <option value="Section B">Semester 5 - Section B</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Date</label>
                <input
                  type="date"
                  value={facultyDate}
                  onChange={(e) => setFacultyDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50 font-medium"
                />
              </div>
            </div>

            {/* Students Roster for Roll Call */}
            <div className="overflow-x-auto border border-tymly-border rounded-2xl">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-tymly-border text-tymly-muted uppercase tracking-wider text-[10px] bg-slate-50/50">
                    <th className="py-2.5 px-4 font-semibold">Student Name</th>
                    <th className="py-2.5 px-4 font-semibold">Roll ID</th>
                    <th className="py-2.5 px-4 font-semibold">Current Attendance</th>
                    <th className="py-2.5 px-4 font-semibold text-right">Attendance Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-tymly-border">
                  {students.map((student) => {
                    const status = facultySheet[student.id] || 'present';

                    return (
                      <tr key={student.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={student.avatar}
                              alt={student.name}
                              className="w-7 h-7 rounded-full object-cover border border-slate-200"
                            />
                            <span className="font-bold text-tymly-text">{student.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-primary">{student.studentId}</td>
                        <td className="py-3 px-4">
                          <span className={`font-bold ${student.attendance >= 75 ? 'text-emerald-700' : 'text-rose-600'}`}>
                            {student.attendance}%
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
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
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3 bg-indigo-50/50 rounded-2xl border border-indigo-200 flex items-center justify-between text-xs text-indigo-900">
              <span className="flex items-center gap-1.5">
                <Check className="w-4 h-4 text-primary" />
                Automatic Student Sync: Marking Aarav Sharma updates his Student Dashboard instantly.
              </span>
              <button
                type="button"
                onClick={handleSaveFacultyAttendance}
                className="px-4 py-1.5 rounded-xl bg-primary text-white font-bold"
              >
                Save & Synchronize
              </button>
            </div>
          </div>

          {/* Previous Roll Calls Log */}
          <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-3">
            <h3 className="font-heading font-bold text-base text-tymly-text">Previous Recorded Roll Calls</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {rollCalls.map((rc) => {
                const presentCount = Object.values(rc.records).filter((s) => s === 'present').length;
                const totalCount = Object.keys(rc.records).length;

                return (
                  <div key={rc.id} className="p-4 rounded-2xl border border-tymly-border bg-slate-50/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-primary">{rc.subjectCode}</span>
                      <Badge variant="indigo" size="sm">{rc.section}</Badge>
                    </div>
                    <p className="text-xs font-bold text-tymly-text">{rc.subjectName}</p>
                    <div className="flex items-center justify-between text-xs text-tymly-muted pt-2 border-t border-slate-200">
                      <span>{rc.date}</span>
                      <span className="font-bold text-emerald-700">{presentCount}/{totalCount} Present</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. ROLE: STUDENT / ADMIN VIEW */}
      {currentRole !== 'faculty' && (
        <div className="space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <StatCard
              title="Overall Attendance"
              value={`${overallPercentage}%`}
              subtext={`${totalClassesAttended} of ${totalClassesConducted} total sessions`}
              icon={CheckCircle2}
              colorVariant={overallPercentage >= 75 ? 'emerald' : 'rose'}
              badge={overallPercentage >= 75 ? 'Compliant' : 'Warning Alert'}
            />
            <StatCard
              title="Safe to Skip"
              value={overallPercentage >= 75 ? `${safeToSkipClasses} Classes` : '0 Classes'}
              subtext={overallPercentage >= 75 ? 'Before falling below 75%' : 'At critical risk'}
              icon={overallPercentage >= 75 ? UserCheck : AlertTriangle}
              colorVariant={overallPercentage >= 75 ? 'emerald' : 'rose'}
            />
            <StatCard
              title="Classes Missed"
              value={`${totalClassesMissed} Missed`}
              subtext={`Across ${attendance.length} enrolled subjects`}
              icon={XCircle}
              colorVariant="amber"
            />
            <StatCard
              title="Recovery Target"
              value={overallPercentage < 75 ? `${classesNeededToRecover} Classes` : 'Maintained'}
              subtext={overallPercentage < 75 ? 'Consecutive attendances needed' : 'Standing is safe'}
              icon={Clock}
              colorVariant="indigo"
            />
          </div>

          {/* Subject Breakdown Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left 2 Cols: Subject Cards */}
            <div className="lg:col-span-2 space-y-4">
              <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
                <h3 className="font-heading font-bold text-lg text-tymly-text mb-1">
                  Enrolled Course Attendance Breakdown
                </h3>
                <p className="text-xs text-tymly-muted mb-4">
                  Select a subject to inspect the complete historical session log
                </p>

                <div className="space-y-4">
                  {attendance.map((sub) => {
                    const isCritical = sub.percentage < 75;
                    const isBorderline = sub.percentage >= 75 && sub.percentage < 80;
                    const subSafeToSkip = sub.percentage >= 75
                      ? Math.floor((sub.attended - 0.75 * sub.totalClasses) / 0.75)
                      : 0;
                    const subNeeded = sub.percentage < 75
                      ? Math.ceil((0.75 * sub.totalClasses - sub.attended) / 0.25)
                      : 0;

                    return (
                      <div
                        key={sub.subjectCode}
                        onClick={() => setSelectedSubject(sub.subjectCode)}
                        className={`p-5 rounded-2xl border transition-all cursor-pointer card-hover ${
                          selectedSubject === sub.subjectCode
                            ? 'border-primary bg-indigo-50/20 ring-1 ring-primary'
                            : 'border-tymly-border bg-white hover:bg-slate-50/40'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-indigo-50">
                                {sub.subjectCode}
                              </span>
                              <h4 className="font-bold text-sm text-tymly-text">{sub.subjectName}</h4>
                            </div>
                            <p className="text-xs text-tymly-muted mt-1">Instructor: {sub.faculty}</p>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <span
                                className={`text-xl font-black font-heading ${
                                  isCritical ? 'text-rose-600' : isBorderline ? 'text-amber-600' : 'text-emerald-600'
                                }`}
                              >
                                {sub.percentage}%
                              </span>
                              <span className="block text-[10px] text-tymly-muted">
                                {sub.attended} / {sub.totalClasses} classes attended
                              </span>
                            </div>

                            {/* Dynamic safe-to-skip badge */}
                            <Badge variant={isCritical ? 'danger' : 'success'} size="sm">
                              {isCritical ? `Attend ${subNeeded} classes` : `Skip: ${subSafeToSkip} max`}
                            </Badge>
                          </div>
                        </div>

                        {/* Progress bar */}
                        <div className="mt-3">
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isCritical ? 'bg-rose-500' : isBorderline ? 'bg-amber-500' : 'bg-emerald-500'
                              }`}
                              style={{ width: `${Math.min(100, sub.percentage)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Col: History Audit Log for Selected Subject */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
                <h3 className="font-heading font-bold text-base text-tymly-text mb-1">
                  Historical Roll Calls
                </h3>
                <p className="text-xs text-tymly-muted mb-4">
                  Subject: <strong>{activeSubjectData?.subjectName}</strong>
                </p>

                <div className="space-y-2.5 max-h-80 overflow-y-auto">
                  {activeSubjectData?.history?.map((h, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-50 border border-tymly-border flex items-center justify-between text-xs">
                      <span className="font-mono text-tymly-muted">{h.date}</span>
                      <Badge variant={h.status === 'present' ? 'success' : h.status === 'late' ? 'warning' : 'danger'} size="sm">
                        {h.status.toUpperCase()}
                      </Badge>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 text-xs text-indigo-900 space-y-1">
                  <span className="font-bold flex items-center gap-1">
                    💡 Dynamic Buffer Calculation:
                  </span>
                  <p className="text-[11px] leading-relaxed">
                    {activeSubjectData?.percentage >= 75
                      ? `You can safely miss up to ${Math.floor((activeSubjectData.attended - 0.75 * activeSubjectData.totalClasses) / 0.75)} lecture(s) in ${activeSubjectData.subjectCode} while staying above statutory 75%.`
                      : `You must attend the next ${Math.ceil((0.75 * activeSubjectData.totalClasses - activeSubjectData.attended) / 0.25)} consecutive lectures in ${activeSubjectData.subjectCode} to regain 75% attendance.`}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};