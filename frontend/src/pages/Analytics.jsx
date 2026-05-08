import React, { useState, useEffect, useContext } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { motion } from 'framer-motion';
import { Download, Calendar, Filter } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const COLORS = ['#58a6ff', '#bc8cff', '#3fb950', '#f7df1e'];

const CATEGORIES = ['Analytical Thinking', 'Structured Planning', 'Problem Solving', 'Communication', 'Technical Ability'];

const loadProgressEntries = (user) => {
  if (!user) return [];
  const key = `skillmapProgressEntries_${user.uid}`;
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const computeCategoryData = (entries, radarValues = {}) => {
  if (entries.length > 0) {
    const categoryHours = {};
    entries.forEach(entry => {
      categoryHours[entry.category] = (categoryHours[entry.category] || 0) + parseFloat(entry.hours || 0);
    });
    return Object.entries(categoryHours).map(([name, value]) => ({ name, value }));
  }

  return CATEGORIES.map((name) => ({
    name,
    value: radarValues[name] || 5,
  }));
};

const computeSkillLevels = (entries) => {
  const categoryHours = {};
  entries.forEach(entry => {
    categoryHours[entry.category] = (categoryHours[entry.category] || 0) + parseFloat(entry.hours || 0);
  });
  const maxHours = Math.max(...Object.values(categoryHours), 1);
  return CATEGORIES.map(subject => ({
    subject,
    A: Math.min((categoryHours[subject] || 0) / maxHours * 150, 150),
    fullMark: 150,
  }));
};

const computeRadarFromSettings = (radarValues = {}) =>
  CATEGORIES.map(subject => ({
    subject,
    A: Math.min(Math.max(radarValues[subject] || 10, 10), 150),
    fullMark: 150,
  }));

const Analytics = () => {
  const { user, userSettings } = useContext(AuthContext);
  const [progressEntries, setProgressEntries] = useState([]);

  useEffect(() => {
    const entries = loadProgressEntries(user);
    setProgressEntries(entries);

    const handleUpdate = () => {
      const updatedEntries = loadProgressEntries(user);
      setProgressEntries(updatedEntries);
    };

    window.addEventListener('progress-update', handleUpdate);
    return () => window.removeEventListener('progress-update', handleUpdate);
  }, [user]);

  const categoryData = computeCategoryData(progressEntries, userSettings?.radarValues);
  const skillLevels = progressEntries.length > 0
    ? computeSkillLevels(progressEntries)
    : computeRadarFromSettings(userSettings?.radarValues);
  return (
    <div className="analytics-page">
      <header style={{ marginBottom: '2.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Learning Analytics</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Deep dive into your progress and skill distribution.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn glass" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <Calendar size={18} /> Last 30 Days
          </button>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Download size={18} /> Export Report
          </button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
        {/* Skill Category Distribution */}
        <div className="card glass" style={{ height: '400px' }}>
          <h3 style={{ marginBottom: '2rem' }}>Skill Distribution by Category</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginTop: '1rem' }}>
            {categoryData.map((c, i) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: COLORS[i] }} />
                <span>{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Proficiency Radar */}
        <div className="card glass" style={{ height: '400px' }}>
          <h3 style={{ marginBottom: '2rem' }}>Proficiency Overview</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillLevels}>
                <PolarGrid stroke="var(--border-color)" />
                <PolarAngleAxis dataKey="subject" stroke="var(--text-secondary)" tick={{fontSize: 12}} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="transparent" />
                <Radar
                  name="Proficiency"
                  dataKey="A"
                  stroke="var(--accent-blue)"
                  fill="var(--accent-blue)"
                  fillOpacity={0.4}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Hours Bar Chart */}
        <div className="card glass" style={{ gridColumn: 'span 2', height: '400px' }}>
          <h3 style={{ marginBottom: '2rem' }}>Weekly Study Hours</h3>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Week 1', hours: 25 },
                { name: 'Week 2', hours: 32 },
                { name: 'Week 3', hours: 28 },
                { name: 'Week 4', hours: 45 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px' }}
                />
                <Bar dataKey="hours" fill="var(--accent-purple)" radius={[4, 4, 0, 0]} barSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Industry Comparison */}
        <div className="card glass" style={{ gridColumn: 'span 2' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Industry Benchmarking</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              { skill: 'React', you: 85, industry: 70 },
              { skill: 'FastAPI', you: 60, industry: 80 },
              { skill: 'Docker', you: 45, industry: 65 },
            ].map(bench => (
              <div key={bench.skill}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                  <span style={{ fontWeight: 600 }}>{bench.skill}</span>
                  <span style={{ color: 'var(--text-secondary)' }}>You: {bench.you}% vs Industry: {bench.industry}%</span>
                </div>
                <div style={{ height: '8px', background: 'var(--bg-accent)', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
                  <div style={{ width: `${bench.you}%`, height: '100%', background: 'var(--accent-blue)', position: 'absolute', zIndex: 2 }} />
                  <div style={{ width: `${bench.industry}%`, height: '100%', background: 'var(--bg-secondary)', border: '1px dashed var(--text-secondary)', position: 'absolute', zIndex: 1 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
};

export default Analytics;