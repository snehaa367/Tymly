import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  UserCheck,
  ChevronDown,
  Play,
  Key
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_CREDENTIALS, DEMO_USERS } from '../../data/mockData';
import toast from 'react-hot-toast';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { loginWithCredentials, loginAsRole } = useAuth();

  const [email, setEmail] = useState('aarav.student@tymly.demo');
  const [password, setPassword] = useState('Demo@123');
  const [selectedRole, setSelectedRole] = useState('student');
  const [showDemoChooser, setShowDemoChooser] = useState(true);

  const demoAccounts = [
    {
      role: 'student',
      name: 'Aarav Sharma',
      email: 'aarav.student@tymly.demo',
      badge: 'Student',
      icon: '🎓',
      desc: 'Lecture countdown, 75% attendance rule, leave requests',
    },
    {
      role: 'faculty',
      name: 'Priya Mehta',
      email: 'priya.faculty@tymly.demo',
      badge: 'Faculty',
      icon: '👩‍🏫',
      desc: 'Teaching hours, course timetable, leave approvals',
    },
    {
      role: 'admin',
      name: 'Rahul Verma',
      email: 'admin@tymly.demo',
      badge: 'Administrator',
      icon: '🛡️',
      desc: 'Master directory, campus bulletins, holiday calendar',
    },
  ];

  const handleStandardSubmit = (e) => {
    e.preventDefault();
    const success = loginWithCredentials(email, password, selectedRole);
    if (success) {
      toast.success(`Welcome back! Signed in as ${selectedRole.toUpperCase()}`);
      navigate('/dashboard');
    } else {
      toast.error('Invalid credentials. For demo mode, try password: Demo@123');
    }
  };

  const handleInstantDemoLogin = (role) => {
    loginAsRole(role);
    toast.success(`Loaded ${role.toUpperCase()} workspace with demo dataset.`);
    navigate('/dashboard');
  };

  const handlePrefillAccount = (acc) => {
    setEmail(acc.email);
    setPassword('Demo@123');
    setSelectedRole(acc.role);
    toast.success(`Loaded credentials for ${acc.name}`);
  };

  return (
    <div className="min-h-screen bg-tymly-bg flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link to="/" className="inline-flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-heading font-black text-xl shadow-md">
            T
          </div>
          <span className="font-heading font-bold text-2xl text-tymly-text tracking-tight">
            TYMLY
          </span>
        </Link>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-tymly-text tracking-tight">
          Sign In to Your Workspace
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-tymly-muted">
          Access your personalized academic schedule & reminders
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl px-4">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl shadow-card border border-tymly-border">

          {/* Prominent Demo Mode Option Card */}
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-indigo-50/90 to-purple-50/70 border border-indigo-200 shadow-subtle">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live Demo Exploration
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                Instant Access
              </span>
            </div>

            <p className="text-xs text-tymly-muted mb-3">
              Explore all features with 4 preloaded demo accounts without creating a new login:
            </p>

            <button
              type="button"
              onClick={() => setShowDemoChooser(!showDemoChooser)}
              className="w-full py-2.5 px-4 rounded-xl bg-white border border-indigo-200 text-xs font-bold text-primary hover:bg-indigo-50 transition-colors flex items-center justify-between shadow-subtle mb-3"
            >
              <span className="flex items-center gap-2">
                <Play className="w-3.5 h-3.5 fill-primary" />
                Continue with Demo Account
              </span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showDemoChooser ? 'rotate-180' : ''}`} />
            </button>

            {showDemoChooser && (
              <div className="space-y-2 mt-2">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {demoAccounts.map((acc) => (
                    <div
                      key={acc.role}
                      className="p-3 bg-white rounded-xl border border-indigo-100 hover:border-indigo-300 transition-all shadow-subtle flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm">{acc.icon}</span>
                          <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-50 text-primary">
                            {acc.badge}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-tymly-text mt-1 truncate">{acc.name}</p>
                        <p className="text-[10px] text-tymly-muted font-mono truncate">{acc.email}</p>
                      </div>

                      <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => handleInstantDemoLogin(acc.role)}
                          className="flex-1 py-1 px-2 rounded-lg bg-primary hover:bg-primary-hover text-white text-[11px] font-semibold text-center transition-colors"
                        >
                          1-Click Login
                        </button>
                        <button
                          type="button"
                          onClick={() => handlePrefillAccount(acc)}
                          className="py-1 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-tymly-muted hover:text-tymly-text text-[11px] font-medium transition-colors"
                          title="Pre-fill email and password in form below"
                        >
                          Fill Form
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-2.5 rounded-xl bg-white/80 border border-indigo-100 flex items-center justify-between text-[11px] text-tymly-muted">
                  <div className="flex items-center gap-1.5">
                    <Key className="w-3.5 h-3.5 text-primary" />
                    <span>Demo Password for all:</span>
                  </div>
                  <code className="font-mono font-bold text-tymly-text bg-slate-100 px-2 py-0.5 rounded">
                    Demo@123
                  </code>
                </div>
              </div>
            )}
          </div>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-tymly-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-tymly-muted font-semibold">Or Sign In with Credentials</span>
            </div>
          </div>

          {/* Standard Form */}
          <form onSubmit={handleStandardSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase tracking-wider mb-1.5">
                Role Persona
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-tymly-border bg-slate-50 text-xs font-medium text-tymly-text focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="student">Student (Aarav Sharma)</option>
                <option value="faculty">Faculty / Instructor (Priya Mehta)</option>
                <option value="admin">Administrator (Rahul Verma)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase tracking-wider mb-1.5">
                Academic Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-tymly-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@university.edu"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-tymly-border text-xs text-tymly-text focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-tymly-text uppercase tracking-wider">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-tymly-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-tymly-border text-xs text-tymly-text focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-card transition-all flex items-center justify-center gap-2 mt-2"
            >
              <span>Sign In with Credentials</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Simulated Notice */}
          <div className="mt-6 p-3 bg-slate-50 rounded-xl border border-tymly-border text-[11px] text-tymly-muted flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>Simulated Demo Environment:</strong> No email verification is required and no real emails are dispatched. Sessions are safely persisted in your browser's LocalStorage.
            </span>
          </div>

          <div className="mt-6 text-center text-xs text-tymly-muted">
            Don't have an account yet?{' '}
            <Link to="/register" className="font-semibold text-primary hover:underline">
              Register now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

