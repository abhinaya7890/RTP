import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Clock, BookOpen, Send, CheckCircle, AlertCircle, Trash2, Edit2 } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const STORAGE_KEY = 'skillmapProgressEntries';
const CATEGORIES = ['Analytical Thinking', 'Structured Planning', 'Problem Solving', 'Communication', 'Technical Ability'];

const defaultHistory = [
  { id: '1', category: 'Analytical Thinking', hours: 3, notes: 'Completed analysis framework session.', date: new Date(Date.now() - 86400000).toISOString() },
  { id: '2', category: 'Problem Solving', hours: 2.5, notes: 'Worked through logic and algorithm problems.', date: new Date(Date.now() - 172800000).toISOString() },
  { id: '3', category: 'Communication', hours: 1.5, notes: 'Reviewed feedback and prepared notes.', date: new Date(Date.now() - 259200000).toISOString() },
];

const formatDate = (iso) => {
  const date = new Date(iso);
  return isNaN(date) ? iso : date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const loadHistory = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultHistory;
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : defaultHistory;
  } catch {
    return defaultHistory;
  }
};

const saveHistory = (history) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  window.dispatchEvent(new Event('progress-update'));
};

const LogProgress = () => {
  const { user } = useContext(AuthContext);
  const [category, setCategory] = useState('');
  const [hours, setHours] = useState('');
  const [notes, setNotes] = useState('');
  const [history, setHistory] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const STORAGE_KEY = user ? `skillmapProgressEntries_${user.uid}` : 'skillmapProgressEntries';

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const resetForm = () => {
    setCategory('');
    setHours('');
    setNotes('');
    setEditingId(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category || !hours) return;
    setSubmitting(true);

    const entry = {
      id: editingId || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      category,
      hours: parseFloat(hours).toFixed(1),
      notes,
      date: new Date().toISOString(),
    };

    const nextHistory = editingId
      ? history.map((item) => (item.id === editingId ? entry : item))
      : [entry, ...history];

    saveHistory(nextHistory);
    setHistory(nextHistory);
    resetForm();
    setSubmitting(false);
    showToast(editingId ? 'Entry updated locally' : 'Progress entry added');
  };

  const handleEdit = (entry) => {
    setCategory(entry.category);
    setHours(entry.hours.toString());
    setNotes(entry.notes);
    setEditingId(entry.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    const nextHistory = history.filter((entry) => entry.id !== id);
    saveHistory(nextHistory);
    setHistory(nextHistory);
    showToast('Entry deleted');
  };

  const totalHours = history.reduce((acc, entry) => acc + parseFloat(entry.hours || 0), 0);
  const uniqueCategories = new Set(history.map((entry) => entry.category)).size;

  return (
    <div>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }}
            style={{
              position: 'fixed', top: '2rem', right: '2rem', zIndex: 9999,
              padding: '1rem 1.5rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.8rem',
              background: toast.type === 'success' ? 'rgba(59,230,139,0.15)' : 'rgba(245,158,11,0.15)',
              border: `1px solid ${toast.type === 'success' ? 'rgba(59,230,139,0.4)' : 'rgba(245,158,11,0.4)'}`,
              color: toast.type === 'success' ? '#3be68b' : '#f5a623',
            }}
          >
            {toast.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Log Learning Progress</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Track your competencies, hours, and notes in one place.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {[
          { label: 'Total Hours Logged', value: `${totalHours.toFixed(1)}h`, color: '#3b82f6' },
          { label: 'Entries', value: history.length, color: '#8b5cf6' },
          { label: 'Competencies Tracked', value: uniqueCategories, color: '#10b981' },
        ].map((stat) => (
          <div key={stat.label} className="card glass" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '2rem' }}>
        <div className="card glass">
          <h3 style={{ marginBottom: '2rem', fontSize: '1.3rem' }}>{editingId ? 'Update Entry' : 'New Entry'}</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Competency / Category</label>
              <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                <BookOpen size={18} color="var(--text-secondary)" />
                <select
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ background: 'transparent', border: 'none', color: 'white', padding: '1rem', width: '100%', outline: 'none' }}
                >
                  <option value="" style={{ background: '#111' }}>Choose a competency...</option>
                  {CATEGORIES.map((item) => (
                    <option key={item} value={item} style={{ background: '#111' }}>{item}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Practice Time</label>
              <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                <Clock size={18} color="var(--text-secondary)" />
                <input
                  type="number"
                  step="0.5"
                  min="0.5"
                  max="24"
                  required
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="e.g. 2.0"
                  style={{ background: 'transparent', border: 'none', color: 'white', padding: '1rem', width: '100%', outline: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Notes</label>
              <textarea
                rows="4"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What did you practice? Any key takeaways or blockers?"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white', padding: '1rem', width: '100%', outline: 'none', borderRadius: '12px', resize: 'vertical', fontFamily: 'inherit' }}
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem',
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: 'white', border: 'none',
                borderRadius: '12px', fontWeight: 700, fontSize: '1rem', cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.7 : 1
              }}
            >
              {submitting ? 'Saving...' : <><Send size={18} /> {editingId ? 'Update Entry' : 'Add Entry'}</>}
            </button>
          </form>
        </div>

        <div className="card glass">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <History size={20} color="var(--accent-purple)" />
            Progress Entries
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '520px', overflowY: 'auto' }}>
            {history.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                <History size={40} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                <p>No progress entries yet. Start logging!</p>
              </div>
            ) : history.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                className="card glass"
                style={{ padding: '1rem', position: 'relative' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>{entry.category}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{formatDate(entry.date)}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={() => handleEdit(entry)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(entry.id)}
                      style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.75rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Clock size={14} />
                  <span>{entry.hours}h</span>
                </div>
                {entry.notes && <p style={{ marginTop: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{entry.notes}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogProgress;
