import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { DEMO_USERS } from '../../data/mockData';
import toast from 'react-hot-toast';

export const RoleSelectPage = () => {
  const navigate = useNavigate();
  const { loginAsRole } = useAuth();

  const roles = [
    {
      id: 'student',
      title: 'Undergraduate Student',
      tagline: 'Lecture countdown, attendance safety, leave passes',
      user: DEMO_USERS.student,
      icon: GraduationCap,
      color: 'from-indigo-500 to-indigo-600',
      badge: 'Most Popular',
      features: ['Live countdown ticker to next lecture', '75% attendance rule violation alerts', 'Timetable conflict warning engine', 'Peer discussion forum'],
    },
    {
      id: 'faculty',
      title: 'Faculty / Course Lead',
      tagline: 'Teaching schedule, room allocations, leave approvals',
      user: DEMO_USERS.faculty,
      icon: BookOpen,
      color: 'from-purple-500 to-purple-600',
      badge: 'Course Instructor',
      features: ['Weekly teaching load tracker (16 hrs)', 'Room allocation overview', 'Leave approval workflow', 'Broadcast class updates'],
    },
    {
      id: 'admin',
      title: 'Institutional Administrator',
      tagline: 'Master registry, departments, holidays, announcements',
      user: DEMO_USERS.admin,
      icon: ShieldCheck,
      color: 'from-amber-500 to-amber-600',
      badge: 'Full Oversight',
      features: ['Member directory CRUD with confirmation', 'Campus-wide announcements', 'Academic holiday management', 'Leave requests final approval'],
    },
  ];

  const handleSelectRole = (roleId) => {
    loginAsRole(roleId);
    toast.success(`Logged in as ${roleId.toUpperCase()}! Redirecting to workspace...`);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-tymly-bg py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-5xl mx-auto text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-semibold text-primary mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Interactive Role Selector
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-tymly-text tracking-tight">
          How Will You Be Using TYMLY?
        </h1>
        <p className="mt-2 text-sm text-tymly-muted max-w-xl mx-auto">
          Select an academic persona below to instantly experience the fully configured, role-specific academic dashboard with realistic preloaded data.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {roles.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.id}
              onClick={() => handleSelectRole(item.id)}
              className="bg-white rounded-3xl p-6 border border-tymly-border shadow-subtle hover:shadow-elevated card-hover cursor-pointer transition-all flex flex-col justify-between group border-l-4 hover:border-l-primary"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.color} flex items-center justify-center text-white shadow-md`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {item.badge}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="text-xl font-bold font-heading text-tymly-text group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-tymly-muted mt-1">
                    {item.tagline}
                  </p>
                </div>

                {/* Preconfigured Persona Info */}
                <div className="mt-4 p-3 rounded-xl bg-slate-50 border border-tymly-border flex items-center gap-3">
                  <img
                    src={item.user.avatar}
                    alt={item.user.name}
                    className="w-9 h-9 rounded-full object-cover border border-indigo-200 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-tymly-text truncate">{item.user.name}</p>
                    <p className="text-[11px] text-tymly-muted truncate">{item.user.email}</p>
                  </div>
                </div>

                {/* Feature Highlights */}
                <ul className="mt-4 space-y-2 text-xs text-tymly-muted">
                  {item.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-tymly-border flex items-center justify-between text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform">
                <span>Enter as {item.title.split(' ')[0]}</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

