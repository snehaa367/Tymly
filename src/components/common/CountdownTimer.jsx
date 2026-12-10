import React, { useState, useEffect } from 'react';
import { Clock, Bell } from 'lucide-react';

export const CountdownTimer = ({ nextLecture }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 42, seconds: 15 });

  useEffect(() => {
    // Simulated countdown ticker
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 1, minutes: 30, seconds: 0 }; // cycle for demo
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const pad = (n) => String(n).padStart(2, '0');

  if (!nextLecture) {
    return (
      <div className="bg-white p-5 rounded-2xl border border-tymly-border shadow-subtle flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase text-tymly-muted tracking-wider">Upcoming Session</span>
          <p className="text-base font-semibold text-tymly-text mt-1">No pending classes today</p>
        </div>
        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
          <Clock className="w-5 h-5" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 text-white p-6 rounded-2xl shadow-card border border-indigo-800">
      {/* Decorative background glow */}
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-500/20 rounded-full blur-xl pointer-events-none" />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-500/30 text-indigo-200 text-xs font-medium border border-indigo-400/30 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Next Lecture Starting Soon
          </div>
          <h3 className="text-lg font-bold font-heading text-white line-clamp-1">
            {nextLecture.subject}
          </h3>
          <p className="text-xs text-indigo-200/80 mt-1 flex items-center gap-2">
            <span>{nextLecture.code}</span>
            <span>•</span>
            <span>{nextLecture.room}</span>
            <span>•</span>
            <span>{nextLecture.startTime} – {nextLecture.endTime}</span>
          </p>
        </div>

        {/* Ticking Digital Digits */}
        <div className="flex items-center gap-2">
          <div className="flex flex-col items-center">
            <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 min-w-[50px] text-center font-mono text-xl font-bold">
              {pad(timeLeft.hours)}
            </div>
            <span className="text-[10px] text-indigo-300 mt-1 uppercase tracking-wider">Hrs</span>
          </div>
          <span className="text-lg font-bold text-indigo-400 -mt-4">:</span>
          <div className="flex flex-col items-center">
            <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 min-w-[50px] text-center font-mono text-xl font-bold text-indigo-200">
              {pad(timeLeft.minutes)}
            </div>
            <span className="text-[10px] text-indigo-300 mt-1 uppercase tracking-wider">Mins</span>
          </div>
          <span className="text-lg font-bold text-indigo-400 -mt-4">:</span>
          <div className="flex flex-col items-center">
            <div className="bg-white/10 backdrop-blur-md px-3 py-2 rounded-xl border border-white/10 min-w-[50px] text-center font-mono text-xl font-bold text-amber-300">
              {pad(timeLeft.seconds)}
            </div>
            <span className="text-[10px] text-indigo-300 mt-1 uppercase tracking-wider">Secs</span>
          </div>
        </div>
      </div>
    </div>
  );
};

