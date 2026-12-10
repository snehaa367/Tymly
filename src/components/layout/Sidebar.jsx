import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  LayoutDashboard,
  CheckCircle2,
  FileText,
  MessageSquare,
  Bell,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Sparkles,
  BookOpen,
  Users,
  LogOut,
  Building,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../common/Badge';

export const Sidebar = ({ isCollapsed, toggleCollapse }) => {
  const { currentRole, currentUser, logout, switchRole } = useAuth();
  const navigate = useNavigate();

  // Role-based navigation items
  const getNavLinks = () => {
    switch (currentRole) {
      case 'student':
        return [
          { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
          { name: 'Timetable', path: '/timetable', icon: Clock },
          { name: 'Calendar', path: '/calendar', icon: Calendar },
          { name: 'Reminders', path: '/reminders', icon: Bell },
          { name: 'Attendance', path: '/attendance', icon: CheckCircle2 },
          { name: 'Leave Requests', path: '/leaves', icon: FileText },
          { name: 'Community', path: '/community', icon: MessageSquare },
          { name: 'Announcements', path: '/announcements', icon: Sparkles },
          { name: 'Reports & Stats', path: '/reports', icon: BarChart3 },
          { name: 'Settings', path: '/settings', icon: Settings },
        ];
      case 'faculty':
        return [
          { name: 'Faculty Overview', path: '/dashboard', icon: LayoutDashboard },
          { name: 'Teaching Schedule', path: '/timetable', icon: Clock },
          { name: 'Academic Calendar', path: '/calendar', icon: Calendar },
          { name: 'Reminders', path: '/reminders', icon: Bell },
          { name: 'Class Attendance', path: '/attendance', icon: CheckCircle2 },
          { name: 'Leave Applications', path: '/leaves', icon: FileText },
          { name: 'Faculty Forum', path: '/community', icon: MessageSquare },
          { name: 'Announcements', path: '/announcements', icon: Sparkles },
          { name: 'Teaching Reports', path: '/reports', icon: BarChart3 },
          { name: 'Settings', path: '/settings', icon: Settings },
        ];
      case 'admin':
        return [
          { name: 'Admin Console', path: '/dashboard', icon: LayoutDashboard },
          { name: 'Master Timetable', path: '/timetable', icon: Clock },
          { name: 'Academic Calendar', path: '/calendar', icon: Calendar },
          { name: 'Leave Approvals', path: '/leaves', icon: FileText },
          { name: 'Campus Bulletins', path: '/announcements', icon: Sparkles },
          { name: 'Community Hub', path: '/community', icon: MessageSquare },
          { name: 'Institutional Reports', path: '/reports', icon: BarChart3 },
          { name: 'Platform Settings', path: '/settings', icon: Settings },
        ];
      default:
        return [];
    }
  };

  const navLinks = getNavLinks();

  const roleColors = {
    student: 'bg-indigo-50 text-primary border-indigo-200',
    faculty: 'bg-purple-50 text-purple-700 border-purple-200',
    admin: 'bg-amber-50 text-amber-700 border-amber-200',
  };

  return (
    <aside
      className={`fixed top-0 left-0 z-30 h-screen bg-white border-r border-tymly-border transition-all duration-300 flex flex-col justify-between ${
        isCollapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Header / Brand */}
      <div>
        <div className="h-16 flex items-center justify-between px-4 border-b border-tymly-border">
          <NavLink to="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-heading font-black text-xl shadow-sm shrink-0">
              T
            </div>
            {!isCollapsed && (
              <div>
                <span className="font-heading font-bold text-xl text-tymly-text tracking-tight flex items-center gap-1">
                  TYMLY
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                </span>
                <span className="block text-[10px] text-tymly-muted uppercase tracking-wider font-semibold -mt-1">
                  Academic Suite
                </span>
              </div>
            )}
          </NavLink>

          <button
            onClick={toggleCollapse}
            className="p-1.5 rounded-lg text-tymly-muted hover:text-tymly-text hover:bg-slate-100 transition-colors hidden md:block"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Current Active Role Indicator */}
        {!isCollapsed && (
          <div className="p-3 mx-3 my-3 rounded-xl bg-slate-50 border border-tymly-border">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-tymly-muted">
                Active Persona
              </span>
              <span
                className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
                  roleColors[currentRole]
                }`}
              >
                {currentRole}
              </span>
            </div>
            <p className="text-xs font-medium text-tymly-text mt-1 truncate">
              {currentUser?.name}
            </p>
          </div>
        )}

        {/* Navigation Menu */}
        <nav className="px-3 py-2 space-y-1 overflow-y-auto max-h-[calc(100vh-250px)]">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-tymly-muted hover:text-tymly-text hover:bg-slate-100'
                  } ${isCollapsed ? 'justify-center px-0' : ''}`
                }
                title={isCollapsed ? item.name : undefined}
              >
                <Icon className={`w-5 h-5 shrink-0`} />
                {!isCollapsed && <span>{item.name}</span>}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Footer / User Profile & Logout */}
      <div className="p-3 border-t border-tymly-border bg-white">
        {!isCollapsed ? (
          <div className="flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-tymly-border">
            <div className="flex items-center gap-2.5 min-w-0">
              <img
                src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover border border-indigo-200 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-tymly-text truncate">{currentUser?.name}</p>
                <p className="text-[10px] text-tymly-muted truncate">{currentUser?.email}</p>
              </div>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="p-1.5 text-tymly-muted hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors shrink-0"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <div className="flex justify-center">
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="p-2 text-tymly-muted hover:text-rose-600 rounded-xl hover:bg-rose-50 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

