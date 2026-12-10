import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Volume2,
  RefreshCw,
  Shield,
  Sparkles,
  Save,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchedule } from '../../context/ScheduleContext';
import { Badge } from '../../components/common/Badge';
import toast from 'react-hot-toast';

export const SettingsPage = () => {
  const { currentUser, currentRole, switchRole, updateProfile } = useAuth();
  const { resetToDefaults, playAlertSound } = useSchedule();

  const [name, setName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [department, setDepartment] = useState(currentUser?.department || '');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({ name, email, department });
    toast.success('Profile settings updated successfully!');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* 1. Header Banner */}
      <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>System & Account Configuration</span>
        </div>
        <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
          Settings & Preferences
        </h2>
        <p className="text-xs text-tymly-muted mt-1">
          Customize your user profile, notification sounds, and switch demo personas.
        </p>
      </div>

      {/* 2. Persona Role Switcher Card */}
      <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
        <div>
          <h3 className="font-heading font-bold text-base text-tymly-text">Switch Persona Role</h3>
          <p className="text-xs text-tymly-muted">
            Seamlessly toggle between role-specific workspaces to inspect Student, Faculty, or Admin features.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { id: 'student', label: '🎓 Student', user: 'Aarav Sharma' },
            { id: 'faculty', label: '👩‍🏫 Faculty', user: 'Priya Mehta' },
            { id: 'admin', label: '🛡️ Administrator', user: 'Rahul Verma' },
          ].map((r) => (
            <button
              key={r.id}
              onClick={() => {
                switchRole(r.id);
                toast.success(`Switched active persona to ${r.id.toUpperCase()}`);
              }}
              className={`p-3.5 rounded-2xl border text-left transition-all ${
                currentRole === r.id
                  ? 'border-primary bg-indigo-50/50 shadow-sm ring-1 ring-primary'
                  : 'border-tymly-border hover:bg-slate-50'
              }`}
            >
              <span className="font-bold text-xs text-tymly-text block">{r.label}</span>
              <span className="text-[11px] text-tymly-muted truncate block mt-0.5">{r.user}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Profile Information Form */}
      <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
        <div>
          <h3 className="font-heading font-bold text-base text-tymly-text">Academic Profile</h3>
          <p className="text-xs text-tymly-muted">Manage your personal identification details</p>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="flex items-center gap-4">
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={currentUser?.name}
              className="w-14 h-14 rounded-full object-cover border-2 border-indigo-200"
            />
            <div>
              <p className="text-xs font-bold text-tymly-text">{currentUser?.name}</p>
              <Badge variant="indigo" size="sm">{currentRole.toUpperCase()}</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Department / Division</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>

      {/* 4. Notification & Audio Preferences */}
      <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
        <div>
          <h3 className="font-heading font-bold text-base text-tymly-text">Notification Alerts</h3>
          <p className="text-xs text-tymly-muted">Configure Web Audio chime triggers and countdown alarms</p>
        </div>

        <div className="space-y-3 text-xs">
          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-tymly-border">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-primary" />
              <div>
                <p className="font-bold text-tymly-text">Audible Lecture Reminder Chime</p>
                <p className="text-[11px] text-tymly-muted">Synthesize soft audio chime when countdown reaches target interval</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={(e) => {
                setSoundEnabled(e.target.checked);
                if (e.target.checked) playAlertSound();
              }}
              className="rounded text-primary focus:ring-primary w-4 h-4"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-tymly-border">
            <div className="flex items-center gap-3">
              <Bell className="w-4 h-4 text-primary" />
              <div>
                <p className="font-bold text-tymly-text">Simulated Email Daily Digest</p>
                <p className="text-[11px] text-tymly-muted">Send 08:00 AM daily lecture agenda to academic inbox</p>
              </div>
            </div>
            <input
              type="checkbox"
              checked={emailAlerts}
              onChange={(e) => setEmailAlerts(e.target.checked)}
              className="rounded text-primary focus:ring-primary w-4 h-4"
            />
          </div>
        </div>
      </div>

      {/* 5. Demo Data Management (Reset to Defaults) */}
      <div className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4">
        <div>
          <h3 className="font-heading font-bold text-base text-tymly-text">Demo Data Management</h3>
          <p className="text-xs text-tymly-muted">
            Restore sample lectures, attendance records, community discussions and reminders back to their initial state.
          </p>
        </div>

        <button
          onClick={resetToDefaults}
          className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold transition-all flex items-center gap-1.5"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Reset All Data to Sample State</span>
        </button>
      </div>
    </div>
  );
};

