import React from 'react';
import { motion } from 'framer-motion';
import { Users, Crown, TrendingUp, Award } from 'lucide-react';

const Leaderboard = () => {
  const leaders = [
    { name: 'Sarah Konor', skills: 45, xp: '12.4k', level: 24, avatar: 'SK' },
    { name: 'James Wilson', skills: 38, xp: '10.1k', level: 21, avatar: 'JW' },
    { name: 'Elena Rodriguez', skills: 32, xp: '9.8k', level: 19, avatar: 'ER' },
  ];

  return (
    <div className="card glass">
      <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
        <Users size={20} color="var(--accent-cyan)" />
        Global Leaderboard
      </h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
        {leaders.map((user, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--bg-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.8rem' }}>
                {user.avatar}
              </div>
              {i === 0 && <Crown size={14} color="#f1e05a" style={{ position: 'absolute', top: '-6px', right: '-6px', transform: 'rotate(15deg)' }} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>{user.name}</span>
                <span style={{ color: 'var(--accent-cyan)', fontWeight: 800, fontSize: '0.8rem' }}>Lvl {user.level}</span>
              </div>
              <div style={{ display: 'flex', gap: '0.8rem', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <Award size={12} /> {user.skills} Skills
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                  <TrendingUp size={12} /> {user.xp} XP
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <button className="btn" style={{ width: '100%', marginTop: '1.5rem', background: 'rgba(255,255,255,0.03)', fontSize: '0.85rem' }}>
        View Community
      </button>
    </div>
  );
};

export default Leaderboard;
