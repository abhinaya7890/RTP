import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Book, PlayCircle, Code, Star, ArrowRight, ExternalLink } from 'lucide-react';

const SkillDetailModal = ({ skill, onClose }) => {
  if (!skill) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={onClose}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)' }}
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="card glass"
        style={{ width: '100%', maxWidth: '900px', maxHeight: '90vh', overflowY: 'auto', position: 'relative', padding: '3rem' }}
      >
        <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', cursor: 'pointer' }}>
          <X size={24} color="var(--text-secondary)" />
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '3rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <span style={{ padding: '0.4rem 1rem', borderRadius: '20px', background: 'rgba(0, 112, 243, 0.1)', color: 'var(--accent-cyan)', fontSize: '0.8rem', fontWeight: 800 }}>
                {skill.category || 'Development'}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#f1e05a' }}>
                <Star size={16} fill="#f1e05a" />
                <span style={{ fontSize: '0.9rem', fontWeight: 700 }}>{skill.difficulty || 'Intermediate'}</span>
              </div>
            </div>

            <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', lineHeight: 1.1 }}>{skill.name}</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
              {skill.description || 'Master the core concepts and advanced patterns of this technology to build world-class applications.'}
            </p>

            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <button className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Add to My Map</button>
              <button className="btn" style={{ background: 'var(--bg-accent)', padding: '1rem 2rem' }}>Mark as Mastered</button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Book size={20} color="var(--accent-purple)" />
                Recommended Reading
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {['Official Documentation', 'Best Practices Guide', 'Advanced Patterns'].map(link => (
                  <div key={link} className="glass" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontSize: '0.9rem' }}>
                    {link} <ExternalLink size={16} color="var(--text-secondary)" />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <PlayCircle size={20} color="var(--accent-pink)" />
                Video Courses
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                {['FreeCodeCamp Full Course', 'Frontend Masters Deep Dive'].map(link => (
                  <div key={link} className="glass" style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontSize: '0.9rem' }}>
                    {link} <PlayCircle size={16} color="var(--text-secondary)" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SkillDetailModal;
