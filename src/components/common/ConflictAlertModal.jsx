import React from 'react';
import { AlertTriangle, Clock, MapPin, User, X } from 'lucide-react';
import { Modal } from './Modal';

export const ConflictAlertModal = ({ isOpen, onClose, conflictInfo, candidateLecture, onForceOverride }) => {
  if (!conflictInfo || !candidateLecture) return null;

  const conflicting = conflictInfo.conflictingLecture;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Schedule Conflict Detected"
      subtitle="The proposed lecture overlaps with an existing class in your timetable."
      maxWidth="max-w-lg"
    >
      <div className="space-y-4">
        {/* Warning Banner */}
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
          <div className="p-2 bg-amber-100 rounded-lg text-amber-700 shrink-0 mt-0.5">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-amber-900">Time Overlap Collision</h4>
            <p className="text-sm text-amber-700 mt-0.5">
              {conflictInfo.reason}
            </p>
          </div>
        </div>

        {/* Comparison Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Candidate */}
          <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">New Schedule</span>
            <h5 className="font-semibold text-tymly-text text-base mt-1 line-clamp-1">
              {candidateLecture.subject || 'Untitled Subject'}
            </h5>
            <div className="space-y-1.5 mt-3 text-xs text-tymly-muted">
              <div className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-primary" />
                <span>{candidateLecture.day}, {candidateLecture.startTime} – {candidateLecture.endTime}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                <span>{candidateLecture.room || 'Room TBD'}</span>
              </div>
            </div>
          </div>

          {/* Existing */}
          {conflicting && (
            <div className="p-4 rounded-xl border border-rose-200 bg-rose-50/50">
              <span className="text-xs font-semibold uppercase tracking-wider text-rose-600">Existing Class</span>
              <h5 className="font-semibold text-tymly-text text-base mt-1 line-clamp-1">
                {conflicting.subject}
              </h5>
              <div className="space-y-1.5 mt-3 text-xs text-tymly-muted">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-rose-600" />
                  <span>{conflicting.day}, {conflicting.startTime} – {conflicting.endTime}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-600" />
                  <span>{conflicting.room}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action recommendations */}
        <div className="p-3 bg-slate-50 rounded-xl text-xs text-tymly-muted border border-tymly-border">
          💡 <span className="font-medium text-tymly-text">Recommended Action:</span> Adjust the start time or choose an alternate weekday slot to avoid academic scheduling clashes.
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-tymly-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-tymly-text hover:bg-slate-100 rounded-xl transition-colors"
          >
            Edit Timings
          </button>
          {onForceOverride && (
            <button
              type="button"
              onClick={() => {
                onForceOverride();
                onClose();
              }}
              className="px-4 py-2 text-sm font-medium text-rose-700 bg-rose-100 hover:bg-rose-200 rounded-xl transition-colors"
            >
              Force Save Anyway
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};

