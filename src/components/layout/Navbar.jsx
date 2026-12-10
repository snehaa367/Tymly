import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, currentRole } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-tymly-border transition-all">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 min-h-[84px] py-4 flex items-center justify-between">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-heading font-black text-2xl shadow-md group-hover:scale-105 transition-transform">
            T
          </div>
          <div>
            <span className="font-heading font-bold text-2xl sm:text-3xl text-tymly-text tracking-tight flex items-center gap-1.5">
              TYMLY
              <span className="w-2 h-2 rounded-full bg-primary" />
            </span>
            <span className="block text-[11px] text-tymly-muted uppercase tracking-wider font-semibold -mt-0.5">
              Smart Academic Scheduling
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links with Generous Spacing */}
        <nav className="hidden md:flex items-center gap-10 lg:gap-12 text-sm lg:text-base font-semibold text-tymly-muted">
          <a href="#features" className="hover:text-primary transition-colors py-2">Features</a>
          <a href="#how-it-works" className="hover:text-primary transition-colors py-2">How It Works</a>
          <a href="#roles" className="hover:text-primary transition-colors py-2">Who It's For</a>
          <a href="#faq" className="hover:text-primary transition-colors py-2">FAQ</a>
        </nav>

        {/* Action CTAs with Generous Padding */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated ? (
            <button
              onClick={() => navigate('/dashboard')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-card hover:shadow-elevated transition-all"
            >
              <span>Dashboard ({currentRole})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="px-5 py-2.5 text-sm font-semibold text-tymly-text hover:text-primary transition-colors rounded-xl hover:bg-slate-50"
              >
                Sign In
              </Link>
              <Link
                to="/role-select"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-card hover:shadow-elevated transition-all transform hover:-translate-y-0.5"
              >
                <Sparkles className="w-4 h-4" />
                <span>Get Started</span>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2.5 rounded-xl text-tymly-muted hover:text-tymly-text hover:bg-slate-100"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden px-6 pt-3 pb-8 bg-white border-b border-tymly-border space-y-4 shadow-elevated">
          <a
            href="#features"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-tymly-text hover:text-primary"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-tymly-text hover:text-primary"
          >
            How It Works
          </a>
          <a
            href="#roles"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-tymly-text hover:text-primary"
          >
            Who It's For
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-tymly-text hover:text-primary"
          >
            FAQ
          </a>
          <div className="pt-4 border-t border-tymly-border flex flex-col gap-3">
            <Link
              to="/login"
              className="w-full text-center py-3 text-sm font-semibold text-tymly-text bg-slate-100 rounded-xl"
            >
              Sign In
            </Link>
            <Link
              to="/role-select"
              className="w-full text-center py-3 text-sm font-semibold text-white bg-primary rounded-xl shadow-card"
            >
              Get Started Free
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
