import React, { useState } from 'react';
import {
  FileText,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  Sparkles,
  Filter,
  User,
  Calendar,
  ShieldCheck,
  Paperclip,
  Check,
  Eye,
  MessageSquare,
  FileCheck
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';

export const LeaveManagementPage = () => {
  const { leaves, applyForLeave, reviewLeave } = useSchedule();
  const { currentUser, currentRole } = useAuth();

  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');

  // Review Dialog State
  const [reviewingLeave, setReviewingLeave] = useState(null);
  const [reviewDecision, setReviewDecision] = useState('Approved');
  const [reviewComment, setReviewComment] = useState('Approved. Attendance waiver granted for official academic duration.');

  const [leaveForm, setLeaveForm] = useState({
    type: 'Medical Leave',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    reason: '',
    documentName: 'Medical_Certificate_Aarav.pdf',
    documentSize: '1.4 MB',
  });

  const handleApply = (e) => {
    e.preventDefault();
    if (!leaveForm.reason.trim()) {
      toast.error('Please enter a reason for the leave.');
      return;
    }
    applyForLeave({
      applicantName: currentUser?.name || 'Aarav Sharma',
      applicantRole: currentRole,
      applicantId: currentUser?.id || 'usr_01',
      ...leaveForm,
    });
    setIsApplyModalOpen(false);
    setLeaveForm({
      type: 'Medical Leave',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      reason: '',
      documentName: 'Medical_Certificate_Aarav.pdf',
      documentSize: '1.4 MB',
    });
  };

  const handleConfirmReview = (e) => {
    e.preventDefault();
    if (!reviewingLeave) return;
    reviewLeave(reviewingLeave.id, reviewDecision, currentUser?.name || 'Reviewer', reviewComment);
    setReviewingLeave(null);
  };

  const filteredLeaves = leaves.filter((lv) => {
    const matchesStatus = statusFilter === 'all' || lv.status.toLowerCase() === statusFilter.toLowerCase();
    const matchesRole = roleFilter === 'all' || lv.applicantRole === roleFilter;
    return matchesStatus && matchesRole;
  });

  const canReview = currentRole === 'faculty' || currentRole === 'admin';

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-xs font-semibold text-purple-700 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Formal Absence & Attendance Waiver System</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            Academic Leave Applications & Approvals
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            Submit formal leave applications with supporting documentation. Advisors and Registrars can review, approve, or reject with audit comments.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsApplyModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Apply for Leave</span>
          </button>
        </div>
      </div>

      {/* 2. Filter Bar */}
      <div className="bg-white p-4 rounded-2xl border border-tymly-border shadow-subtle flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
        <span className="font-semibold text-tymly-muted">
          Showing {filteredLeaves.length} Applications ({currentRole.toUpperCase()} View)
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="text-tymly-muted">Role:</span>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-tymly-border bg-slate-50 font-medium text-tymly-text"
            >
              <option value="all">All Roles</option>
              <option value="student">Student Leaves</option>
              <option value="faculty">Faculty Duty Leaves</option>
            </select>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-tymly-muted">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-tymly-border bg-slate-50 font-medium text-tymly-text"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Leave Cards List */}
      <div className="space-y-4">
        {filteredLeaves.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-3xl border border-tymly-border text-xs text-tymly-muted">
            No leave records found matching your active filter.
          </div>
        ) : (
          filteredLeaves.map((lv) => {
            const isApproved = lv.status === 'Approved';
            const isPending = lv.status === 'Pending';

            return (
              <div
                key={lv.id}
                className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle card-hover flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="font-bold text-base text-tymly-text">{lv.applicantName}</h4>
                    <Badge variant={lv.applicantRole === 'faculty' ? 'purple' : 'indigo'} size="sm">
                      {lv.applicantRole}
                    </Badge>
                    <span className="text-xs font-semibold text-primary px-2 py-0.5 rounded-md bg-indigo-50">
                      {lv.type}
                    </span>
                    <Badge variant={isApproved ? 'success' : isPending ? 'warning' : 'danger'}>
                      {lv.status}
                    </Badge>
                  </div>

                  <p className="text-xs text-tymly-muted flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      Duration: <strong>{lv.startDate}</strong> to <strong>{lv.endDate}</strong>
                    </span>
                    <span>•</span>
                    <span>Applied on: {lv.appliedDate}</span>
                  </p>

                  <p className="text-xs text-tymly-text bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                    "{lv.reason}"
                  </p>

                  {/* Supporting Document Indicator */}
                  <div className="flex items-center gap-2 text-[11px] text-tymly-muted">
                    <Paperclip className="w-3.5 h-3.5 text-primary" />
                    <span>Supporting Document:</span>
                    <span className="font-mono text-primary font-semibold underline cursor-pointer">
                      {lv.documentName || 'Medical_Certificate_Attached.pdf'}
                    </span>
                  </div>

                  {lv.reviewedBy && (
                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-0.5">
                      <p className="font-bold">Reviewed by {lv.reviewedBy}</p>
                      <p className="italic">"{lv.reviewComment}"</p>
                    </div>
                  )}
                </div>

                {/* Review Controls (if authorized as faculty/admin) */}
                <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                  {canReview && isPending ? (
                    <button
                      onClick={() => {
                        setReviewingLeave(lv);
                        setReviewDecision('Approved');
                        setReviewComment('Approved. Attendance waiver granted for official academic duration.');
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Review Application</span>
                    </button>
                  ) : (
                    <Badge variant={isApproved ? 'success' : isPending ? 'warning' : 'danger'}>
                      {lv.status}
                    </Badge>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Apply Leave Modal with Document Simulation */}
      <Modal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        title="Submit Academic Leave Application"
      >
        <form onSubmit={handleApply} className="space-y-4 text-xs">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">
              Leave Category
            </label>
            <select
              value={leaveForm.type}
              onChange={(e) => setLeaveForm({ ...leaveForm, type: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-tymly-border bg-slate-50"
            >
              <option value="Medical Leave">Medical Leave (Doctor Certificate attached)</option>
              <option value="Academic Event / Hackathon">Academic Event / Hackathon / ICPC</option>
              <option value="Family / Personal Emergency">Family / Personal Emergency</option>
              <option value="Conference Duty (OD)">Conference / Official On-Duty (OD)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Start Date</label>
              <input
                type="date"
                required
                value={leaveForm.startDate}
                onChange={(e) => setLeaveForm({ ...leaveForm, startDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">End Date</label>
              <input
                type="date"
                required
                value={leaveForm.endDate}
                onChange={(e) => setLeaveForm({ ...leaveForm, endDate: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Detailed Reason</label>
            <textarea
              required
              rows={3}
              value={leaveForm.reason}
              onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
              placeholder="State the justification for your absence..."
              className="w-full px-3 py-2 rounded-xl border border-tymly-border"
            />
          </div>

          {/* Supporting Document Demo */}
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Supporting Document</label>
            <div className="p-3 bg-slate-50 rounded-2xl border border-dashed border-slate-300 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Paperclip className="w-4 h-4 text-primary" />
                <div>
                  <p className="font-bold text-tymly-text">{leaveForm.documentName}</p>
                  <p className="text-[10px] text-tymly-muted">{leaveForm.documentSize} • Verified format</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                Simulated File Attached
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsApplyModalOpen(false)}
              className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted hover:bg-slate-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
            >
              Submit Application
            </button>
          </div>
        </form>
      </Modal>

      {/* Review Modal for Faculty / Admin */}
      {reviewingLeave && (
        <Modal
          isOpen={true}
          onClose={() => setReviewingLeave(null)}
          title={`Review Leave: ${reviewingLeave.applicantName}`}
        >
          <form onSubmit={handleConfirmReview} className="space-y-4 text-xs">
            <div className="p-3.5 bg-slate-50 rounded-2xl border border-tymly-border space-y-1">
              <p className="font-bold text-tymly-text text-sm">{reviewingLeave.applicantName}</p>
              <p className="text-tymly-muted">
                Category: <strong>{reviewingLeave.type}</strong> • Dates: <strong>{reviewingLeave.startDate}</strong> to <strong>{reviewingLeave.endDate}</strong>
              </p>
              <p className="italic text-tymly-text pt-1">"{reviewingLeave.reason}"</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Review Decision</label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setReviewDecision('Approved')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    reviewDecision === 'Approved'
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700 ring-1 ring-emerald-500'
                      : 'border-tymly-border text-tymly-muted hover:bg-slate-50'
                  }`}
                >
                  ✓ Approve Leave
                </button>
                <button
                  type="button"
                  onClick={() => setReviewDecision('Rejected')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                    reviewDecision === 'Rejected'
                      ? 'bg-rose-50 border-rose-500 text-rose-700 ring-1 ring-rose-500'
                      : 'border-tymly-border text-tymly-muted hover:bg-slate-50'
                  }`}
                >
                  ✕ Reject Leave
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">
                Official Review Comments
              </label>
              <textarea
                rows={2}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-tymly-border"
              />
            </div>

            <div className="pt-3 border-t border-tymly-border flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReviewingLeave(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-semibold text-tymly-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover shadow-sm"
              >
                Confirm Decision
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};