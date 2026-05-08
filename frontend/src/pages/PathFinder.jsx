import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Target, CheckCircle2, Circle, ChevronRight, Wand2, Download, Share2 } from 'lucide-react';

const CAREER_TEMPLATES = [
  { label: 'Senior Frontend Developer', icon: '💻' },
  { label: 'ML Engineer', icon: '🤖' },
  { label: 'DevOps Architect', icon: '☁️' },
  { label: 'Fullstack Lead', icon: '🚀' },
  { label: 'AI Product Manager', icon: '🧠' },
];

const GOAL_PATHS = {
  default: [
    { id: 1, name: 'Advanced JavaScript (ES6+)', status: 'completed', duration: '2 weeks', category: 'Core', color: '#f7df1e' },
    { id: 2, name: 'React Foundations & Hooks', status: 'current', duration: '3 weeks', category: 'Frontend', color: '#61dafb' },
    { id: 3, name: 'State Management (Redux/Zustand)', status: 'upcoming', duration: '2 weeks', category: 'Frontend', color: '#764abc' },
    { id: 4, name: 'Backend Integration (FastAPI)', status: 'upcoming', duration: '3 weeks', category: 'Backend', color: '#05998b' },
    { id: 5, name: 'Database Design & PostgreSQL', status: 'upcoming', duration: '2 weeks', category: 'Backend', color: '#336791' },
    { id: 6, name: 'System Design Patterns', status: 'upcoming', duration: '4 weeks', category: 'Architecture', color: '#bc8cff' },
    { id: 7, name: 'Cloud Deployment (AWS/Vercel)', status: 'upcoming', duration: '2 weeks', category: 'DevOps', color: '#f0a500' },
  ],
};

