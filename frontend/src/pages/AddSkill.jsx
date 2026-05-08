import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Rocket, Book, Star, CheckCircle, ChevronRight, Layout, Target } from 'lucide-react';
import axios from 'axios';

const AddSkill = () => {
  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('Beginner');
  const [loading, setLoading] = useState(false);
  const [roadmap, setRoadmap] = useState(null);

  const handleAddSkill = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:8000/skills/', {
        name: skillName,
        category,
        difficulty,
        description: `Mastering ${skillName} from scratch.`
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // Generate a mock roadmap
      const mockRoadmap = [
        { title: "Foundations", description: `Learn the basic syntax and core concepts of ${skillName}.`, status: "upcoming" },
        { title: "Intermediate Patterns", description: "Deep dive into advanced architectures and best practices.", status: "locked" },
        { title: "Project Implementation", description: "Build a real-world application to solidify your knowledge.", status: "locked" },
        { title: "Optimization & Mastery", description: "Focus on performance, security, and ecosystem expertise.", status: "locked" }
      ];
      setRoadmap(mockRoadmap);
    } catch (err) {
      console.error(err);
      alert('Failed to add skill. Make sure the backend is running and you are logged in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-skill-page">
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Initiate New Path</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Define your next mastery and we'll map out your journey.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: roadmap ? '1fr' : '1fr 1.2fr', gap: '3rem', alignItems: 'start' }}>
        {/* Form Section */}
        {!roadmap && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="card glass"
            style={{ padding: '3rem' }}
          >
            <form onSubmit={handleAddSkill} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <label style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Skill Name</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Advanced TypeScript"
                  value={skillName}
                  onChange={(e) => setSkillName(e.target.value)}
                  style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.2rem', color: 'white', outline: 'none' }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <label style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Category</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '1.2rem', color: 'white', outline: 'none' }}
                >
                  <option value="">Select Category</option>
                  <option value="Frontend">Frontend Development</option>
                  <option value="Backend">Backend Development</option>
                  <option value="DevOps">DevOps & Cloud</option>
                  <option value="AI/ML">AI & Machine Learning</option>
                  <option value="Design">UI/UX Design</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <label style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>Difficulty Level</label>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  {['Beginner', 'Intermediate', 'Advanced'].map(lvl => (
                    <button 
                      key={lvl}
                      type="button"
                      onClick={() => setDifficulty(lvl)}
                      style={{ 
                        flex: 1, 
                        padding: '1rem', 
                        borderRadius: '12px', 
                        border: '1px solid', 
                        borderColor: difficulty === lvl ? 'var(--accent-blue)' : 'var(--border-color)',
                        background: difficulty === lvl ? 'rgba(0, 112, 243, 0.1)' : 'transparent',
                        color: difficulty === lvl ? 'white' : 'var(--text-secondary)',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
                style={{ marginTop: '1rem', height: '60px', borderRadius: '14px', background: 'linear-gradient(135deg, #0070f3, #7928ca)', color: 'white' }}
              >
                {loading ? 'Initializing Path...' : 'Initialize Roadmap'}
                {!loading && <Rocket size={20} />}
              </button>
            </form>
          </motion.div>
        )}

        {/* Visual Decoration or Roadmap */}
        <AnimatePresence>
          {roadmap ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card glass"
              style={{ width: '100%', maxWidth: '900px', margin: '0 auto', padding: '4rem' }}
            >
              <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <div style={{ background: 'var(--accent-blue)', width: '64px', height: '64px', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                  <Target color="white" size={32} />
                </div>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{skillName} Roadmap</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Your personalized journey to mastery has been generated.</p>
              </div>

              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '24px', top: '0', bottom: '0', width: '2px', background: 'rgba(255, 255, 255, 0.1)' }}></div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                  {roadmap.map((step, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.2 }}
                      style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}
                    >
                      <div style={{ 
                        zIndex: 1,
                        width: '50px', 
                        height: '50px', 
                        borderRadius: '50%', 
                        background: step.status === 'upcoming' ? 'var(--accent-blue)' : 'var(--bg-secondary)', 
                        border: '2px solid var(--border-color)',
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center' 
                      }}>
                        {step.status === 'upcoming' ? <Star size={20} color="white" /> : <Plus size={20} color="var(--text-secondary)" />}
                      </div>
                      <div style={{ flex: 1 }}>
                        <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: step.status === 'upcoming' ? 'white' : 'var(--text-secondary)' }}>{step.title}</h4>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{step.description}</p>
                      </div>
                      <div style={{ padding: '0.5rem 1rem', borderRadius: '20px', background: 'rgba(255, 255, 255, 0.05)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                        {step.status}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
                <button 
                  onClick={() => window.location.href = '/skill-map'}
                  className="btn btn-primary"
                  style={{ background: 'white', color: 'black' }}
                >
                  Go to Skill Map
                </button>
                <button 
                  onClick={() => setRoadmap(null)}
                  className="btn"
                  style={{ border: '1px solid var(--border-color)', color: 'var(--text-secondary)' }}
                >
                  Add Another Skill
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%' }}
            >
              <div className="card glass" style={{ textAlign: 'center', padding: '4rem' }}>
                <div style={{ marginBottom: '2rem' }}>
                  <Layout size={80} color="var(--accent-purple)" style={{ opacity: 0.5 }} />
                </div>
                <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Ready to Scale?</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  Once you define your skill, our AI engine will generate a structured learning roadmap divided into actionable stages.
                </p>
                
                <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { icon: Book, text: 'Curated resources for every stage' },
                    { icon: CheckCircle, text: 'Milestone tracking & assessments' },
                    { icon: Target, text: 'Career-aligned growth mapping' }
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-secondary)' }}>
                      <item.icon size={20} color="var(--accent-blue)" />
                      <span>{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default AddSkill;