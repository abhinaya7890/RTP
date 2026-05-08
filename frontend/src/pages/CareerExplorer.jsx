import React, { useContext, useMemo } from 'react';
import { Compass, BarChart2, Database, Users, LayoutGrid, PenTool } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const CAREER_ROLES = [
  {
    title: 'Business Analyst',
    description: 'Translate data into business insights and help teams align strategy with execution.',
    competencies: ['Requirements gathering', 'Stakeholder communication', 'Process modeling'],
    skills: ['SQL', 'Excel', 'Power BI', 'Jira'],
    difficulty: 'Intermediate',
    suggestions: ['Product Coordinator', 'Data Analyst', 'Operations Analyst'],
    icon: BarChart2,
    color: '#8b5cf6',
  },
  {
    title: 'Operations Analyst',
    description: 'Optimize workflows and operational performance through data-driven process improvements.',
    competencies: ['Process optimization', 'Operational reporting', 'Cross-functional alignment'],
    skills: ['Tableau', 'SQL', 'Lean methodologies', 'Zapier'],
    difficulty: 'Intermediate',
    suggestions: ['Business Analyst', 'CRM Specialist'],
    icon: LayoutGrid,
    color: '#10b981',
  },
  {
    title: 'Data Analyst',
    description: 'Extract insights from structured data and create dashboards that drive better decisions.',
    competencies: ['Data modeling', 'Statistical analysis', 'Dashboarding'],
    skills: ['Python', 'SQL', 'Excel', 'Tableau'],
    difficulty: 'Intermediate',
    suggestions: ['Business Analyst', 'UI/UX Designer'],
    icon: Database,
    color: '#f59e0b',
  },
  {
    title: 'CRM Specialist',
    description: 'Manage customer platforms, segment audiences, and automate engagement workflows.',
    competencies: ['CRM configuration', 'Customer segmentation', 'Automation design'],
    skills: ['Salesforce', 'HubSpot', 'Zapier', 'Excel'],
    difficulty: 'Intermediate',
    suggestions: ['Operations Analyst', 'Business Analyst'],
    icon: Users,
    color: '#3b82f6',
  },
  {
    title: 'Product Coordinator',
    description: 'Coordinate launches, roadmaps, and cross-team delivery for product initiatives.',
    competencies: ['Project coordination', 'Roadmap tracking', 'Communication'],
    skills: ['Notion', 'Jira', 'Confluence', 'Basic analytics'],
    difficulty: 'Beginner',
    suggestions: ['Business Analyst', 'UI/UX Designer'],
    icon: Compass,
    color: '#ec4899',
  },
  {
    title: 'UI/UX Designer',
    description: 'Design intuitive experiences and polished interfaces with user-centered research.',
    competencies: ['Visual design', 'User research', 'Prototyping'],
    skills: ['Figma', 'Adobe XD', 'User testing', 'Sketch'],
    difficulty: 'Intermediate',
    suggestions: ['Product Coordinator', 'Data Analyst'],
    icon: PenTool,
    color: '#f97316',
  },
];

const TRAIT_KEYWORDS = {
  'Analytical Thinking': ['analysis', 'data', 'insights', 'modeling', 'dashboard'],
  'Structured Planning': ['process', 'planning', 'roadmap', 'coordination', 'optimization'],
  'Problem Solving': ['problem', 'solve', 'optimize', 'logic', 'reporting'],
  Communication: ['communication', 'stakeholder', 'research', 'customer', 'collaboration'],
  'Technical Ability': ['technical', 'python', 'sql', 'automation', 'crm', 'design'],
};

const scoreRole = (role, settings) => {
  if (!settings) return 0;
  let score = 0;
  const strengths = settings.strengths || [];
  const interests = settings.interests || [];
  const skills = settings.skills || [];

  strengths.forEach((strength) => {
    const keywords = TRAIT_KEYWORDS[strength] || [];
    const text = `${role.title} ${role.description} ${role.competencies.join(' ')} ${role.skills.join(' ')}`.toLowerCase();
    if (keywords.some((keyword) => text.includes(keyword))) score += 15;
  });

  interests.forEach((interest) => {
    if (role.description.toLowerCase().includes(interest.toLowerCase()) || role.title.toLowerCase().includes(interest.toLowerCase())) {
      score += 10;
    }
  });

  skills.forEach((skill) => {
    if (role.skills.includes(skill)) score += 12;
  });

  return score;
};

const CareerExplorer = () => {
  const { userSettings } = useContext(AuthContext);
  const sortedRoles = useMemo(() => {
    return [...CAREER_ROLES]
      .map((role) => ({ ...role, score: scoreRole(role, userSettings) }))
      .sort((a, b) => b.score - a.score);
  }, [userSettings]);

  return (
    <div>
      <header style={{ marginBottom: '2.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
          <div style={{ width: '56px', height: '56px', borderRadius: '18px', background: 'rgba(80, 227, 194, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Compass size={28} color="var(--accent-cyan)" />
          </div>
          <div>
            <h1 style={{ fontSize: '3rem', margin: 0 }}>Career Explorer</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginTop: '0.5rem' }}>
              Explore key roles, understand required competencies, and connect your skills to career direction.
            </p>
          </div>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {sortedRoles.map(role => {
          const Icon = role.icon;
          return (
            <div key={role.title} className="card glass" style={{ padding: '2rem', borderTop: `4px solid ${role.color}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                    <h2 style={{ fontSize: '1.6rem', margin: 0 }}>{role.title}</h2>
                    {role.score > 0 && (
                      <span style={{ padding: '0.35rem 0.75rem', borderRadius: '999px', background: 'rgba(59, 130, 246, 0.18)', color: '#60a5fa', fontSize: '0.75rem', fontWeight: 700 }}>
                        Recommended
                      </span>
                    )}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>{role.description}</p>
                </div>
                <div style={{ width: '52px', height: '52px', borderRadius: '18px', background: `${role.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={24} color={role.color} />
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <span style={{ padding: '0.5rem 0.85rem', borderRadius: '999px', background: 'rgba(255,255,255,0.05)', color: 'white', fontWeight: 700, fontSize: '0.85rem' }}>
                  {role.difficulty}
                </span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Suggested careers</span>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <p style={{ margin: '0 0 0.6rem 0', fontWeight: 700, color: 'white' }}>Required competencies</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '0.75rem' }}>
                  {role.competencies.map(item => (
                    <span key={item} style={{ padding: '0.8rem', borderRadius: '14px', background: 'rgba(255,255,255,0.04)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{item}</span>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <p style={{ margin: '0 0 0.6rem 0', fontWeight: 700, color: 'white' }}>Related skills</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {role.skills.map(skill => (
                    <span key={skill} style={{ padding: '0.65rem 0.9rem', borderRadius: '999px', background: 'rgba(255,255,255,0.05)', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>{skill}</span>
                  ))}
                </div>
              </div>

              <div>
                <p style={{ margin: '0 0 0.6rem 0', fontWeight: 700, color: 'white' }}>Career suggestions</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {role.suggestions.map(suggestion => (
                    <span key={suggestion} style={{ padding: '0.55rem 0.85rem', borderRadius: '999px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{suggestion}</span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CareerExplorer;
