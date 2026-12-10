import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export const StatCard = ({
  title,
  value,
  subtext,
  icon: Icon,
  trend,
  trendLabel,
  colorVariant = 'indigo',
  badge,
}) => {
  const iconColorMap = {
    indigo: 'bg-indigo-50 text-primary',
    emerald: 'bg-emerald-50 text-emerald-600',
    amber: 'bg-amber-50 text-amber-600',
    rose: 'bg-rose-50 text-rose-600',
    purple: 'bg-purple-50 text-purple-600',
    cyan: 'bg-cyan-50 text-cyan-600',
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-tymly-border shadow-subtle card-hover flex flex-col justify-between">
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-medium text-tymly-muted uppercase tracking-wider">{title}</span>
          <div className="flex items-baseline gap-2 mt-1.5">
            <h4 className="text-2xl font-bold font-heading text-tymly-text">{value}</h4>
            {badge && (
              <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-slate-100 text-slate-700">
                {badge}
              </span>
            )}
          </div>
        </div>
        {Icon && (
          <div className={`p-3 rounded-xl shrink-0 ${iconColorMap[colorVariant] || iconColorMap.indigo}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {(subtext || trend !== undefined) && (
        <div className="mt-4 pt-3 border-t border-tymly-border flex items-center justify-between text-xs">
          {subtext && <span className="text-tymly-muted truncate">{subtext}</span>}
          {trend !== undefined && (
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                trend >= 0 ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {trend >= 0 ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
              {trend > 0 ? `+${trend}%` : `${trend}%`} {trendLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

