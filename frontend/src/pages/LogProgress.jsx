import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { History, Clock, BookOpen, Send, CheckCircle, AlertCircle, Plus, Trash2 } from 'lucide-react';
import { progressAPI } from '../api/progressAPI';
import { skillsAPI } from '../api/skillsAPI';

const MOODS = ['😤 Struggled', '😐 Okay', '😊 Good', '🚀 Great', '🔥 Excellent'];

const LogProgress = () => {
  const [skill, setSkill] = useState('');
  const [hours, setHours] = useState('');
  const [notes, setNotes] = useState('');
  const [mood, setMood] = useState(2);
  const [skills, setSkills] = useState([]);
  const [history, setHistory] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    // Load user skills for the dropdown
    skillsAPI.getSkills()
      .then(r => setSkills(r.data))
      .catch(() => {
        // Fallback mock skills
        setSkills([
          { id: '1', name: 'React' },
          { id: '2', name: 'Python' },
          { id: '3', name: 'FastAPI' },
          { id: '4', name: 'TypeScript' },
          { id: '5', name: 'Docker' },
        ]);
      });

    // Load progress history
    progressAPI.getHistory()
      .then(r => setHistory(r.data || []))
      .catch(() => {
        setHistory([
          { skill: 'React', hours: 3, notes: 'Completed hooks deep-dive', date: 'Today' },
          { skill: 'Python', hours: 5, notes: 'Finished async patterns chapter', date: 'Yesterday' },
          { skill: 'FastAPI', hours: 2, notes: 'Built CRUD endpoints', date: '2 days ago' },
        ]);
      });
  }, []);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!skill || !hours) return;
    setSubmitting(true);
    try {
      await progressAPI.logProgress({ skill_id: skill, hours_spent: parseFloat(hours), notes, mood_score: mood + 1 });
      showToast('Progress logged successfully!');
      const entry = { skill: skills.find(s => s.id === skill)?.name || skill, hours, notes, date: 'Just now' };
      setHistory(prev => [entry, ...prev]);
      setSkill(''); setHours(''); setNotes(''); setMood(2);
    } catch {
      showToast('Saved locally (backend offline)', 'warn');
      const entry = { skill: skills.find(s => s.id === skill)?.name || skill, hours, notes, date: 'Just now' };
      setHistory(prev => [entry, ...prev]);
      setSkill(''); setHours(''); setNotes(''); setMood(2);
    } finally {
      setSubmitting(false);
    }
  };

  const totalHours = history.reduce((acc, e) => acc + parseFloat(e.hours || 0), 0);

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
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Keep track of your study hours and daily milestones.</p>
      </header>

      {/* Quick Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {[
          { label: 'Total Hours Logged', value: `${totalHours.toFixed(1)}h`, color: '#3b82f6' },
          { label: 'Sessions This Week', value: history.slice(0, 7).length, color: '#8b5cf6' },
          { label: 'Active Skills', value: [...new Set(history.map(h => h.skill))].length, color: '#10b981' },
        ].map(stat => (
          <div key={stat.label} className="card glass" style={{ padding: '1.5rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '2rem' }}>
        {/* Log Form */}
        <div className="card glass">
          <h3 style={{ marginBottom: '2rem', fontSize: '1.3rem' }}>New Entry</h3>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Select Skill</label>
              <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                <BookOpen size={18} color="var(--text-secondary)" />
                <select
                  required
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                  style={{ background: 'transparent', border: 'none', color: 'white', padding: '1rem', width: '100%', outline: 'none' }}
                >
                  <option value="" style={{ background: '#111' }}>Choose a skill...</option>
                  {skills.map(s => (
                    <option key={s.id} value={s.id} style={{ background: '#111' }}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Hours Spent</label>
              <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                <Clock size={18} color="var(--text-secondary)" />
                <input
                  type="number" step="0.5" min="0.5" max="24" required
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                  placeholder="e.g. 2.5"
                  style={{ background: 'transparent', border: 'none', color: 'white', padding: '1rem', width: '100%', outline: 'none' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Session Mood</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {MOODS.map((m, i) => (
                  <button
                    key={i} type="button"
                    onClick={() => setMood(i)}
                    style={{
                      flex: 1, padding: '0.6rem', borderRadius: '10px', border: '1px solid',
                      borderColor: mood === i ? 'var(--accent-blue)' : 'var(--border-color)',
                      background: mood === i ? 'rgba(59,130,246,0.1)' : 'transparent',
                      color: 'white', cursor: 'pointer', fontSize: '0.75rem', transition: 'all 0.2s'
                    }}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Study Notes</label>
              <textarea
                rows="4"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="What did you learn today? Key insights, blockers, wins..."
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', color: 'white', padding: '1rem', width: '100%', outline: 'none', borderRadius: '12px', resize: 'vertical', fontFamily: 'inherit' }}
              />
            </div>

            <button
              type="submit" disabled={submitting}
              style={{
                padding: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem',
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: 'white', border: 'none',
                borderRadius: '12px', fontWeight: 700, fontSize: '1rem', cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.7 : 1
              }}
            >
              {submitting ? 'Saving...' : <><Send size={18} /> Log Entry</>}
            </button>
          </form>
        </div>

        {/* History */}
        <div className="card glass">
          <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <History size={20} color="var(--accent-purple)" />
            Recent Activity
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '520px', overflowY: 'auto' }}>
            {history.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                <History size={40} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                <p>No entries yet. Start logging!</p>
              </div>
            ) : history.map((entry, i) => (
              <motion.div
                key={i} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                style={{ padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', borderLeft: '3px solid var(--accent-purple)' }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                  <span style={{ fontWeight: 700 }}>{entry.skill}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{entry.date}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.4rem' }}>
                  <Clock size={14} /> {entry.hours}h
                </div>
                {entry.notes && <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{entry.notes}</p>}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogProgress;