import React, { useState, useContext } from 'react';
import { useHistory } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Compass, Sparkles, ArrowRightCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const COMPETENCIES = [
  'Analytical Thinking',
  'Structured Planning',
  'Problem Solving',
  'Communication',
  'Technical Ability',
];

const INTERESTS = [
  'Data Analysis',
  'Project Delivery',
  'Process Improvement',
  'Customer Success',
  'Product Strategy',
  'Automation',
  'UX Design',
  'Reporting',
];

const SKILLS = [
  'SQL',
  'Python',
  'Excel',
  'Tableau',
  'Jira',
  'Figma',
  'Salesforce',
  'Power BI',
  'Notion',
  'Zapier',
];

const competencySkillMap = {
  'Analytical Thinking': ['SQL', 'Python', 'Excel', 'Power BI', 'Tableau'],
  'Structured Planning': ['Jira', 'Notion', 'Tableau', 'Zapier'],
  'Problem Solving': ['Python', 'SQL', 'Zapier', 'Tableau'],
  Communication: ['Salesforce', 'Notion', 'Figma', 'Excel'],
  'Technical Ability': ['Python', 'SQL', 'Figma', 'Salesforce', 'Zapier'],
};

const computeRadarValues = (strengths, skills) => {
  const baseValue = 30;
  const values = {};
  COMPETENCIES.forEach((comp) => {
    let score = baseValue;
    if (strengths.includes(comp)) score += 40;
    const matching = competencySkillMap[comp] || [];
    const skillMatches = skills.filter((skill) => matching.includes(skill)).length;
    score += skillMatches * 15;
    values[comp] = Math.min(Math.max(score, 20), 150);
  });
  return values;
};

const Onboarding = () => {
  const history = useHistory();
  const { user, saveUserSettings } = useContext(AuthContext);
  const [strengths, setStrengths] = useState([]);
  const [interests, setInterests] = useState([]);
  const [skills, setSkills] = useState([]);
  const [saving, setSaving] = useState(false);

  if (!user) {
    return <div style={{ color: 'white', padding: '3rem' }}>Loading your onboarding setup...</div>;
  }

  const toggleSelection = (item, current, setCurrent) => {
    setCurrent(current.includes(item) ? current.filter((value) => value !== item) : [...current, item]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    const radarValues = computeRadarValues(strengths, skills);
    const settings = {
      strengths,
      interests,
      skills,
      radarValues,
      setupComplete: true,
      createdAt: new Date().toISOString(),
    };

    saveUserSettings(settings);
    window.dispatchEvent(new Event('progress-update'));
    history.push('/');
  };

  return (
    <div className="dashboard">
      <header style={{ marginBottom: '2.5rem' }}>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '18px', background: 'rgba(59, 130, 246, 0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Compass size={28} color="var(--accent-blue)" />
            </div>
            <div>
              <h1 style={{ fontSize: '3rem', margin: 0 }}>Setup your skill profile</h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '0.75rem', maxWidth: '720px' }}>
                Tell us your strengths, interests, and current skills to personalize your analytics, recommendations, and career explorer.
              </p>
            </div>
          </div>
        </motion.div>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1.75rem' }}>
        <div className="card glass">
          <h2 style={{ marginBottom: '1rem' }}>Step 1 — Select your strongest competencies</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Pick the areas where you feel most confident today.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {COMPETENCIES.map((item) => {
              const active = strengths.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleSelection(item, strengths, setStrengths)}
                  style={{
                    padding: '1rem 1.2rem',
                    borderRadius: '16px',
                    border: active ? '1px solid var(--accent-blue)' : '1px solid rgba(255,255,255,0.08)',
                    background: active ? 'rgba(59,130,246,0.16)' : 'rgba(255,255,255,0.03)',
                    color: 'white',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontWeight: 600,
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card glass">
          <h2 style={{ marginBottom: '1rem' }}>Step 2 — Pick what you enjoy</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Choose up to four interest areas that match your future career direction.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {INTERESTS.map((item) => {
              const active = interests.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleSelection(item, interests, setInterests)}
                  style={{
                    padding: '1rem 1.2rem',
                    borderRadius: '16px',
                    border: active ? '1px solid var(--accent-purple)' : '1px solid rgba(255,255,255,0.08)',
                    background: active ? 'rgba(139,92,246,0.16)' : 'rgba(255,255,255,0.03)',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 600,
                    textAlign: 'left',
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card glass">
          <h2 style={{ marginBottom: '1rem' }}>Step 3 — Add your existing skills</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            Pick your current skills so we can match you with the best roles and learning paths.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '1rem' }}>
            {SKILLS.map((item) => {
              const active = skills.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleSelection(item, skills, setSkills)}
                  style={{
                    padding: '0.9rem 1rem',
                    borderRadius: '14px',
                    border: active ? '1px solid var(--accent-green)' : '1px solid rgba(255,255,255,0.08)',
                    background: active ? 'rgba(16,185,129,0.16)' : 'rgba(255,255,255,0.03)',
                    color: 'white',
                    cursor: 'pointer',
                    fontWeight: 600,
                    textAlign: 'center',
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="card glass" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '0.8rem', fontWeight: 700 }}>What this setup does</p>
              <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0, paddingLeft: '1rem' }}>
                <li>Initialize radar analytics with your core strengths.</li>
                <li>Tailor career explorer recommendations to your interests.</li>
                <li>Keep your profile state local and lightweight.</li>
              </ul>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="btn btn-primary"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', padding: '1rem 1.4rem', borderRadius: '14px' }}
            >
              {saving ? 'Saving...' : 'Save and continue'}
              <ArrowRightCircle size={18} />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Onboarding;
