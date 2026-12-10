import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  Clock,
  CheckCircle2,
  Calendar,
  Sparkles,
  Download
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { useAuth } from '../../context/AuthContext';
import { StatCard } from '../../components/common/StatCard';
import toast from 'react-hot-toast';

export const ReportsPage = () => {
  const { attendance, lectures } = useSchedule();
  const { currentRole } = useAuth();

  // Weekly Workload Data (Hours per day)
  const weeklyLoadData = [
    { day: 'Mon', lectureHours: 3.0, studyHours: 2.5 },
    { day: 'Tue', lectureHours: 3.0, studyHours: 3.0 },
    { day: 'Wed', lectureHours: 2.5, studyHours: 2.0 },
    { day: 'Thu', lectureHours: 1.75, studyHours: 4.0 },
    { day: 'Fri', lectureHours: 3.75, studyHours: 2.0 },
    { day: 'Sat', lectureHours: 0.0, studyHours: 4.5 },
    { day: 'Sun', lectureHours: 0.0, studyHours: 3.0 },
  ];

  // Subject Attendance Comparison
  const attendanceChartData = attendance.map((a) => ({
    name: a.subjectCode,
    subject: a.subjectName,
    percentage: a.percentage,
    attended: a.attended,
    total: a.totalClasses,
  }));

  // Monthly Velocity Data
  const monthlyTrendData = [
    { month: 'Aug', attendancePct: 94, studyHoursTotal: 65 },
    { month: 'Sep', attendancePct: 91, studyHoursTotal: 78 },
    { month: 'Oct', attendancePct: 86, studyHoursTotal: 92 },
    { month: 'Nov', attendancePct: 88.5, studyHoursTotal: 84 },
  ];

  // Credits distribution
  const creditsData = [
    { name: 'Core CS (11 Cr)', value: 11, color: '#4F46E5' },
    { name: 'Lab Practicum (2 Cr)', value: 2, color: '#0891B2' },
    { name: 'UX & Design (3 Cr)', value: 3, color: '#DB2777' },
    { name: 'Applied AI (4 Cr)', value: 4, color: '#059669' },
  ];

  const handleExport = () => {
    toast.success('Generated PDF Report & Academic Transcript summary.');
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Academic Performance Telemetry</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            Reports & Academic Productivity
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            Data visualizations of weekly study hours, attendance trends, and syllabus coverage.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-tymly-border text-xs font-semibold text-tymly-text shadow-subtle transition-all flex items-center gap-1.5"
        >
          <Download className="w-4 h-4 text-primary" />
          <span>Export Analytics</span>
        </button>
      </div>

      {/* 2. Top Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Weekly Class Time"
          value="14.0 hrs"
          subtext="5 Active Lecture Modules"
          icon={Clock}
          colorVariant="indigo"
        />
        <StatCard
          title="Self-Study Volume"
          value="21.0 hrs"
          subtext="Goal: 20 hrs/week"
          icon={TrendingUp}
          colorVariant="emerald"
          trend={+8.4}
          trendLabel="vs last week"
        />
        <StatCard
          title="Mean Attendance"
          value="88.5%"
          subtext="Above 75% threshold"
          icon={CheckCircle2}
          colorVariant="purple"
        />
        <StatCard
          title="Total Semester Credits"
          value="20 Credits"
          subtext="Full-time enrollment"
          icon={Calendar}
          colorVariant="cyan"
        />
      </div>

      {/* 3. Recharts Section: Weekly Workload & Attendance Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Workload Bar Chart */}
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading font-bold text-base text-tymly-text">
                Weekly Time Allocation (Hours)
              </h3>
              <p className="text-xs text-tymly-muted">Lecture attendance vs independent study</p>
            </div>
            <div className="flex items-center gap-3 text-xs font-medium">
              <span className="flex items-center gap-1.5 text-primary">
                <span className="w-2.5 h-2.5 rounded bg-primary" /> Classes
              </span>
              <span className="flex items-center gap-1.5 text-emerald-600">
                <span className="w-2.5 h-2.5 rounded bg-emerald-500" /> Study
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyLoadData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: '#777D91' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#777D91' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid #EAECF2',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="lectureHours" name="Class Hours" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="studyHours" name="Study Hours" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Subject-Wise Attendance Chart */}
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading font-bold text-base text-tymly-text">
                Subject Attendance Comparison
              </h3>
              <p className="text-xs text-tymly-muted">Compliance against 75% red-line threshold</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceChartData} layout="vertical" margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#F1F5F9" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#777D91' }} unit="%" />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#20243A', fontWeight: 600 }} tickLine={false} axisLine={false} />
                <Tooltip
                  formatter={(val) => [`${val}%`, 'Attendance']}
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid #EAECF2',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="percentage"
                  name="Attendance %"
                  fill="#4F46E5"
                  radius={[0, 6, 6, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 4. Monthly Velocity & Course Credits */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trend Area Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading font-bold text-base text-tymly-text">
                Monthly Study Velocity (Hours Logged)
              </h3>
              <p className="text-xs text-tymly-muted">Focus progression over the Fall 2026 term</p>
            </div>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorStudy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#777D91' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#777D91' }} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '12px',
                    border: '1px solid #EAECF2',
                    fontSize: '12px',
                  }}
                />
                <Area type="monotone" dataKey="studyHoursTotal" name="Hours Logged" stroke="#4F46E5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorStudy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Credits Distribution Pie */}
        <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
          <h3 className="font-heading font-bold text-base text-tymly-text mb-1">
            Curriculum Breakdown
          </h3>
          <p className="text-xs text-tymly-muted mb-4">Credit weight by discipline</p>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={creditsData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={65}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {creditsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 space-y-1.5 text-xs">
            {creditsData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-tymly-muted">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}
                </span>
                <span className="font-bold text-tymly-text">{item.value} Cr</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

