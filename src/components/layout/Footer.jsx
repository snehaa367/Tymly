import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Sparkles, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-tymly-border text-sm text-tymly-muted py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 pb-10 border-b border-tymly-border">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-heading font-black text-base shadow-sm">
                T
              </div>
              <span className="font-heading font-bold text-xl text-tymly-text tracking-tight">
                TYMLY
              </span>
            </div>
            <p className="text-xs text-tymly-muted max-w-sm leading-relaxed">
              "Time well spent, classes well planned."
              TYMLY is a modern academic productivity and scheduling platform designed to eliminate timetable collisions, track real-time attendance, and synchronize campus life.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-tymly-border text-xs text-tymly-text">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              Academic Privacy & Local-First Architecture
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-heading font-semibold text-xs uppercase tracking-wider text-tymly-text mb-3">
              Platform
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/timetable" className="hover:text-primary transition-colors">Smart Timetable</Link></li>
              <li><Link to="/reminders" className="hover:text-primary transition-colors">Intelligent Reminders</Link></li>
              <li><Link to="/attendance" className="hover:text-primary transition-colors">Attendance Tracker</Link></li>
              <li><Link to="/leaves" className="hover:text-primary transition-colors">Leave Management</Link></li>
              <li><Link to="/community" className="hover:text-primary transition-colors">Campus Community</Link></li>
            </ul>
          </div>

          {/* Personas */}
          <div>
            <h4 className="font-heading font-semibold text-xs uppercase tracking-wider text-tymly-text mb-3">
              Role Workspaces
            </h4>
            <ul className="space-y-2 text-xs">
              <li><Link to="/role-select" className="hover:text-primary transition-colors">Undergraduate Student</Link></li>
              <li><Link to="/role-select" className="hover:text-primary transition-colors">Faculty & Course Lead</Link></li>
              <li><Link to="/role-select" className="hover:text-primary transition-colors">Academic Registrar / Admin</Link></li>
            </ul>
          </div>

          {/* Legal / Info */}
          <div>
            <h4 className="font-heading font-semibold text-xs uppercase tracking-wider text-tymly-text mb-3">
              Resources
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#faq" className="hover:text-primary transition-colors">Frequently Asked Questions</a></li>
              <li><span className="text-tymly-muted cursor-not-allowed">API Documentation</span></li>
              <li><span className="text-tymly-muted cursor-not-allowed">University Integrations</span></li>
              <li><span className="text-tymly-muted cursor-not-allowed">Security Whitepaper</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4">
          <p>© {new Date().getFullYear()} TYMLY Inc. All rights reserved.</p>
          <p className="flex items-center gap-1 text-tymly-muted">
            Crafted for academic excellence and seamless student life.
          </p>
        </div>
      </div>
    </footer>
  );
};