const PathFinder = () => {
  const [goal, setGoal] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [path, setPath] = useState(null);
  const [savedPaths, setSavedPaths] = useState([]);

  const generatePath = (e) => {
    e.preventDefault();
    if (!goal.trim()) return;
    setIsGenerating(true);
    setPath(null);
    setTimeout(() => {
      setPath(GOAL_PATHS.default);
      setIsGenerating(false);
    }, 2000);
  };

  const savePath = () => {
    const entry = { goal, path, savedAt: new Date().toLocaleDateString() };
    setSavedPaths(prev => [entry, ...prev]);
    alert('Path saved to your dashboard!');
  };

  const totalWeeks = path ? path.reduce((acc, s) => acc + parseInt(s.duration), 0) : 0;
  const completedCount = path ? path.filter(s => s.status === 'completed').length : 0;

  return (
    <div>
      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.8rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Sparkles color="var(--accent-purple)" size={36} />
          AI Path Finder
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
          Tell us your career goal and we'll map the perfect learning journey.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '2.5rem' }}>
        {/* Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card glass">
            <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Define Your Goal</h3>
            <form onSubmit={generatePath} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div>
                <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem' }}>What do you want to become?</label>
                <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                  <Target size={18} color="var(--text-secondary)" />
                  <input
                    type="text" value={goal}
                    onChange={e => setGoal(e.target.value)}
                    placeholder="e.g. Senior Fullstack Architect"
                    style={{ background: 'transparent', border: 'none', color: 'white', padding: '1rem', width: '100%', outline: 'none', fontSize: '1rem' }}
                  />
                </div>
              </div>

              <button
                type="submit" disabled={isGenerating || !goal.trim()}
                style={{
                  padding: '1rem', background: isGenerating ? 'rgba(139,92,246,0.4)' : 'var(--accent-purple)',
                  color: 'white', border: 'none', borderRadius: '12px', fontWeight: 700, cursor: isGenerating ? 'not-allowed' : 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.8rem', fontSize: '1rem'
                }}
              >
                {isGenerating ? (
                  <><div className="animate-spin" style={{ width: '20px', height: '20px', border: '3px solid rgba(255,255,255,0.3)', borderTop: '3px solid white', borderRadius: '50%' }} /> Generating...</>
                ) : (
                  <><Wand2 size={20} /> Generate Path</>
                )}
              </button>
            </form>

            <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'rgba(188,140,255,0.08)', borderRadius: '10px', border: '1px solid rgba(188,140,255,0.2)' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--accent-purple)', lineHeight: 1.6 }}>
                <strong>Tip:</strong> Be specific — "Lead DevOps Engineer with AWS focus" beats "Developer".
              </p>
            </div>
          </div>

          {/* Quick Templates */}
          <div className="card glass">
            <h3 style={{ marginBottom: '1rem', fontSize: '1rem', color: 'var(--text-secondary)' }}>Quick Templates</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {CAREER_TEMPLATES.map(t => (
                <button
                  key={t.label}
                  onClick={() => setGoal(t.label)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.8rem', padding: '0.8rem 1rem',
                    borderRadius: '10px', border: '1px solid var(--border-color)', background: 'transparent',
                    color: 'var(--text-secondary)', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s',
                    fontFamily: 'inherit', fontSize: '0.9rem'
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <span>{t.icon}</span> {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Path Display */}
        <div>
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5rem', minHeight: '400px' }}
              >
                <div className="animate-spin" style={{ width: '50px', height: '50px', border: '4px solid rgba(139,92,246,0.2)', borderTop: '4px solid var(--accent-purple)', borderRadius: '50%' }} />
                <div style={{ textAlign: 'center' }}>
                  <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Analyzing market trends...</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Mapping your optimal learning sequence</p>
                </div>
              </motion.div>
            ) : path ? (
              <motion.div key="path" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card glass">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.3rem' }}>{goal}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{completedCount}/{path.length} completed • {totalWeeks} weeks total</p>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={savePath} style={{ padding: '0.5rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)', color: 'white', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Download size={15} /> Save
                    </button>
                  </div>
                </div>

                {/* Progress bar */}
                <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden', marginBottom: '2rem' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${(completedCount / path.length) * 100}%` }}
                    transition={{ duration: 1 }} style={{ height: '100%', background: 'linear-gradient(to right, #3b82f6, #8b5cf6)' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative' }}>
                  <div style={{ position: 'absolute', left: '15px', top: '10px', bottom: '10px', width: '2px', background: 'rgba(255,255,255,0.08)', zIndex: 0 }} />
                  {path.map((step, i) => (
                    <motion.div
                      key={step.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem', padding: '1rem', borderRadius: '12px', background: step.status === 'current' ? 'rgba(139,92,246,0.08)' : 'transparent', border: step.status === 'current' ? '1px solid rgba(139,92,246,0.2)' : '1px solid transparent', position: 'relative' }}
                    >
                      <div style={{ zIndex: 1, background: 'var(--bg-primary)', borderRadius: '50%', padding: '2px', flexShrink: 0 }}>
                        {step.status === 'completed' ? <CheckCircle2 size={26} color="#10b981" fill="rgba(16,185,129,0.1)" /> :
                          step.status === 'current' ? <div style={{ width: '26px', height: '26px', borderRadius: '50%', border: '3px solid var(--accent-purple)', background: 'rgba(139,92,246,0.2)' }} /> :
                          <Circle size={26} color="rgba(255,255,255,0.2)" />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: 700, color: step.status === 'upcoming' ? 'var(--text-secondary)' : 'white' }}>{step.name}</span>
                          <div style={{ display: 'flex', items: 'center', gap: '0.5rem' }}>
                            <span style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '20px', background: `${step.color}22`, color: step.color, fontWeight: 700 }}>{step.category}</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{step.duration}</span>
                          </div>
                        </div>
                        {step.status === 'current' && <p style={{ fontSize: '0.85rem', color: 'var(--accent-purple)', marginTop: '0.3rem' }}>You are here — keep going!</p>}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                style={{ height: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px dashed var(--border-color)', borderRadius: '16px' }}
              >
                <Sparkles size={48} color="rgba(255,255,255,0.1)" />
                <p style={{ color: 'var(--text-secondary)', marginTop: '1rem', textAlign: 'center', lineHeight: 1.6 }}>Enter your goal and click<br /><strong style={{ color: 'white' }}>Generate Path</strong> to see your roadmap</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PathFinder;
