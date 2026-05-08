import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Map, ZoomIn, ZoomOut, Maximize, MousePointer2, ExternalLink } from 'lucide-react';

const Node = ({ x, y, label, proficiency, color }) => (
  <motion.g 
    initial={{ scale: 0 }}
    animate={{ scale: 1 }}
    whileHover={{ scale: 1.1 }}
    style={{ cursor: 'pointer' }}
  >
    <circle 
      cx={x} cy={y} 
      r={30 + (proficiency / 4)} 
      fill="rgba(20, 20, 20, 0.8)" 
      stroke={color} 
      strokeWidth="2" 
    />
    <defs>
      <filter id={`glow-${label.replace(/\s+/g, '-')}`} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="4" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    <motion.circle 
      cx={x} cy={y} 
      r={20 + (proficiency / 5)} 
      fill={color} 
      fillOpacity={0.2}
      animate={{ r: [20 + (proficiency / 5), 25 + (proficiency / 5), 20 + (proficiency / 5)] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
    />
    <circle 
      cx={x} cy={y} 
      r={15 + (proficiency / 10)} 
      fill={color} 
      filter={`url(#glow-${label.replace(/\s+/g, '-')})`}
    />
    <text 
      x={x} y={y + 45} 
      textAnchor="middle" 
      fill="white" 
      style={{ fontSize: '12px', fontWeight: 600, pointerEvents: 'none' }}
    >
      {label}
    </text>
  </motion.g>
);

const Connection = ({ x1, y1, x2, y2 }) => (
  <line 
    x1={x1} y1={y1} x2={x2} y2={y2} 
    stroke="rgba(255,255,255,0.1)" 
    strokeWidth="2" 
    strokeDasharray="4 4"
  />
);

const SkillMap = () => {
  const [selectedSkill, setSelectedSkill] = React.useState(null);

  const nodes = [
    { id: 1, label: 'React', x: 400, y: 300, proficiency: 85, color: '#61dafb', description: 'Component-based UI library' },
    { id: 2, label: 'JavaScript', x: 250, y: 300, proficiency: 95, color: '#f7df1e', description: 'Core web language' },
    { id: 3, label: 'CSS', x: 250, y: 150, proficiency: 75, color: '#264de4', description: 'Styling language' },
    { id: 4, label: 'FastAPI', x: 550, y: 300, proficiency: 60, color: '#05998b', description: 'High-performance Python API framework' },
    { id: 5, label: 'PostgreSQL', x: 700, y: 300, proficiency: 40, color: '#336791', description: 'Relational database' },
    { id: 6, label: 'Redux', x: 400, y: 450, proficiency: 50, color: '#764abc', description: 'State management' },
    { id: 7, label: 'TypeScript', x: 400, y: 150, proficiency: 70, color: '#3178c6', description: 'Typed JavaScript' },
  ];

  const connections = [
    [2, 1], [2, 7], [1, 6], [1, 4], [4, 5], [3, 1], [7, 1]
  ];

  return (
    <div className="skill-map-page">
      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Interactive Skill Map</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Visualize your knowledge graph and explore prerequisites.
          </p>
        </div>
        <div className="glass" style={{ display: 'flex', padding: '0.5rem', gap: '0.5rem' }}>
          <button className="btn" style={{ background: 'transparent', padding: '0.5rem' }}><ZoomIn size={20} color="var(--text-secondary)" /></button>
          <button className="btn" style={{ background: 'transparent', padding: '0.5rem' }}><ZoomOut size={20} color="var(--text-secondary)" /></button>
          <button className="btn" style={{ background: 'transparent', padding: '0.5rem' }}><Maximize size={20} color="var(--text-secondary)" /></button>
        </div>
      </header>

      <div style={{ display: 'flex', gap: '1.5rem', height: '70vh' }}>
        <div className="card glass" style={{ flex: 1, position: 'relative', overflow: 'hidden', padding: 0 }}>
          <svg width="100%" height="100%" viewBox="0 0 1000 600">
            <g>
              {connections.map(([from, to], i) => {
                const nodeFrom = nodes.find(n => n.id === from);
                const nodeTo = nodes.find(n => n.id === to);
                if (!nodeFrom || !nodeTo) return null;
                return <Connection key={i} x1={nodeFrom.x} y1={nodeFrom.y} x2={nodeTo.x} y2={nodeTo.y} />;
              })}

              {nodes.map(node => (
                <g key={node.id} onClick={() => setSelectedSkill(node)}>
                  <Node {...node} />
                </g>
              ))}
            </g>
          </svg>
        </div>

        <AnimatePresence>
          {selectedSkill && (
            <motion.div 
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              className="card glass" 
              style={{ width: '350px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <h2 style={{ fontSize: '1.8rem', color: selectedSkill.color }}>{selectedSkill.label}</h2>
                <button 
                  onClick={() => setSelectedSkill(null)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '1.5rem' }}
                >
                  &times;
                </button>
              </div>
              
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>PROFICIENCY</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ flex: 1, height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{ width: `${selectedSkill.proficiency}%`, height: '100%', background: selectedSkill.color }} />
                  </div>
                  <span style={{ fontWeight: 700 }}>{selectedSkill.proficiency}%</span>
                </div>
              </div>

              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>DESCRIPTION</p>
                <p style={{ lineHeight: 1.6 }}>{selectedSkill.description}</p>
              </div>

              <button className="btn btn-primary" style={{ marginTop: 'auto' }}>
                Log Progress
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default SkillMap;