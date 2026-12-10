import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Search,
  Calendar as CalendarIcon,
  ChevronDown,
  User,
  LogOut,
  Shield,
  GraduationCap,
  BookOpen,
  Check,
  Sparkles,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSchedule } from '../../context/ScheduleContext';
import { Badge } from '../common/Badge';

export const TopHeader = ({ title = 'Overview' }) => {
  const { currentUser, currentRole, switchRole, logout, isDemoMode } = useAuth();
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, resetToDefaults } = useSchedule();
  const navigate = useNavigate();

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const roleRef = useRef(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  // Format today's date
  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setIsNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(e.target)) setIsProfileOpen(false);
      if (roleRef.current && !roleRef.current.contains(e.target)) setIsRoleMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleRoleSelect = (newRole) => {
    switchRole(newRole);
    setIsRoleMenuOpen(false);
    navigate('/dashboard');
  };

  return (
    <header className="h-16 bg-white border-b border-tymly-border px-4 sm:px-6 flex items-center justify-between sticky top-0 z-20">
      {/* Left: Page Title */}
      <div className="flex items-center gap-4">
        <div>
          <h1 className="text-lg font-bold font-heading text-tymly-text tracking-tight flex items-center gap-2">
            {title}
          </h1>
        </div>
      </div>

      {/* Middle: Global Search */}
      <div className="hidden lg:flex items-center flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <Search className="w-4 h-4 text-tymly-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search classes, rooms, syllabus, faculty..."
            className="w-full bg-slate-50 border border-tymly-border rounded-xl pl-9 pr-4 py-1.5 text-xs text-tymly-text focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Demo Mode Indicator */}
        {isDemoMode && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 text-xs font-bold animate-pulse">
            <span className="w-2 h-2 rounded-full bg-amber-500"></span>
            <span className="hidden sm:inline">Demo Mode</span>
          </div>
        )}

        {/* Date Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-tymly-border text-xs font-medium text-tymly-muted">
          <CalendarIcon className="w-3.5 h-3.5 text-primary" />
          <span>{todayFormatted}</span>
        </div>

        {/* Quick Role Switcher Pill */}
        <div className="relative" ref={roleRef}>
          <button
            onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100/80 border border-indigo-200 text-xs font-semibold text-primary transition-colors"
            title="Switch User Role Persona"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="capitalize hidden md:inline">Role: {currentRole}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" />
          </button>

          {isRoleMenuOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-elevated border border-tymly-border py-2 z-50">
              <div className="px-3 py-1.5 border-b border-tymly-border flex items-center justify-between">
                <span className="text-[11px] font-bold text-tymly-muted uppercase tracking-wider">
                  Switch Role Persona
                </span>
                <span className="text-[10px] text-primary font-semibold">3 Workspaces</span>
              </div>
              {[
                { role: 'student', label: 'Student (Aarav Sharma)', desc: 'Timetable, 75% Attendance, Leaves' },
                { role: 'faculty', label: 'Faculty (Priya Mehta)', desc: 'Teaching schedule, courses, approvals' },
                { role: 'admin', label: 'Administrator (Rahul Verma)', desc: 'Registry, approvals, announcements' },
              ].map((item) => (
                <button
                  key={item.role}
                  onClick={() => handleRoleSelect(item.role)}
                  className={`w-full px-3 py-2 text-left flex items-start justify-between hover:bg-slate-50 transition-colors ${
                    currentRole === item.role ? 'bg-indigo-50/60' : ''
                  }`}
                >
                  <div>
                    <p className={`text-xs font-semibold ${currentRole === item.role ? 'text-primary' : 'text-tymly-text'}`}>
                      {item.label}
                    </p>
                    <p className="text-[10px] text-tymly-muted mt-0.5">{item.desc}</p>
                  </div>
                  {currentRole === item.role && <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications Bell */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative p-2 rounded-xl text-tymly-muted hover:text-tymly-text hover:bg-slate-100 transition-colors"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            )}
          </button>

          {isNotifOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-elevated border border-tymly-border z-50 overflow-hidden">
              <div className="p-4 border-b border-tymly-border flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-bold text-sm text-tymly-text">Notifications</h4>
                  <p className="text-xs text-tymly-muted">{unreadCount} unread alerts</p>
                </div>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsAsRead}
                    className="text-xs font-medium text-primary hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-tymly-border">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-tymly-muted">
                    No new notifications right now.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markNotificationAsRead(n.id)}
                      className={`p-3.5 hover:bg-slate-50 cursor-pointer transition-colors flex items-start gap-3 ${
                        n.unread ? 'bg-indigo-50/30' : ''
                      }`}
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          n.unread ? 'bg-primary' : 'bg-transparent'
                        }`}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold text-tymly-text truncate">{n.title}</p>
                          <span className="text-[10px] text-tymly-muted shrink-0 ml-2">{n.time}</span>
                        </div>
                        <p className="text-xs text-tymly-muted mt-0.5 line-clamp-2">{n.message}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar & Menu */}
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <img
              src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
              alt={currentUser?.name}
              className="w-8 h-8 rounded-full object-cover border border-indigo-200"
            />
            <ChevronDown className="w-3.5 h-3.5 text-tymly-muted hidden sm:block" />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-elevated border border-tymly-border py-2 z-50">
              <div className="px-4 py-3 border-b border-tymly-border">
                <p className="text-sm font-bold text-tymly-text truncate">{currentUser?.name}</p>
                <p className="text-xs text-tymly-muted truncate">{currentUser?.email}</p>
                <div className="mt-2">
                  <Badge variant="indigo" size="sm">
                    {currentRole.toUpperCase()}
                  </Badge>
                </div>
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate('/settings');
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-tymly-text hover:bg-slate-50 flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-tymly-muted" />
                  Account & Preferences
                </button>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    resetToDefaults();
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-tymly-text hover:bg-slate-50 flex items-center gap-2"
                >
                  <RefreshCw className="w-4 h-4 text-tymly-muted" />
                  Reset Demo Data
                </button>
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate('/');
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-tymly-text hover:bg-slate-50 flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4 text-tymly-muted" />
                  Visit Landing Page
                </button>
              </div>

              <div className="border-t border-tymly-border pt-1">
                <button
                  onClick={() => {
                    setIsProfileOpen(false);
                    logout();
                    navigate('/login');
                  }}
                  className="w-full px-4 py-2 text-left text-xs text-rose-600 hover:bg-rose-50 flex items-center gap-2 font-medium"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

