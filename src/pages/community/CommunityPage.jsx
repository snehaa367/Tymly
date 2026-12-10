import React, { useState } from 'react';
import {
  MessageSquare,
  Plus,
  ThumbsUp,
  Share2,
  Sparkles,
  Send,
  User,
  Tag,
  ChevronDown
} from 'lucide-react';
import { useSchedule } from '../../context/ScheduleContext';
import { useAuth } from '../../context/AuthContext';
import { Badge } from '../../components/common/Badge';
import { Modal } from '../../components/common/Modal';
import toast from 'react-hot-toast';

export const CommunityPage = () => {
  const { communityPosts, createCommunityPost, addCommunityReply, toggleCommunityLike } = useSchedule();
  const { currentUser } = useAuth();

  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState('all');
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const [newPost, setNewPost] = useState({
    title: '',
    subject: 'Distributed Systems',
    content: '',
    tags: 'Raft, Consensus, Cloud',
  });

  const handleCreatePost = (e) => {
    e.preventDefault();
    createCommunityPost({
      author: currentUser?.name || 'Alex Rivera',
      authorRole: currentUser?.designation || 'Student (CSE)',
      authorAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      title: newPost.title,
      subject: newPost.subject,
      content: newPost.content,
      tags: newPost.tags.split(',').map((t) => t.trim()),
    });
    setIsPostModalOpen(false);
    setNewPost({ title: '', subject: 'Distributed Systems', content: '', tags: 'Raft, Consensus, Cloud' });
  };

  const handleSendReply = (postId) => {
    if (!replyText.trim()) return;
    addCommunityReply(postId, {
      author: currentUser?.name || 'Alex Rivera',
      authorRole: currentUser?.role?.toUpperCase() || 'STUDENT',
      authorAvatar: currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      content: replyText,
    });
    setReplyText('');
    setActiveReplyId(null);
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-xs font-semibold text-cyan-700 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Knowledge Exchange</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-tymly-text tracking-tight">
            Academic Community & Course Channels
          </h2>
          <p className="text-xs text-tymly-muted mt-1">
            Ask research questions, discuss difficult algorithm proofs, and receive verified answers from professors.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsPostModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-semibold shadow-sm transition-all flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Start Discussion</span>
          </button>
        </div>
      </div>

      {/* 2. Posts Feed */}
      <div className="space-y-4">
        {communityPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white p-6 rounded-3xl border border-tymly-border shadow-subtle space-y-4"
          >
            {/* Author info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.authorAvatar}
                  alt={post.author}
                  className="w-10 h-10 rounded-full object-cover border border-indigo-200"
                />
                <div>
                  <h4 className="font-bold text-sm text-tymly-text">{post.author}</h4>
                  <p className="text-xs text-tymly-muted">
                    {post.authorRole} • <span className="text-primary font-medium">{post.subject}</span> • {post.timeAgo}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {post.tags?.map((t, i) => (
                  <span key={i} className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            {/* Post Title & Content */}
            <div>
              <h3 className="font-bold text-base text-tymly-text mb-1">{post.title}</h3>
              <p className="text-xs text-tymly-muted leading-relaxed">{post.content}</p>
            </div>

            {/* Bottom Actions: Upvote, Replies */}
            <div className="pt-3 border-t border-tymly-border flex items-center justify-between text-xs text-tymly-muted">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => toggleCommunityLike(post.id)}
                  className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span>{post.likes} Helpful</span>
                </button>
                <button
                  onClick={() => setActiveReplyId(activeReplyId === post.id ? null : post.id)}
                  className="flex items-center gap-1.5 hover:text-primary transition-colors font-medium"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.replies?.length || 0} Replies</span>
                </button>
              </div>

              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  toast.success('Link copied to clipboard');
                }}
                className="hover:text-primary"
                title="Share discussion"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Reply Threads */}
            {post.replies?.length > 0 && (
              <div className="mt-3 pt-3 border-t border-slate-100 space-y-3 pl-4 border-l-2 border-indigo-200">
                {post.replies.map((rep) => (
                  <div key={rep.id} className="p-3 rounded-2xl bg-slate-50 border border-tymly-border text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={rep.authorAvatar}
                          alt={rep.author}
                          className="w-5 h-5 rounded-full object-cover"
                        />
                        <strong className="text-tymly-text">{rep.author}</strong>
                        <span className="text-[10px] text-primary font-semibold">({rep.authorRole})</span>
                      </div>
                      <span className="text-[10px] text-tymly-muted">{rep.timeAgo}</span>
                    </div>
                    <p className="text-tymly-text leading-relaxed pl-7">{rep.content}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Inline Reply Input */}
            {activeReplyId === post.id && (
              <div className="pt-2 flex items-center gap-2">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSendReply(post.id);
                  }}
                  placeholder="Type an insightful reply or answer..."
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-tymly-border bg-slate-50 focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <button
                  onClick={() => handleSendReply(post.id)}
                  className="px-4 py-2 rounded-xl bg-primary text-white text-xs font-semibold hover:bg-primary-hover transition-colors flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Reply</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal: New Discussion */}
      <Modal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        title="Start Academic Discussion"
        subtitle="Share a paper question or conceptual problem with your cohort and professors."
      >
        <form onSubmit={handleCreatePost} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Subject Channel</label>
            <select
              value={newPost.subject}
              onChange={(e) => setNewPost({ ...newPost, subject: e.target.value })}
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs bg-slate-50"
            >
              <option value="Distributed Systems">Distributed Systems & Cloud</option>
              <option value="Database Internals">Database Internals & Storage</option>
              <option value="Algorithms">Algorithms & Complexity</option>
              <option value="Machine Learning">Applied Machine Learning</option>
              <option value="Human-Computer Interaction">Human-Computer Interaction</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Question / Topic Title</label>
            <input
              type="text"
              required
              value={newPost.title}
              onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
              placeholder="e.g. How does WAL prevent phantom writes in distributed commits?"
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Detailed Explanation</label>
            <textarea
              rows={4}
              required
              value={newPost.content}
              onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
              placeholder="Explain the background and what you have explored so far..."
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-tymly-text uppercase mb-1">Tags (Comma-separated)</label>
            <input
              type="text"
              value={newPost.tags}
              onChange={(e) => setNewPost({ ...newPost, tags: e.target.value })}
              placeholder="e.g. Raft, Consensus, Distributed"
              className="w-full px-3 py-2 rounded-xl border border-tymly-border text-xs focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-tymly-border">
            <button
              type="button"
              onClick={() => setIsPostModalOpen(false)}
              className="px-4 py-2 text-xs font-semibold text-tymly-muted hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl"
            >
              Post Topic
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

