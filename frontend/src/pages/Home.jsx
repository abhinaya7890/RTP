import React, { useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Clock, 
  Award, 
  BookOpen,
  ArrowRight,
  ExternalLink,
  LogIn,
  LogOut
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { name: 'Mon', hours: 2 },
  { name: 'Tue', hours: 5 },
  { name: 'Wed', hours: 3 },
  { name: 'Thu', hours: 8 },
  { name: 'Fri', hours: 6 },
  { name: 'Sat', hours: 10 },
  { name: 'Sun', hours: 4 },
];

const StatCard = ({ title, value, icon: Icon, color }) => (
  <div className="card glass animate-fade-in">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
      <div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{title}</p>
        <h3 style={{ fontSize: '1.8rem', fontWeight: 700 }}>{value}</h3>
      </div>
      <div style={{ background: color, padding: '0.8rem', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={24} color="white" />
      </div>
    </div>
    <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}>
      <TrendingUp size={16} color="var(--accent-green)" />
      <span style={{ color: 'var(--accent-green)' }}>+12%</span>
      <span style={{ color: 'var(--text-secondary)' }}>from last week</span>
    </div>
  </div>
);

import Achievements from '../components/Achievements';
import Leaderboard from '../components/Leaderboard';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { isLoggedIn, logout, setupComplete } = useContext(AuthContext);
  const history = useHistory();

  return (
    <div className="dashboard">
      <header style={{ marginBottom: '4rem' }}>
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ fontSize: '4.5rem', lineHeight: 1.1, marginBottom: '1.5rem' }}
        >
          Level up your <br />
          <span style={{ background: 'linear-gradient(to right, var(--accent-purple), var(--accent-pink))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            digital craft.
          </span>
        </motion.h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.4rem', maxWidth: '600px' }}>
          Your personal skill mapping and growth ecosystem. Track, explore, and master the future.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem' }}>
          <button
            onClick={() => history.push('/login')}
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              color: 'white',
              border: '1px solid rgba(255,255,255,0.18)',
              padding: '0.9rem 1.4rem',
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              cursor: 'pointer'
            }}
          >
            <LogIn size={18} />
            Login
          </button>

          <button
            onClick={logout}
            style={{
              background: 'linear-gradient(135deg, #ef4444, #f97316)',
              color: 'white',
              border: 'none',
              padding: '0.9rem 1.4rem',
              borderRadius: '999px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              cursor: 'pointer'
            }}
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      {!setupComplete && (
        <div className="card glass" style={{ marginBottom: '2rem', padding: '2rem', borderLeft: '4px solid var(--accent-blue)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.9rem' }}>Personalize your learning experience</h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.75rem', maxWidth: '680px' }}>
                Select your strongest competencies, interests, and existing skills to tailor career recommendations and analytics.
              </p>
            </div>
            <button
              onClick={() => history.push('/setup')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 1.5rem', borderRadius: '14px', fontWeight: 700 }}
            >
              Start Setup
            </button>
          </div>
        </div>
      )}

      <div className="dashboard-grid">
        <StatCard title="Active Skills" value="24" icon={BookOpen} color="rgba(0, 112, 243, 0.2)" />
        <StatCard title="Learning Hours" value="128.5" icon={Clock} color="rgba(121, 40, 202, 0.2)" />
        <StatCard title="Mastery Level" value="68%" icon={Award} color="rgba(80, 227, 194, 0.2)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr', gap: '3rem', marginTop: '4rem' }}>
        {/* Activity Chart */}
        <div className="card glass" style={{ minHeight: '450px' }}>
          <h3 style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
            <TrendingUp size={24} color="var(--accent-blue)" />
            Learning Velocity
          </h3>
          <div style={{ width: '100%', height: '320px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorHours" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-blue)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-blue)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fontSize: 12}} />
                <YAxis stroke="var(--text-secondary)" tick={{fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '16px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="hours" stroke="var(--accent-blue)" fillOpacity={1} fill="url(#colorHours)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sidebar Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <Achievements />
          <Leaderboard />

          {/* Live Feed */}
          <div className="card glass">
            <h3 style={{ marginBottom: '1.2rem', display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1rem' }}>
              <div style={{ width: '8px', height: '8px', background: 'var(--accent-cyan)', borderRadius: '50%', boxShadow: '0 0 10px var(--accent-cyan)' }} />
              Live Activity
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {[
                { user: 'Sarah K.', action: 'mastered React', time: '2m ago' },
                { user: 'Mike D.', action: 'logged 4h in Docker', time: '15m ago' },
              ].map((act, i) => (
                <div key={i} style={{ fontSize: '0.85rem', display: 'flex', justifyContent: 'space-between' }}>
                  <span>
                    <strong style={{ color: 'white' }}>{act.user}</strong> {act.action}
                  </span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.75rem' }}>{act.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '2.5rem' }}>
        <h3 style={{ marginBottom: '1.5rem' }}>Active Skill Targets</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {[
            { name: 'React Context API', progress: 85, color: '#61dafb' },
            { name: 'Python AsyncIO', progress: 45, color: '#3776ab' },
            { name: 'PostgreSQL Indexing', progress: 20, color: '#336791' },
          ].map((skill) => (
            <div key={skill.name} className="card glass">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontWeight: 600 }}>{skill.name}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{skill.progress}%</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'var(--bg-accent)', borderRadius: '3px', overflow: 'hidden' }}>
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${skill.progress}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                  style={{ height: '100%', background: skill.color }} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;