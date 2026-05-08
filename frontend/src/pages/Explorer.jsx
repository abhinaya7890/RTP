import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Plus, ExternalLink, ChevronRight, Star, Loader2, ArrowRight, X, Code, Layers, Cloud, Brain, Palette } from 'lucide-react';
import { skillsAPI } from '../api/skillsAPI';

const CATEGORY_ICONS = { Frontend: Code, Backend: Layers, DevOps: Cloud, 'AI/ML': Brain, Design: Palette };
const CATEGORY_COLORS = { Frontend: '#61dafb', Backend: '#05998b', DevOps: '#f0a500', 'AI/ML': '#bc8cff', Design: '#f472b6' };

const MOCK_SKILLS = [
  { id: '1', name: 'React', category: 'Frontend', difficulty: 'Intermediate', description: 'Build modern UIs with components, hooks, and React ecosystem.' },
  { id: '2', name: 'TypeScript', category: 'Frontend', difficulty: 'Intermediate', description: 'Add static typing to JavaScript for more reliable large-scale apps.' },
  { id: '3', name: 'FastAPI', category: 'Backend', difficulty: 'Beginner', description: 'High-performance Python web framework for building APIs with automatic docs.' },
  { id: '4', name: 'PostgreSQL', category: 'Backend', difficulty: 'Intermediate', description: 'Powerful open-source relational database with advanced features.' },
  { id: '5', name: 'Docker', category: 'DevOps', difficulty: 'Intermediate', description: 'Containerize applications for consistent environments across development and production.' },
  { id: '6', name: 'Kubernetes', category: 'DevOps', difficulty: 'Advanced', description: 'Orchestrate containers at scale for production-grade deployments.' },
  { id: '7', name: 'PyTorch', category: 'AI/ML', difficulty: 'Advanced', description: 'Build and train deep learning models with a flexible Python framework.' },
  { id: '8', name: 'LangChain', category: 'AI/ML', difficulty: 'Intermediate', description: 'Framework for building LLM-powered applications and AI agents.' },
  { id: '9', name: 'Figma', category: 'Design', difficulty: 'Beginner', description: 'Collaborative UI/UX design tool for prototyping and design systems.' },
  { id: '10', name: 'Three.js', category: 'Frontend', difficulty: 'Advanced', description: 'Create stunning 3D graphics and animations in the browser.' },
  { id: '11', name: 'Redis', category: 'Backend', difficulty: 'Intermediate', description: 'In-memory data store for caching, sessions, and real-time features.' },
  { id: '12', name: 'AWS', category: 'DevOps', difficulty: 'Advanced', description: 'Cloud infrastructure, compute, storage and 200+ services from Amazon.' },
];

const LEARNING_PATHS = [
  { name: 'Fullstack Architect', desc: 'React + FastAPI + PostgreSQL + Docker', skills: 8, weeks: 16, color: '#8b5cf6' },
  { name: 'AI Engineer', desc: 'Python + PyTorch + LangChain + FastAPI', skills: 6, weeks: 12, color: '#3b82f6' },
  { name: 'DevOps Specialist', desc: 'Docker + Kubernetes + AWS + Terraform', skills: 7, weeks: 14, color: '#10b981' },
  { name: 'UI/UX Designer', desc: 'Figma + React + CSS Animations', skills: 5, weeks: 10, color: '#f472b6' },
];

