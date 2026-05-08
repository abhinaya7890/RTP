import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Target, Zap, Award } from 'lucide-react';

const achievements = [
  { id: 1, title: 'Early Bird', description: 'Log progress 5 days in a row', icon: Zap, color: '#f7df1e', completed: true },
  { id: 2, title: 'Skill Master', description: 'Reach 100% in any skill', icon: Trophy, color: '#bc8cff', completed: true },
  { id: 3, title: 'Polymath', description: 'Learn 10 different skills', icon: Award, color: '#58a6ff', completed: false },
  { id: 4, title: 'Focus King', description: 'Spend 50 hours learning', icon: Target, color: '#3fb950', completed: false },
];

const Achievements = () => {
  return (
    <div className="card glass">
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Trophy size={20} color="#f1e05a" />
        Recent Achievements
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {achievements.map((ach) => {
          const Icon = ach.icon;
          return (
            <div 
              key={ach.id} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                opacity: ach.completed ? 1 : 0.4,
                filter: ach.completed ? 'none' : 'grayscale(1)'
              }}
            >
              <div style={{ 
                padding: '0.6rem', 
                background: ach.completed ? ach.color : 'var(--bg-accent)', 
                borderRadius: '10px' 
              }}>
                <Icon size={20} color={ach.completed ? 'white' : 'var(--text-secondary)'} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{ach.title}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{ach.description}</p>
              </div>
              {ach.completed && <Star size={16} fill="#f1e05a" color="#f1e05a" />}
            </div>
          );
        })}
      </div>
      <button className="btn" style={{ width: '100%', marginTop: '1.5rem', background: 'var(--bg-accent)', fontSize: '0.85rem' }}>
        View All Badges
      </button>
    </div>
  );
};

export default Achievements;
