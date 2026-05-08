import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, CheckCircle, XCircle, Timer, Award, ChevronRight, Trophy } from 'lucide-react';

const Assessment = () => {
  const [step, setStep] = useState('intro'); // intro, quiz, result
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const quizData = [
    {
      question: "Which hook is used to handle side effects in React?",
      options: ["useState", "useEffect", "useContext", "useReducer"],
      answer: 1
    },
    {
      question: "What is the primary benefit of using FastAPI's Pydantic integration?",
      options: ["Automatic UI generation", "Data validation and serialization", "Faster database queries", "Built-in CSS styling"],
      answer: 1
    },
    {
      question: "In PostgreSQL, which command is used to combine rows from two or more tables?",
      options: ["MERGE", "COMBINE", "JOIN", "UNION"],
      answer: 2
    },
    {
      question: "What does JWT stand for?",
      options: ["Java Web Token", "JSON Web Token", "Joined Web Transfer", "JSON Wireless Token"],
      answer: 1
    }
  ];

  useEffect(() => {
    if (step === 'quiz' && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && step === 'quiz') {
      handleNext();
    }
  }, [timeLeft, step]);

  const handleStart = () => {
    setStep('quiz');
    setTimeLeft(30);
  };

  const handleAnswer = (index) => {
    if (index === quizData[currentQuestion].answer) {
      setScore(score + 1);
    }
    handleNext();
  };

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setTimeLeft(30);
    } else {
      setStep('result');
    }
  };

  return (
    <div className="assessment-page">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>Skill Mastery <span style={{ color: 'var(--accent-cyan)' }}>Challenge</span></h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Verify your knowledge and boost your SkillMap proficiency.</p>
      </header>

      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <AnimatePresence mode="wait">
          {step === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              className="card glass"
              style={{ textAlign: 'center', padding: '4rem' }}
            >
              <div style={{ width: '80px', height: '80px', background: 'rgba(80, 227, 194, 0.1)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
                <Brain size={40} color="var(--accent-cyan)" />
              </div>
              <h2 style={{ fontSize: '2.2rem', marginBottom: '1.5rem' }}>Ready for the Assessment?</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                <div style={{ padding: '1rem' }}>
                  <p style={{ fontWeight: 800, fontSize: '1.5rem' }}>10</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Questions</p>
                </div>
                <div style={{ padding: '1rem' }}>
                  <p style={{ fontWeight: 800, fontSize: '1.5rem' }}>30s</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Per Question</p>
                </div>
                <div style={{ padding: '1rem' }}>
                  <p style={{ fontWeight: 800, fontSize: '1.5rem' }}>Master</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Badge Reward</p>
                </div>
              </div>
              <button className="btn btn-primary" onClick={handleStart} style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
                Start Assessment <ChevronRight size={20} />
              </button>
            </motion.div>
          )}

          {step === 'quiz' && (
            <motion.div 
              key="quiz"
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
              className="card glass"
              style={{ padding: '3rem' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                  QUESTION {currentQuestion + 1} OF {quizData.length}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: timeLeft < 10 ? 'var(--accent-pink)' : 'var(--accent-cyan)' }}>
                  <Timer size={20} />
                  <span style={{ fontWeight: 800, fontSize: '1.2rem' }}>{timeLeft}s</span>
                </div>
              </div>

              <h2 style={{ fontSize: '1.8rem', marginBottom: '2.5rem', lineHeight: 1.4 }}>{quizData[currentQuestion].question}</h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {quizData[currentQuestion].options.map((opt, i) => (
                  <motion.button 
                    key={i}
                    whileHover={{ x: 10, background: 'rgba(255,255,255,0.05)' }}
                    onClick={() => handleAnswer(i)}
                    style={{ 
                      textAlign: 'left', 
                      padding: '1.5rem', 
                      background: 'transparent', 
                      border: '1px solid var(--border-color)', 
                      borderRadius: '16px', 
                      color: 'white', 
                      fontSize: '1.1rem',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    {opt}
                    <ChevronRight size={18} color="var(--border-color)" />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'result' && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="card glass"
              style={{ textAlign: 'center', padding: '4rem' }}
            >
              <div style={{ width: '100px', height: '100px', background: 'linear-gradient(45deg, var(--accent-purple), var(--accent-pink))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem', boxShadow: '0 0 30px rgba(121, 40, 202, 0.4)' }}>
                <Trophy size={50} color="white" />
              </div>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Assessment Complete!</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '2.5rem' }}>
                You scored <span style={{ color: 'white', fontWeight: 800 }}>{score} / {quizData.length}</span>. Your React proficiency has been updated.
              </p>
              
              <div style={{ padding: '2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem', marginBottom: '3rem' }}>
                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: 'var(--accent-cyan)', fontWeight: 800, fontSize: '1.5rem' }}>+15%</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Proficiency</p>
                </div>
                <div style={{ width: '1px', height: '40px', background: 'var(--border-color)' }} />
                <div style={{ textAlign: 'center' }}>
                  <p style={{ color: 'var(--accent-purple)', fontWeight: 800, fontSize: '1.5rem' }}>500</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>XP Gained</p>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <button className="btn btn-primary" style={{ padding: '1rem 2rem' }}>Share Results</button>
                <button className="btn" style={{ background: 'var(--bg-accent)', padding: '1rem 2rem' }} onClick={() => setStep('intro')}>Retake</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Assessment;