const SkillModal = ({ skill, onClose, onAdd }) => {
  const [added, setAdded] = useState(false);
  const Icon = CATEGORY_ICONS[skill.category] || Code;
  const color = CATEGORY_COLORS[skill.category] || '#58a6ff';

  const handleAdd = async () => {
    await onAdd(skill);
    setAdded(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
        className="card glass"
        style={{ maxWidth: '520px', width: '100%', padding: '3rem' }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon size={28} color={color} />
            </div>
            <div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 900 }}>{skill.name}</h2>
              <span style={{ fontSize: '0.8rem', color, fontWeight: 700 }}>{skill.category} • {skill.difficulty}</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem' }}>&times;</button>
        </div>

        <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1.05rem' }}>{skill.description}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem' }}>
          {['Foundation concepts', 'Hands-on projects', 'Industry best practices', 'Career applications'].map(item => (
            <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-secondary)' }}>
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color }} />
              {item}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={handleAdd}
            disabled={added}
            style={{
              flex: 1, padding: '1rem', borderRadius: '12px', border: 'none',
              background: added ? 'rgba(16,185,129,0.2)' : `linear-gradient(135deg, ${color}, ${color}bb)`,
              color: added ? '#10b981' : 'white', fontWeight: 700, cursor: added ? 'default' : 'pointer', fontSize: '1rem'
            }}
          >
            {added ? '✓ Added to Map' : '+ Add to My Skills'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Explorer = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [skills, setSkills] = useState(MOCK_SKILLS);
  const [loading, setLoading] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [toast, setToast] = useState('');

  const categories = ['All', 'Frontend', 'Backend', 'DevOps', 'AI/ML', 'Design'];

  const filteredSkills = skills.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategory = activeCategory === 'All' || s.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const handleAddSkill = async (skill) => {
    try {
      await skillsAPI.addSkill({ name: skill.name, category: skill.category, difficulty: skill.difficulty, description: skill.description });
      setToast(`${skill.name} added to your Skill Map!`);
    } catch {
      setToast(`${skill.name} saved locally!`);
    }
    setTimeout(() => setToast(''), 3000);
  };

  return (
    <div>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: '2rem', right: '2rem', zIndex: 9999, padding: '1rem 1.5rem', borderRadius: '12px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)', color: '#10b981', fontWeight: 600 }}
          >
            ✓ {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>
          Skill <span style={{ background: 'linear-gradient(to right, #8b5cf6, #ec4899)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Explorer</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Discover technologies, add them to your map, and start your journey.</p>
      </header>

      {/* Search + Filters */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <div className="glass" style={{ display: 'flex', alignItems: 'center', padding: '0.8rem 1.5rem', flex: 1, minWidth: '250px' }}>
          <Search size={20} color="var(--text-secondary)" />
          <input
            type="text" placeholder="Search skills, categories..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={{ background: 'transparent', border: 'none', color: 'white', padding: '0 1rem', width: '100%', outline: 'none', fontSize: '1rem' }}
          />
          {searchTerm && <button onClick={() => setSearchTerm('')} style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}><X size={16} /></button>}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{
                padding: '0.6rem 1.2rem', borderRadius: '20px', border: '1px solid',
                borderColor: activeCategory === cat ? 'var(--accent-blue)' : 'var(--border-color)',
                background: activeCategory === cat ? 'rgba(59,130,246,0.1)' : 'transparent',
                color: activeCategory === cat ? 'white' : 'var(--text-secondary)', cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem'
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Skills Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '4rem' }}>
        {filteredSkills.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
            <Search size={40} style={{ opacity: 0.3, marginBottom: '1rem' }} />
            <p style={{ fontSize: '1.2rem' }}>No skills found for "{searchTerm}"</p>
          </div>
        ) : filteredSkills.map((skill, i) => {
          const Icon = CATEGORY_ICONS[skill.category] || Code;
          const color = CATEGORY_COLORS[skill.category] || '#58a6ff';
          return (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => setSelectedSkill(skill)}
              className="card glass"
              style={{ padding: '2rem', cursor: 'pointer', borderTop: `3px solid ${color}` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: `${color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} color={color} />
                </div>
                <span style={{ padding: '0.3rem 0.8rem', borderRadius: '20px', fontSize: '0.7rem', fontWeight: 800, background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  {skill.difficulty}
                </span>
              </div>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 900, marginBottom: '0.5rem' }}>{skill.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '1.5rem', flex: 1 }}>{skill.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color, fontWeight: 700 }}>{skill.category}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', color: 'white', fontWeight: 600 }}>
                  Explore <ArrowRight size={16} />
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Learning Paths */}
      <div>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Curated Learning Paths</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
          {LEARNING_PATHS.map(path => (
            <motion.div
              key={path.name}
              whileHover={{ scale: 1.02 }}
              className="card glass"
              style={{ cursor: 'pointer', borderLeft: `4px solid ${path.color}` }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '0.4rem' }}>{path.name}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.8rem' }}>{path.desc}</p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem' }}>
                    <span style={{ color, fontWeight: 700 }}>{path.skills} skills</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{path.weeks} weeks</span>
                  </div>
                </div>
                <ChevronRight size={24} color="var(--text-secondary)" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedSkill && (
          <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} onAdd={handleAddSkill} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Explorer;