import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Building,
  GraduationCap,
  Sparkles,
  UserPlus,
  Calendar,
  FileText,
  Search,
  Trash2,
  Edit,
  CheckCircle2,
  XCircle,
  Key,
  Plus,
  AlertTriangle,
  Send,
  BookOpen,
  MapPin,
  Layers,
  ChevronRight,
  Eye,
  Settings,
  Filter,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchedule } from '../../context/ScheduleContext';
import { StatCard } from '../../components/common/StatCard';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    students,
    addStudent,
    updateStudent,
    deleteStudent,
    facultyMembers,
    addFacultyMember,
    updateFacultyMember,
    deleteFacultyMember,
    departments,
    addDepartment,
    updateDepartment,
    deleteDepartment,
    subjects,
    addSubject,
    updateSubject,
    deleteSubject,
    classrooms,
    toggleClassroomStatus,
    lectures,
    leaves,
    reviewLeave,
    holidays,
    announcements,
    createAnnouncement
  } = useSchedule();

  // Active Admin View Tab: 'overview' | 'students' | 'faculty' | 'departments' | 'subjects' | 'classrooms'
  const [activeTab, setActiveTab] = useState('overview');

  // Search & Filter state for students
  const [studentSearch, setStudentSearch] = useState('');
  const [studentDeptFilter, setStudentDeptFilter] = useState('all');
  const [studentSectionFilter, setStudentSectionFilter] = useState('all');

  // Search & Filter state for faculty
  const [facultySearch, setFacultySearch] = useState('');
  const [facultyDeptFilter, setFacultyDeptFilter] = useState('all');

  // Modals & form state
  const [isAddStudentOpen, setIsAddStudentOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [studentToDelete, setStudentToDelete] = useState(null);

  const [isAddFacultyOpen, setIsAddFacultyOpen] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [facultyToDelete, setFacultyToDelete] = useState(null);

  const [isAddDeptOpen, setIsAddDeptOpen] = useState(false);
  const [editingDept, setEditingDept] = useState(null);

  const [isAddSubjectOpen, setIsAddSubjectOpen] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);

  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [generatedInvite, setGeneratedInvite] = useState('');

  // Forms
  const [studentForm, setStudentForm] = useState({
    name: '',
    studentId: '',
    email: '',
    department: 'Computer Science & Engineering',
    semester: 'Semester 5',
    section: 'Section A',
    attendance: 85,
    gpa: 3.6,
  });

  const [facultyForm, setFacultyForm] = useState({
    name: '',
    facultyId: '',
    email: '',
    department: 'Computer Science & Engineering',
    designation: 'Associate Professor',
    office: 'Turing Hall, Suite 308',
    weeklyLoad: 16,
    availability: 'Mon - Fri: 08:30 – 17:00',
    assignedSubjects: 'CS-401, CS-310',
  });

  const [deptForm, setDeptForm] = useState({
    name: '',
    code: '',
    head: '',
    facultyCount: 15,
    studentCount: 250,
  });

  const [subjectForm, setSubjectForm] = useState({
    code: '',
    name: '',
    department: 'Computer Science & Engineering',
    semester: 'Semester 5',
    credits: 3,
    facultyName: 'Prof. Priya Mehta',
    totalLectures: 30,
    syllabusProgress: 65,
  });

  const [announcementForm, setNewAnnouncement] = useState({
    title: '',
    category: 'Institutional Notice',
    content: '',
    important: false,
    author: currentUser?.name || 'Rahul Verma (Registrar)',
    targetRoles: ['all'],
  });

  // Calculate statistics
  const totalStudentsCount = students.length * 150;
  const totalFacultyCount = facultyMembers.length * 14;
  const pendingLeaves = leaves.filter((l) => l.status === 'Pending');

  // Filtered Students
  const filteredStudents = students.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(studentSearch.toLowerCase()) ||
                          s.studentId.toLowerCase().includes(studentSearch.toLowerCase()) ||
                          s.email.toLowerCase().includes(studentSearch.toLowerCase());
    const matchesDept = studentDeptFilter === 'all' || s.department === studentDeptFilter;
    const matchesSection = studentSectionFilter === 'all' || s.section === studentSectionFilter;
    return matchesSearch && matchesDept && matchesSection;
  });

  // Filtered Faculty
  const filteredFaculty = facultyMembers.filter((f) => {
    const matchesSearch = f.name.toLowerCase().includes(facultySearch.toLowerCase()) ||
                          f.facultyId.toLowerCase().includes(facultySearch.toLowerCase()) ||
                          f.email.toLowerCase().includes(facultySearch.toLowerCase());
    const matchesDept = facultyDeptFilter === 'all' || f.department === facultyDeptFilter;
    return matchesSearch && matchesDept;
  });

  // Student Actions
  const handleSaveStudent = (e) => {
    e.preventDefault();
    if (editingStudent) {
      updateStudent(editingStudent.id, studentForm);
      setEditingStudent(null);
    } else {
      addStudent(studentForm);
      setIsAddStudentOpen(false);
    }
    setStudentForm({
      name: '',
      studentId: '',
      email: '',
      department: 'Computer Science & Engineering',
      semester: 'Semester 5',
      section: 'Section A',
      attendance: 85,
      gpa: 3.6,
    });
  };

  const handleOpenEditStudent = (std) => {
    setEditingStudent(std);
    setStudentForm({
      name: std.name,
      studentId: std.studentId,
      email: std.email,
      department: std.department,
      semester: std.semester,
      section: std.section,
      attendance: std.attendance,
      gpa: std.gpa,
    });
  };

  // Faculty Actions
  const handleSaveFaculty = (e) => {
    e.preventDefault();
    const assignedArr = typeof facultyForm.assignedSubjects === 'string'
      ? facultyForm.assignedSubjects.split(',').map((s) => s.trim())
      : facultyForm.assignedSubjects;

    if (editingFaculty) {
      updateFacultyMember(editingFaculty.id, { ...facultyForm, assignedSubjects: assignedArr });
      setEditingFaculty(null);
    } else {
      addFacultyMember({ ...facultyForm, assignedSubjects: assignedArr });
      setIsAddFacultyOpen(false);
    }
    setFacultyForm({
      name: '',
      facultyId: '',
      email: '',
      department: 'Computer Science & Engineering',
      designation: 'Associate Professor',
      office: 'Turing Hall, Suite 308',
      weeklyLoad: 16,
      availability: 'Mon - Fri: 08:30 – 17:00',
      assignedSubjects: 'CS-401, CS-310',
    });
  };

  const handleOpenEditFaculty = (fac) => {
    setEditingFaculty(fac);
    setFacultyForm({
      name: fac.name,
      facultyId: fac.facultyId,
      email: fac.email,
      department: fac.department,
      designation: fac.designation,
      office: fac.office,
      weeklyLoad: fac.weeklyLoad,
      availability: fac.availability,
      assignedSubjects: Array.isArray(fac.assignedSubjects) ? fac.assignedSubjects.join(', ') : fac.assignedSubjects,
    });
  };

  // Department Actions
  const handleSaveDept = (e) => {
    e.preventDefault();
    if (editingDept) {
      updateDepartment(editingDept.id, deptForm);
      setEditingDept(null);
    } else {
      addDepartment(deptForm);
      setIsAddDeptOpen(false);
    }
    setDeptForm({ name: '', code: '', head: '', facultyCount: 15, studentCount: 250 });
  };

  // Subject Actions
  const handleSaveSubject = (e) => {
    e.preventDefault();
    if (editingSubject) {
      updateSubject(editingSubject.id, subjectForm);
      setEditingSubject(null);
    } else {
      addSubject(subjectForm);
      setIsAddSubjectOpen(false);
    }
    setSubjectForm({
      code: '',
      name: '',
      department: 'Computer Science & Engineering',
      semester: 'Semester 5',
      credits: 3,
      facultyName: 'Prof. Priya Mehta',
      totalLectures: 30,
      syllabusProgress: 65,
    });
  };

  const handleGenerateInvite = () => {
    const code = `TYMLY-ADMIN-${Math.random().toString(36).substring(2, 7).toUpperCase()}-${new Date().getFullYear()}`;
    setGeneratedInvite(code);
    navigator.clipboard?.writeText(code);
    toast.success(`Generated & copied invite passcode: ${code}`);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-semibold text-amber-700 mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Chief Academic Registrar • Institutional Administration</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-tymly-text tracking-tight">
            Institutional Administration Console
          </h2>
          <p className="text-xs sm:text-sm text-tymly-muted mt-1">
            Oversee students, faculty appointments, departments, course timetables, and campus facilities.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setIsAddStudentOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <UserPlus className="w-4 h-4" />
            <span>Enroll Student</span>
          </button>
          <button
            onClick={() => setIsAddFacultyOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Users className="w-4 h-4" />
            <span>Appoint Faculty</span>
          </button>
          <button
            onClick={handleGenerateInvite}
            className="px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-semibold text-amber-800 transition-all flex items-center gap-1.5"
            title="Generate Fast Invitation Passcode"
          >
            <Key className="w-4 h-4" />
            <span>Generate Passcode</span>
          </button>
        </div>
      </div>

      {generatedInvite && (
        <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs text-amber-900 animate-in fade-in">
          <span>
            Active Invitation Passcode: <strong className="font-mono text-sm px-2 py-0.5 bg-white rounded border border-amber-200">{generatedInvite}</strong> (Copied to clipboard)
          </span>
          <button onClick={() => setGeneratedInvite('')} className="text-xs text-amber-700 hover:underline">
            Dismiss
          </button>
        </div>
      )}

      {/* 2. Institutional Analytics Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <StatCard
          title="Total Students"
          value={`${students.length} Registered`}
          subtext="8 Active in Demo"
          icon={GraduationCap}
          colorVariant="indigo"
        />
        <StatCard
          title="Appointed Faculty"
          value={`${facultyMembers.length} Faculty`}
          subtext="5 Departments"
          icon={Users}
          colorVariant="purple"
        />
        <StatCard
          title="Departments"
          value={`${departments.length} Divisions`}
          subtext="CSE, EEE, DSAI, Math"
          icon={Building}
          colorVariant="cyan"
        />
        <StatCard
          title="Classrooms & Labs"
          value={`${classrooms.length} Halls`}
          subtext={`${classrooms.filter((c) => c.isAvailable).length} Available`}
          icon={MapPin}
          colorVariant="emerald"
        />
        <StatCard
          title="Curriculum Subjects"
          value={`${subjects.length} Courses`}
          subtext="Accredited 2026"
          icon={BookOpen}
          colorVariant="amber"
        />
        <StatCard
          title="Pending Approvals"
          value={`${pendingLeaves.length} Requests`}
          subtext="Leaves & Waivers"
          icon={FileText}
          colorVariant={pendingLeaves.length > 0 ? 'rose' : 'emerald'}
        />
      </div>

      {/* 3. Section Navigation Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-tymly-border flex flex-wrap items-center gap-1.5 shadow-subtle text-xs font-semibold">
        {[
          { id: 'overview', label: '📊 Control Overview' },
          { id: 'students', label: `🎓 Students Directory (${students.length})` },
          { id: 'faculty', label: `👩‍🏫 Faculty Directory (${facultyMembers.length})` },
          { id: 'departments', label: `🏛️ Departments (${departments.length})` },
          { id: 'subjects', label: `📚 Subjects (${subjects.length})` },
          { id: 'classrooms', label: `📍 Classrooms (${classrooms.length})` },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl transition-all ${
              activeTab === tab.id
                ? 'bg-primary text-white shadow-sm'
                : 'text-tymly-muted hover:text-tymly-text hover:bg-slate-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 4. Tab Contents */}

      {/* TAB A: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Quick Management Shortcuts */}
            <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
              <h3 className="font-heading font-bold text-lg text-tymly-text mb-1">
                Institutional Administrative Operations
              </h3>
              <p className="text-xs text-tymly-muted mb-4">
                Rapid access to registry management, department allocations, and course schedules
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <button
                  onClick={() => setActiveTab('students')}
                  className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 text-left hover:bg-indigo-100/60 transition-all card-hover"
                >
                  <GraduationCap className="w-5 h-5 text-primary mb-2" />
                  <p className="text-xs font-bold text-tymly-text">Manage Students</p>
                  <p className="text-[10px] text-tymly-muted mt-0.5">Filter by Sec & Sem</p>
                </button>
                <button
                  onClick={() => setActiveTab('faculty')}
                  className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200 text-left hover:bg-purple-100/60 transition-all card-hover"
                >
                  <Users className="w-5 h-5 text-purple-700 mb-2" />
                  <p className="text-xs font-bold text-tymly-text">Faculty Roster</p>
                  <p className="text-[10px] text-tymly-muted mt-0.5">Load & Availability</p>
                </button>
                <button
                  onClick={() => setActiveTab('departments')}
                  className="p-4 rounded-2xl bg-cyan-50/60 border border-cyan-200 text-left hover:bg-cyan-100/60 transition-all card-hover"
                >
                  <Building className="w-5 h-5 text-cyan-700 mb-2" />
                  <p className="text-xs font-bold text-tymly-text">Departments</p>
                  <p className="text-[10px] text-tymly-muted mt-0.5">Heads & Divisions</p>
                </button>
                <button
                  onClick={() => setActiveTab('subjects')}
                  className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-left hover:bg-amber-100/60 transition-all card-hover"
                >
                  <BookOpen className="w-5 h-5 text-amber-700 mb-2" />
                  <p className="text-xs font-bold text-tymly-text">Curriculum</p>
                  <p className="text-[10px] text-tymly-muted mt-0.5">Syllabus & Credits</p>
                </button>
              </div>
            </div>

            {/* Pending Statutory Leave Reviews */}
            <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-tymly-text">Registrar Leave Clearances</h3>
                  <p className="text-xs text-tymly-muted">Faculty Duty Leaves (OD) and statutory student attendance waivers</p>
                </div>
                <Badge variant={pendingLeaves.length > 0 ? 'amber' : 'success'}>
                  {pendingLeaves.length} Pending
                </Badge>
              </div>

              <div className="space-y-3">
                {leaves.map((lv) => (
                  <div key={lv.id} className="p-4 rounded-2xl bg-slate-50 border border-tymly-border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-xs text-tymly-text">{lv.applicantName}</h4>
                        <Badge variant={lv.applicantRole === 'faculty' ? 'purple' : 'indigo'} size="sm">
                          {lv.applicantRole}
                        </Badge>
                        <span className="text-[11px] font-medium text-tymly-muted">• {lv.type}</span>
                      </div>
                      <p className="text-xs text-tymly-muted">
                        Dates: <strong>{lv.startDate}</strong> to <strong>{lv.endDate}</strong> • Applied: {lv.appliedDate}
                      </p>
                      <p className="text-xs text-tymly-text italic bg-white p-2 rounded-xl border border-slate-200">
                        "{lv.reason}"
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-2 sm:pt-0 shrink-0">
                      {lv.status === 'Pending' ? (
                        <>
                          <button
                            onClick={() => reviewLeave(lv.id, 'Approved', currentUser?.name || 'Rahul Verma (Registrar)', 'Official Registrar clearance granted.')}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center gap-1"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => reviewLeave(lv.id, 'Rejected', currentUser?.name || 'Rahul Verma (Registrar)', 'Attendance quota exceeded.')}
                            className="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors border border-rose-200 flex items-center gap-1"
                          >
                            <XCircle className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </>
                      ) : (
                        <Badge variant={lv.status === 'Approved' ? 'success' : 'danger'}>
                          {lv.status}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Col: Institutional Holidays & Facilities */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-bold text-base text-tymly-text">Academic Calendar Holidays</h3>
                <Calendar className="w-4 h-4 text-primary" />
              </div>
              <div className="space-y-2.5">
                {holidays.map((h) => (
                  <div key={h.id} className="p-3 rounded-xl bg-slate-50 border border-tymly-border flex items-center justify-between">
                    <div>
                      <h5 className="font-bold text-xs text-tymly-text">{h.name}</h5>
                      <p className="text-[11px] text-tymly-muted mt-0.5">{h.date}</p>
                    </div>
                    <Badge variant="neutral" size="sm">{h.days} days</Badge>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-heading font-bold text-base text-tymly-text">Classroom Status</h3>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">
                  {classrooms.filter((c) => c.isAvailable).length}/{classrooms.length} Ready
                </span>
              </div>
              <div className="space-y-2.5 text-xs">
                {classrooms.slice(0, 4).map((rm) => (
                  <div key={rm.id} className="p-3 rounded-xl bg-slate-50 border border-tymly-border flex items-center justify-between">
                    <div>
                      <p className="font-bold text-tymly-text">{rm.name}</p>
                      <p className="text-[10px] text-tymly-muted">{rm.block} • Cap: {rm.capacity}</p>
                    </div>
                    <button
                      onClick={() => toggleClassroomStatus(rm.id)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold ${
                        rm.isAvailable
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {rm.isAvailable ? 'Available' : 'Occupied'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB B: STUDENTS MANAGEMENT */}
      {activeTab === 'students' && (
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="font-heading font-bold text-lg text-tymly-text">Student Directory & Academic Profiles</h3>
              <p className="text-xs text-tymly-muted">Manage enrolled students, monitor attendance percentages, and section assignments</p>
            </div>
            <button
              onClick={() => setIsAddStudentOpen(true)}
              className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <UserPlus className="w-4 h-4" />
              <span>Enroll New Student</span>
            </button>
          </div>

          {/* Search & Filters */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3 bg-slate-50 rounded-2xl border border-tymly-border text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-tymly-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Search name, roll number, email..."
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-tymly-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <select
                value={studentDeptFilter}
                onChange={(e) => setStudentDeptFilter(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-tymly-border rounded-xl font-medium"
              >
                <option value="all">All Departments</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>
            <div>
              <select
                value={studentSectionFilter}
                onChange={(e) => setStudentSectionFilter(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-tymly-border rounded-xl font-medium"
              >
                <option value="all">All Sections</option>
                <option value="Section A">Section A</option>
                <option value="Section B">Section B</option>
              </select>
            </div>
          </div>

          {/* Students Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-tymly-border text-tymly-muted uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-semibold">Student</th>
                  <th className="pb-3 font-semibold">Roll No</th>
                  <th className="pb-3 font-semibold">Department & Sem</th>
                  <th className="pb-3 font-semibold">Section</th>
                  <th className="pb-3 font-semibold">Attendance</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tymly-border">
                {filteredStudents.map((std) => (
                  <tr key={std.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={std.avatar}
                          alt={std.name}
                          className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <p className="font-bold text-tymly-text">{std.name}</p>
                          <p className="text-[10px] text-tymly-muted">{std.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-2 font-mono font-bold text-primary">{std.studentId}</td>
                    <td className="py-3 pr-2">
                      <p className="text-tymly-text">{std.department}</p>
                      <p className="text-[10px] text-tymly-muted">{std.semester}</p>
                    </td>
                    <td className="py-3 pr-2">
                      <Badge variant="indigo" size="sm">{std.section}</Badge>
                    </td>
                    <td className="py-3 pr-2">
                      <span className={`font-black ${std.attendance >= 75 ? 'text-emerald-600' : 'text-rose-600'}`}>
                        {std.attendance}%
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => setViewingStudent(std)}
                          className="p-1.5 text-tymly-muted hover:text-primary rounded-lg hover:bg-indigo-50"
                          title="View Profile"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenEditStudent(std)}
                          className="p-1.5 text-tymly-muted hover:text-indigo-600 rounded-lg hover:bg-indigo-50"
                          title="Edit Student"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setStudentToDelete(std)}
                          className="p-1.5 text-tymly-muted hover:text-rose-600 rounded-lg hover:bg-rose-50"
                          title="Delete Student"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB C: FACULTY DIRECTORY */}
      {activeTab === 'faculty' && (
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="font-heading font-bold text-lg text-tymly-text">Faculty Roster & Teaching Allocations</h3>
              <p className="text-xs text-tymly-muted">Manage appointed professors, workloads, subject assignments, and availability</p>
            </div>
            <button
              onClick={() => setIsAddFacultyOpen(true)}
              className="px-4 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Users className="w-4 h-4" />
              <span>Appoint Faculty</span>
            </button>
          </div>

          {/* Search & Filter */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 bg-slate-50 rounded-2xl border border-tymly-border text-xs">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-tymly-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={facultySearch}
                onChange={(e) => setFacultySearch(e.target.value)}
                placeholder="Search faculty name, ID, email..."
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-tymly-border rounded-xl focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <select
                value={facultyDeptFilter}
                onChange={(e) => setFacultyDeptFilter(e.target.value)}
                className="w-full px-3 py-1.5 bg-white border border-tymly-border rounded-xl font-medium"
              >
                <option value="all">All Academic Departments</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Faculty Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-tymly-border text-tymly-muted uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-semibold">Faculty Member</th>
                  <th className="pb-3 font-semibold">Faculty ID</th>
                  <th className="pb-3 font-semibold">Department & Designation</th>
                  <th className="pb-3 font-semibold">Weekly Load</th>
                  <th className="pb-3 font-semibold">Availability</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tymly-border">
                {filteredFaculty.map((fac) => (
                  <tr key={fac.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={fac.avatar}
                          alt={fac.name}
                          className="w-8 h-8 rounded-full object-cover border border-purple-200 shrink-0"
                        />
                        <div>
                          <p className="font-bold text-tymly-text">{fac.name}</p>
                          <p className="text-[10px] text-tymly-muted">{fac.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 pr-2 font-mono font-bold text-purple-700">{fac.facultyId}</td>
                    <td className="py-3 pr-2">
                      <p className="text-tymly-text font-medium">{fac.designation}</p>
                      <p className="text-[10px] text-tymly-muted">{fac.department}</p>
                    </td>
                    <td className="py-3 pr-2">
                      <Badge variant="purple" size="sm">{fac.weeklyLoad} hrs/wk</Badge>
                    </td>
                    <td className="py-3 pr-2 text-tymly-muted text-[11px]">{fac.availability}</td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => handleOpenEditFaculty(fac)}
                          className="p-1.5 text-tymly-muted hover:text-purple-700 rounded-lg hover:bg-purple-50"
                          title="Edit Faculty"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setFacultyToDelete(fac)}
                          className="p-1.5 text-tymly-muted hover:text-rose-600 rounded-lg hover:bg-rose-50"
                          title="Remove Faculty"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB D: DEPARTMENTS */}
      {activeTab === 'departments' && (
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="font-heading font-bold text-lg text-tymly-text">Academic Departments & Divisions</h3>
              <p className="text-xs text-tymly-muted">Oversee faculties, semester cohorts, and appointed department heads</p>
            </div>
            <button
              onClick={() => setIsAddDeptOpen(true)}
              className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Add Department</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departments.map((dept) => (
              <div key={dept.id} className="p-5 rounded-2xl border border-tymly-border bg-slate-50/50 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                      {dept.code}
                    </span>
                    <h4 className="font-bold text-sm text-tymly-text mt-1">{dept.name}</h4>
                  </div>
                  <button
                    onClick={() => {
                      setEditingDept(dept);
                      setDeptForm({
                        name: dept.name,
                        code: dept.code,
                        head: dept.head,
                        facultyCount: dept.facultyCount,
                        studentCount: dept.studentCount,
                      });
                    }}
                    className="p-1.5 text-tymly-muted hover:text-primary rounded-lg hover:bg-white"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-tymly-muted">
                  Department Head: <strong className="text-tymly-text">{dept.head}</strong>
                </p>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 text-center text-xs">
                  <div className="p-2 bg-white rounded-xl border border-slate-200">
                    <p className="font-bold text-tymly-text">{dept.facultyCount}</p>
                    <p className="text-[10px] text-tymly-muted">Faculty</p>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-slate-200">
                    <p className="font-bold text-tymly-text">{dept.studentCount}</p>
                    <p className="text-[10px] text-tymly-muted">Students</p>
                  </div>
                  <div className="p-2 bg-white rounded-xl border border-slate-200">
                    <p className="font-bold text-primary">8 Sems</p>
                    <p className="text-[10px] text-tymly-muted">Sec A, B</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB E: SUBJECTS CURRICULUM */}
      {activeTab === 'subjects' && (
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h3 className="font-heading font-bold text-lg text-tymly-text">Accredited Subjects & Curriculum</h3>
              <p className="text-xs text-tymly-muted">Course credits, allocated instructors, and semester lecture targets</p>
            </div>
            <button
              onClick={() => setIsAddSubjectOpen(true)}
              className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Add Subject</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-tymly-border text-tymly-muted uppercase tracking-wider text-[10px]">
                  <th className="pb-3 font-semibold">Subject Code & Name</th>
                  <th className="pb-3 font-semibold">Department</th>
                  <th className="pb-3 font-semibold">Credits</th>
                  <th className="pb-3 font-semibold">Assigned Faculty</th>
                  <th className="pb-3 font-semibold">Syllabus Progress</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-tymly-border">
                {subjects.map((sub) => (
                  <tr key={sub.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-primary px-2 py-0.5 rounded bg-indigo-50 border border-indigo-200">
                          {sub.code}
                        </span>
                        <span className="font-bold text-tymly-text">{sub.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-2 text-tymly-muted">{sub.department}</td>
                    <td className="py-3 pr-2">
                      <Badge variant="indigo" size="sm">{sub.credits} Credits</Badge>
                    </td>
                    <td className="py-3 pr-2 font-medium text-tymly-text">{sub.facultyName}</td>
                    <td className="py-3 pr-2">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${sub.syllabusProgress}%` }}
                          />
                        </div>
                        <span className="text-[10px] text-tymly-muted">{sub.syllabusProgress}%</span>
                      </div>
                    </td>
                    <td className="py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => {
                            setEditingSubject(sub);
                            setSubjectForm({
                              code: sub.code,
                              name: sub.name,
                              department: sub.department,
                              semester: sub.semester,
                              credits: sub.credits,
                              facultyName: sub.facultyName,
                              totalLectures: sub.totalLectures,
                              syllabusProgress: sub.syllabusProgress,
                            });
                          }}
                          className="p-1.5 text-tymly-muted hover:text-primary rounded-lg hover:bg-slate-100"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => deleteSubject(sub.id)}
                          className="p-1.5 text-tymly-muted hover:text-rose-600 rounded-lg hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB F: CLASSROOMS */}
      {activeTab === 'classrooms' && (
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
          <div>
            <h3 className="font-heading font-bold text-lg text-tymly-text">Campus Classrooms & Lab Facilities</h3>
            <p className="text-xs text-tymly-muted">Toggle real-time room availability for smart scheduling collision checks</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classrooms.map((rm) => (
              <div key={rm.id} className="p-5 rounded-2xl border border-tymly-border bg-slate-50/50 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-tymly-text">{rm.name}</h4>
                  <Badge variant={rm.isAvailable ? 'success' : 'danger'} size="sm">
                    {rm.isAvailable ? 'Available' : 'Booked'}
                  </Badge>
                </div>
                <p className="text-xs text-tymly-muted">
                  Block: <strong>{rm.block}</strong> • Capacity: <strong>{rm.capacity} seats</strong>
                </p>
                <p className="text-[11px] text-tymly-text bg-white p-2.5 rounded-xl border border-slate-200">
                  Equipment: {rm.equipment}
                </p>
                <button
                  onClick={() => toggleClassroomStatus(rm.id)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-colors ${
                    rm.isAvailable
                      ? 'bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
                  }`}
                >
                  {rm.isAvailable ? 'Mark as In-Use' : 'Mark as Available'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODAL 1: ADD / EDIT STUDENT */}
      {(isAddStudentOpen || editingStudent) && (
        <Modal
          isOpen={true}
          onClose={() => {
            setIsAddStudentOpen(false);
            setEditingStudent(null);
          }}
          title={editingStudent ? `Edit Student: ${editingStudent.name}` : 'Enroll New Student'}
        >
          <form onSubmit={handleSaveStudent} className="space-y-3 text-xs">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Full Name</label>
              <input
                type="text"
                required
                value={studentForm.name}
                onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })}
                placeholder="Aarav Sharma"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Student Roll ID</label>
                <input
                  type="text"
                  required
                  value={studentForm.studentId}
                  onChange={(e) => setStudentForm({ ...studentForm, studentId: e.target.value })}
                  placeholder="CS-2024-8841"
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={studentForm.email}
                  onChange={(e) => setStudentForm({ ...studentForm, email: e.target.value })}
                  placeholder="name@university.edu"
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Department</label>
                <select
                  value={studentForm.department}
                  onChange={(e) => setStudentForm({ ...studentForm, department: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Section</label>
                <select
                  value={studentForm.section}
                  onChange={(e) => setStudentForm({ ...studentForm, section: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50"
                >
                  <option value="Section A">Section A</option>
                  <option value="Section B">Section B</option>
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsAddStudentOpen(false);
                  setEditingStudent(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
              >
                {editingStudent ? 'Update Student' : 'Enroll Student'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* MODAL 2: VIEW STUDENT PROFILE */}
      {viewingStudent && (
        <Modal
          isOpen={true}
          onClose={() => setViewingStudent(null)}
          title={`Student Dossier: ${viewingStudent.name}`}
        >
          <div className="space-y-4 text-xs">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200">
              <img
                src={viewingStudent.avatar}
                alt={viewingStudent.name}
                className="w-14 h-14 rounded-full object-cover border-2 border-indigo-300"
              />
              <div>
                <h4 className="text-base font-bold text-tymly-text">{viewingStudent.name}</h4>
                <p className="font-mono text-primary font-bold">{viewingStudent.studentId}</p>
                <p className="text-tymly-muted">{viewingStudent.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-tymly-muted">Department</span>
                <p className="font-bold text-tymly-text mt-0.5">{viewingStudent.department}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-tymly-muted">Cohort & Section</span>
                <p className="font-bold text-tymly-text mt-0.5">{viewingStudent.semester} • {viewingStudent.section}</p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-tymly-muted">Overall Attendance</span>
                <p className={`font-black text-sm mt-0.5 ${viewingStudent.attendance >= 75 ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {viewingStudent.attendance}% ({viewingStudent.attendance >= 75 ? 'Compliant' : 'Warning'})
                </p>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-tymly-muted">Academic Advisor</span>
                <p className="font-bold text-tymly-text mt-0.5">{viewingStudent.advisor || 'Prof. Priya Mehta'}</p>
              </div>
            </div>

            <div className="pt-3 border-t border-tymly-border flex justify-end">
              <button
                onClick={() => setViewingStudent(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL 3: DELETE STUDENT CONFIRMATION */}
      {studentToDelete && (
        <Modal
          isOpen={true}
          onClose={() => setStudentToDelete(null)}
          title="Confirm Student Expulsion / Removal"
        >
          <div className="space-y-4 text-xs">
            <p className="text-tymly-muted">
              Are you sure you want to permanently remove <strong className="text-tymly-text">{studentToDelete.name}</strong> ({studentToDelete.studentId}) from the academic registry? This action will unlink all attendance history.
            </p>
            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                onClick={() => setStudentToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteStudent(studentToDelete.id);
                  setStudentToDelete(null);
                }}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL 4: ADD / EDIT FACULTY */}
      {(isAddFacultyOpen || editingFaculty) && (
        <Modal
          isOpen={true}
          onClose={() => {
            setIsAddFacultyOpen(false);
            setEditingFaculty(null);
          }}
          title={editingFaculty ? `Edit Faculty: ${editingFaculty.name}` : 'Appoint New Faculty Member'}
        >
          <form onSubmit={handleSaveFaculty} className="space-y-3 text-xs">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Full Name & Title</label>
              <input
                type="text"
                required
                value={facultyForm.name}
                onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })}
                placeholder="Prof. Priya Mehta"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Faculty ID</label>
                <input
                  type="text"
                  required
                  value={facultyForm.facultyId}
                  onChange={(e) => setFacultyForm({ ...facultyForm, facultyId: e.target.value })}
                  placeholder="FAC-ENG-104"
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={facultyForm.email}
                  onChange={(e) => setFacultyForm({ ...facultyForm, email: e.target.value })}
                  placeholder="faculty@tymly.demo"
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Department</label>
                <select
                  value={facultyForm.department}
                  onChange={(e) => setFacultyForm({ ...facultyForm, department: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Weekly Load (Hours)</label>
                <input
                  type="number"
                  value={facultyForm.weeklyLoad}
                  onChange={(e) => setFacultyForm({ ...facultyForm, weeklyLoad: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Assigned Subjects (Comma-separated)</label>
              <input
                type="text"
                value={facultyForm.assignedSubjects}
                onChange={(e) => setFacultyForm({ ...facultyForm, assignedSubjects: e.target.value })}
                placeholder="CS-401, CS-310, CS-420"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>

            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsAddFacultyOpen(false);
                  setEditingFaculty(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-purple-700 hover:bg-purple-800 text-white text-xs font-semibold shadow-sm"
              >
                {editingFaculty ? 'Update Faculty' : 'Appoint Faculty'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* MODAL 5: DELETE FACULTY CONFIRMATION */}
      {facultyToDelete && (
        <Modal
          isOpen={true}
          onClose={() => setFacultyToDelete(null)}
          title="Confirm Faculty Removal"
        >
          <div className="space-y-4 text-xs">
            <p className="text-tymly-muted">
              Are you sure you want to remove <strong className="text-tymly-text">{facultyToDelete.name}</strong> ({facultyToDelete.facultyId}) from the faculty registry?
            </p>
            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                onClick={() => setFacultyToDelete(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  deleteFacultyMember(facultyToDelete.id);
                  setFacultyToDelete(null);
                }}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
              >
                Confirm Delete
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* MODAL 6: ADD / EDIT DEPARTMENT */}
      {(isAddDeptOpen || editingDept) && (
        <Modal
          isOpen={true}
          onClose={() => {
            setIsAddDeptOpen(false);
            setEditingDept(null);
          }}
          title={editingDept ? `Edit Department: ${editingDept.name}` : 'Create Academic Department'}
        >
          <form onSubmit={handleSaveDept} className="space-y-3 text-xs">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Department Name</label>
              <input
                type="text"
                required
                value={deptForm.name}
                onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })}
                placeholder="e.g. Mechanical & Aerospace Engineering"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Code</label>
                <input
                  type="text"
                  required
                  value={deptForm.code}
                  onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })}
                  placeholder="MAE"
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border font-mono uppercase"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Department Chair / Head</label>
                <input
                  type="text"
                  required
                  value={deptForm.head}
                  onChange={(e) => setDeptForm({ ...deptForm, head: e.target.value })}
                  placeholder="Prof. Name"
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border"
                />
              </div>
            </div>
            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsAddDeptOpen(false);
                  setEditingDept(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
              >
                {editingDept ? 'Update Department' : 'Save Department'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* MODAL 7: ADD / EDIT SUBJECT */}
      {(isAddSubjectOpen || editingSubject) && (
        <Modal
          isOpen={true}
          onClose={() => {
            setIsAddSubjectOpen(false);
            setEditingSubject(null);
          }}
          title={editingSubject ? `Edit Subject: ${editingSubject.code}` : 'Add Subject to Curriculum'}
        >
          <form onSubmit={handleSaveSubject} className="space-y-3 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Course Code</label>
                <input
                  type="text"
                  required
                  value={subjectForm.code}
                  onChange={(e) => setSubjectForm({ ...subjectForm, code: e.target.value })}
                  placeholder="CS-501"
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Credits</label>
                <input
                  type="number"
                  min="1"
                  max="6"
                  value={subjectForm.credits}
                  onChange={(e) => setSubjectForm({ ...subjectForm, credits: Number(e.target.value) })}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Subject Name</label>
              <input
                type="text"
                required
                value={subjectForm.name}
                onChange={(e) => setSubjectForm({ ...subjectForm, name: e.target.value })}
                placeholder="Compiler Construction & Optimizations"
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Department</label>
                <select
                  value={subjectForm.department}
                  onChange={(e) => setSubjectForm({ ...subjectForm, department: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50"
                >
                  {departments.map((d) => (
                    <option key={d.id} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Assigned Faculty</label>
                <select
                  value={subjectForm.facultyName}
                  onChange={(e) => setSubjectForm({ ...subjectForm, facultyName: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50"
                >
                  {facultyMembers.map((f) => (
                    <option key={f.id} value={f.name}>{f.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setIsAddSubjectOpen(false);
                  setEditingSubject(null);
                }}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
              >
                {editingSubject ? 'Update Subject' : 'Add Subject'}
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};