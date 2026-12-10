import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Clock,
  Calendar,
  Bell,
  CheckCircle2,
  AlertTriangle,
  Users,
  ShieldCheck,
  ChevronDown,
  BookOpen,
  GraduationCap,
  TrendingUp,
  MessageSquare,
  FileCheck,
  Check,
  Play,
  X
} from 'lucide-react';
import { Navbar } from '../../components/layout/Navbar';
import { Footer } from '../../components/layout/Footer';
import { useAuth } from '../../context/AuthContext';
import { DEMO_CREDENTIALS } from '../../data/mockData';

export const LandingPage = () => {
  const navigate = useNavigate();
  const { loginAsRole } = useAuth();
  const [activeFaq, setActiveFaq] = useState(null);
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  const handleQuickDemo = (role) => {
    loginAsRole(role);
    navigate('/dashboard');
  };

  const faqs = [
    {
      q: 'How does the timetable conflict detection work?',
      a: 'TYMLY evaluates start and end times across days of the week in real-time. If you attempt to schedule a lecture that overlaps with an existing class, lab, or tutorial, the system flags the collision with an audible alert and precise timing breakdown, preventing double-booking.',
    },
    {
      q: 'Can institutions export and import semester schedules?',
      a: 'Yes. Administrators can manage departments, courses, and schedules globally. The architecture is ready for CSV, iCal, and calendar synchronization.',
    },
    {
      q: 'How does attendance threshold monitoring alert students?',
      a: 'The platform constantly evaluates your attendance percentage against statutory minimums (e.g. 75%). When your percentage approaches or drops below the safety threshold, TYMLY issues predictive alerts and shows exactly how many classes you must attend to recover.',
    },
    {
      q: 'Is there a workflow for leaves and absences?',
      a: 'Yes! Students and faculty can lodge formal leave requests with supporting documents. Faculty advisors and department administrators can review, approve, or reject requests with audit comments.',
    },
  ];

  return (
    <div className="min-h-screen bg-tymly-bg text-tymly-text flex flex-col selection:bg-indigo-100 selection:text-primary">
      <Navbar />

      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-24 md:pt-28 md:pb-36 overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-indigo-200/50 via-purple-100/40 to-transparent blur-3xl -z-10 pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Tagline Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-6 animate-in fade-in slide-in-from-bottom-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Time well spent, classes well planned</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold font-heading text-tymly-text tracking-tight max-w-4xl mx-auto leading-[1.1]">
            Make Every <span className="text-primary underline decoration-indigo-200 decoration-wavy underline-offset-8">Class Count.</span>
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 text-base sm:text-lg lg:text-xl text-tymly-muted max-w-2xl mx-auto leading-relaxed">
            A unified, intelligent academic scheduling and lecture reminder platform. Eliminate timetable collisions, monitor attendance safety, coordinate leave requests, and synchronize campus life in one SaaS workspace.
          </p>

          {/* Primary Action Buttons */}
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setDemoModalOpen(true)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-base font-semibold shadow-card hover:shadow-elevated transition-all transform hover:-translate-y-0.5"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Explore Live Demo</span>
            </button>
            <Link
              to="/role-select"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-tymly-text border border-tymly-border text-base font-semibold shadow-subtle transition-all"
            >
              Get Started Free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-tymly-muted hover:text-tymly-text text-base font-semibold transition-all"
            >
              Learn More
            </a>
          </div>

          {/* Demo 1-Click Role Logins (3 Workspaces) */}
          <div className="mt-10 pt-6 max-w-2xl mx-auto border-t border-slate-200/80">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs uppercase tracking-wider font-bold text-tymly-muted">
                Explore Live Demo Accounts (Instant 1-Click Access):
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <button
                onClick={() => handleQuickDemo('student')}
                className="px-4 py-3 rounded-xl text-xs font-semibold bg-white border border-indigo-200 text-primary hover:bg-indigo-50 transition-all shadow-subtle flex flex-col items-center gap-1 group text-center"
              >
                <span className="text-lg">🎓</span>
                <span className="font-bold text-tymly-text group-hover:text-primary">Student</span>
                <span className="text-[10px] text-tymly-muted">Aarav Sharma</span>
              </button>
              <button
                onClick={() => handleQuickDemo('faculty')}
                className="px-4 py-3 rounded-xl text-xs font-semibold bg-white border border-purple-200 text-purple-700 hover:bg-purple-50 transition-all shadow-subtle flex flex-col items-center gap-1 group text-center"
              >
                <span className="text-lg">👩‍🏫</span>
                <span className="font-bold text-tymly-text group-hover:text-purple-700">Faculty</span>
                <span className="text-[10px] text-tymly-muted">Priya Mehta</span>
              </button>
              <button
                onClick={() => handleQuickDemo('admin')}
                className="px-4 py-3 rounded-xl text-xs font-semibold bg-white border border-amber-200 text-amber-700 hover:bg-amber-50 transition-all shadow-subtle flex flex-col items-center gap-1 group text-center"
              >
                <span className="text-lg">🛡️</span>
                <span className="font-bold text-tymly-text group-hover:text-amber-700">Administrator</span>
                <span className="text-[10px] text-tymly-muted">Rahul Verma</span>
              </button>
            </div>
            <p className="text-[11px] text-tymly-muted mt-2.5">
              Simulated Demo Password for all accounts: <code className="bg-slate-100 text-slate-800 px-1.5 py-0.5 rounded font-mono font-bold">Demo@123</code>
            </p>
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      {demoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-tymly-border relative">
            <button
              onClick={() => setDemoModalOpen(false)}
              className="absolute top-5 right-5 p-1 rounded-xl text-tymly-muted hover:text-tymly-text hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-primary mx-auto flex items-center justify-center mb-3">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold font-heading text-tymly-text">Choose a Demo Role</h3>
              <p className="text-xs text-tymly-muted mt-1">
                Explore TYMLY instantly with complete preloaded data. No signup required.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  role: 'student',
                  title: 'Student — Aarav Sharma',
                  email: 'aarav.student@tymly.demo',
                  icon: '🎓',
                  desc: 'Lecture countdown, 75% attendance alert, leave requests',
                  color: 'hover:border-indigo-400 hover:bg-indigo-50/50',
                },
                {
                  role: 'faculty',
                  title: 'Faculty — Priya Mehta',
                  email: 'priya.faculty@tymly.demo',
                  icon: '👩‍🏫',
                  desc: '16h teaching load, course schedules, leave approvals',
                  color: 'hover:border-purple-400 hover:bg-purple-50/50',
                },
                {
                  role: 'admin',
                  title: 'Administrator — Rahul Verma',
                  email: 'admin@tymly.demo',
                  icon: '🛡️',
                  desc: 'Master directory, campus bulletins, holiday calendar',
                  color: 'hover:border-amber-400 hover:bg-amber-50/50',
                },
              ].map((acc) => (
                <button
                  key={acc.role}
                  onClick={() => {
                    setDemoModalOpen(false);
                    handleQuickDemo(acc.role);
                  }}
                  className={`w-full p-3.5 rounded-2xl border border-tymly-border text-left transition-all flex items-center justify-between group ${acc.color}`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{acc.icon}</span>
                    <div>
                      <p className="text-xs font-bold text-tymly-text group-hover:text-primary transition-colors">
                        {acc.title}
                      </p>
                      <p className="text-[11px] text-tymly-muted font-mono">{acc.email}</p>
                      <p className="text-[10px] text-tymly-muted mt-0.5">{acc.desc}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-tymly-muted group-hover:text-primary transition-transform group-hover:translate-x-1" />
                </button>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-tymly-border flex items-center justify-between text-xs text-tymly-muted">
              <span>Demo Password: <strong className="text-tymly-text font-mono">Demo@123</strong></span>
              <Link to="/login" className="text-primary font-semibold hover:underline">
                Open Standard Login →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* 2. Core Features Section */}
      <section id="features" className="py-20 bg-white border-y border-tymly-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Engineered For Education</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-tymly-text mt-2">
              Everything Needed for Seamless Academic Flow
            </h2>
            <p className="mt-3 text-sm text-tymly-muted">
              Built from scratch to eliminate chaotic spreadsheets, missed class updates, and last-minute attendance crises.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: 'Smart Conflict Detection',
                desc: 'Intelligent algorithm detects overlapping lecture slots on the same day and prevents double-booking rooms and faculty.',
                color: 'bg-indigo-50 text-primary',
              },
              {
                icon: Bell,
                title: 'Intelligent Reminders',
                desc: 'Audible sound alerts, custom lead-time notifications, and priority badges for homework submissions and exams.',
                color: 'bg-purple-50 text-purple-600',
              },
              {
                icon: CheckCircle2,
                title: 'Attendance Safety Gauge',
                desc: 'Live calculation of attended classes against 75% minimum limits with proactive warning alerts before disbarment.',
                color: 'bg-emerald-50 text-emerald-600',
              },
              {
                icon: FileCheck,
                title: 'Leave Workflow System',
                desc: 'Students & faculty submit formal leave applications; advisors and administrators approve or reject in real time.',
                color: 'bg-amber-50 text-amber-600',
              },
              {
                icon: MessageSquare,
                title: 'Academic Community Hub',
                desc: 'Course discussion channels, peer problem-solving, professor replies, and topic threads to foster collaborative learning.',
                color: 'bg-cyan-50 text-cyan-600',
              },
              {
                icon: TrendingUp,
                title: 'Productivity & Study Analytics',
                desc: 'Recharts-driven breakdown of weekly teaching and study hours, monthly trends, and subject performance distribution.',
                color: 'bg-rose-50 text-rose-600',
              },
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="bg-tymly-bg p-6 rounded-2xl border border-tymly-border card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${feature.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-tymly-text mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-tymly-muted leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. How It Works Section */}
      <section id="how-it-works" className="py-20 bg-tymly-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Intuitive Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-tymly-text mt-2">
              How TYMLY Elevates Campus Productivity
            </h2>
            <p className="mt-3 text-sm text-tymly-muted">
              Simple steps to transform timetable chaos into structured academic progress.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {[
              {
                step: '01',
                title: 'Select Role & Setup Profile',
                desc: 'Log in as a student, professor, or campus administrator with tailored dashboards and personalized permissions.',
              },
              {
                step: '02',
                title: 'Build or Import Timetable',
                desc: 'Add lectures with subject codes, rooms, and timings. Our collision engine ensures your weekly plan is conflict-free.',
              },
              {
                step: '03',
                title: 'Track, Attend & Thrive',
                desc: 'Receive live countdown alerts, mark daily attendance, submit leave applications, and analyze semester productivity.',
              },
            ].map((step, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl border border-tymly-border shadow-subtle relative">
                <span className="font-heading font-black text-4xl text-indigo-100 absolute top-4 right-6">
                  {step.step}
                </span>
                <div className="w-10 h-10 rounded-xl bg-primary-light text-primary font-bold flex items-center justify-center mb-4 font-mono">
                  {step.step}
                </div>
                <h3 className="font-heading font-bold text-lg text-tymly-text mb-2">
                  {step.title}
                </h3>
                <p className="text-xs text-tymly-muted leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. User Categories Section (3 Academic Workspaces) */}
      <section id="roles" className="py-20 bg-white border-y border-tymly-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Tailored Workspaces</span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-tymly-text mt-2">
              Designed For Every Academic Role
            </h2>
            <p className="mt-3 text-sm text-tymly-muted">
              Whether you are attending lectures, preparing curricula, or managing an entire college registry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                role: 'student',
                title: 'Student Workspace',
                demoUser: 'Aarav Sharma',
                badge: 'Undergraduate',
                icon: GraduationCap,
                color: 'text-primary bg-indigo-50 border-indigo-200',
                points: ['Live countdown ticker', '75% Attendance alert safety', '1-Click leave applications', 'Peer community forum'],
              },
              {
                role: 'faculty',
                title: 'Faculty Portal',
                demoUser: 'Priya Mehta',
                badge: 'Professors & TAs',
                icon: BookOpen,
                color: 'text-purple-700 bg-purple-50 border-purple-200',
                points: ['Teaching hours analytics', 'Room & course scheduling', 'Student leave reviews', 'Class announcements'],
              },
              {
                role: 'admin',
                title: 'Administrator Console',
                demoUser: 'Rahul Verma',
                badge: 'Registrars & Deans',
                icon: ShieldCheck,
                color: 'text-amber-700 bg-amber-50 border-amber-200',
                points: ['Department management', 'Campus-wide announcements', 'Member directory CRUD', 'Institutional holiday config'],
              },
            ].map((cat, i) => {
              const Icon = cat.icon;
              return (
                <div
                  key={i}
                  className="bg-tymly-bg p-6 rounded-2xl border border-tymly-border flex flex-col justify-between card-hover"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 rounded-xl border ${cat.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] uppercase font-bold text-tymly-muted">{cat.badge}</span>
                    </div>

                    <h3 className="font-heading font-bold text-lg text-tymly-text mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-xs font-semibold text-primary mb-3">
                      Demo User: {cat.demoUser}
                    </p>

                    <ul className="space-y-2 text-xs text-tymly-muted mb-6">
                      {cat.points.map((pt, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => handleQuickDemo(cat.role)}
                    className="w-full py-2.5 rounded-xl bg-white hover:bg-primary hover:text-white border border-tymly-border text-xs font-semibold text-tymly-text transition-colors shadow-subtle flex items-center justify-center gap-1.5"
                  >
                    <span>Launch {cat.title.split(' ')[0]} Demo</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Got Questions?</span>
            <h2 className="text-3xl font-bold font-heading text-tymly-text mt-2">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-tymly-border bg-tymly-bg overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-tymly-text hover:text-primary transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-tymly-muted shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-sm text-tymly-muted leading-relaxed border-t border-slate-200/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Call to Action Banner */}
      <section className="py-16 bg-gradient-to-tr from-primary to-indigo-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
            Ready to Take Control of Your Academic Schedule?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-indigo-100 max-w-xl mx-auto">
            Experience conflict-free timetables, automated reminders, and instant leave approvals.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => setDemoModalOpen(true)}
              className="px-8 py-3.5 rounded-xl bg-white text-primary hover:bg-slate-50 text-sm font-bold shadow-card transition-all"
            >
              Explore Live Demo
            </button>
            <Link
              to="/role-select"
              className="px-8 py-3.5 rounded-xl bg-indigo-700/60 hover:bg-indigo-700 text-white border border-indigo-500 text-sm font-semibold transition-all"
            >
              Choose Persona & Launch
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
