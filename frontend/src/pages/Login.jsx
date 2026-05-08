import React, { useState, useContext } from 'react';
import { useHistory, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, ShieldCheck, Globe } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const history = useHistory();
  const { setIsLoggedIn, setUser } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { auth } = await import('../firebase');
      const { signInWithEmailAndPassword } = await import('firebase/auth');
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const token = await userCredential.user.getIdToken();
      const userData = {
        uid: userCredential.user.uid,
        email: userCredential.user.email,
        displayName: userCredential.user.displayName || userCredential.user.email.split('@')[0],
      };
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setIsLoggedIn(true);
      history.push('/');
    } catch (err) {
      setError(err.message || 'Failed to sign in. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      const { auth, googleProvider } = await import('../firebase');
      const { signInWithPopup } = await import('firebase/auth');
      const result = await signInWithPopup(auth, googleProvider);
      const token = await result.user.getIdToken();
      const userData = {
        uid: result.user.uid,
        email: result.user.email,
        displayName: result.user.displayName || result.user.email.split('@')[0],
      };
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
      setIsLoggedIn(true);
      history.push('/');
    } catch (err) {
      setError(err.message || 'Failed to sign in with Google.');
    } finally {
      setLoading(false);
    }
  };

  // Quick dev bypass - remove after setting up Firebase
  const handleDevLogin = () => {
    const userData = {
      uid: 'dev-user',
      email: 'dev@example.com',
      displayName: 'Dev User',
    };
    localStorage.setItem('token', 'dev-mode-token');
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
    setIsLoggedIn(true);
    history.push('/');
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      background: 'radial-gradient(circle at top right, rgba(29, 78, 216, 0.15), transparent 60%), radial-gradient(circle at bottom left, rgba(124, 58, 237, 0.15), transparent 60%)'
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="card glass" 
        style={{ 
          width: '100%', 
          maxWidth: '420px', 
          padding: '3rem',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            style={{ 
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)', 
              width: '64px', 
              height: '64px', 
              borderRadius: '16px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              margin: '0 auto 1.5rem',
              boxShadow: '0 10px 20px -5px rgba(59, 130, 246, 0.5)'
            }}
          >
            <ShieldCheck color="white" size={32} />
          </motion.div>
          <h2 style={{ 
            fontSize: '2.2rem', 
            fontWeight: 800, 
            letterSpacing: '-0.025em', 
            background: 'linear-gradient(to right, #fff, #94a3b8)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}>
            Welcome Back
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', fontSize: '1rem' }}>
            Enter your credentials to continue
          </p>
        </div>

        {error && (
          <div style={{ 
            background: 'rgba(239, 68, 68, 0.1)', 
            border: '1px solid rgba(239, 68, 68, 0.2)', 
            color: '#ef4444', 
            padding: '0.8rem', 
            borderRadius: '12px', 
            marginBottom: '1.5rem',
            fontSize: '0.9rem',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', marginLeft: '4px' }}>Email Address</label>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '0 1.2rem',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <Mail size={20} color="var(--text-secondary)" />
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                style={{ background: 'transparent', border: 'none', color: 'white', padding: '1rem', width: '100%', outline: 'none', fontSize: '1rem' }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-secondary)', marginLeft: '4px' }}>Password</label>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              padding: '0 1.2rem',
              background: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <Lock size={20} color="var(--text-secondary)" />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                style={{ background: 'transparent', border: 'none', color: 'white', padding: '1rem', width: '100%', outline: 'none', fontSize: '1rem' }}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{ 
              padding: '1rem', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.8rem', 
              background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '14px',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
              boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)'
            }}
          >
            {loading ? 'Signing in...' : 'Sign In'} <LogIn size={20} />
          </button>
        </form>

        <div style={{ display: 'flex', alignItems: 'center', margin: '2rem 0', gap: '1rem' }}>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }}></div>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'rgba(255, 255, 255, 0.1)' }}></div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <button 
            onClick={handleGoogleLogin}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.8rem', 
              padding: '0.8rem', 
              borderRadius: '14px', 
              background: 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid rgba(255, 255, 255, 0.1)',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 600,
              transition: 'all 0.3s ease'
            }}
          >
            <Globe size={20} /> Continue with Google
          </button>

          <button 
            onClick={handleDevLogin}
            style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '0.8rem', 
              padding: '0.8rem', 
              borderRadius: '14px', 
              background: 'rgba(80, 227, 194, 0.1)', 
              border: '1px solid rgba(80, 227, 194, 0.2)',
              color: 'rgba(80, 227, 194, 0.9)',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem'
            }}
          >
            Dev Mode (Skip Login)
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2.5rem', fontSize: '0.95rem' }}>
          <span style={{ color: 'var(--text-secondary)' }}>New to SkillMap? </span>
          <Link to="/register" style={{ color: '#60a5fa', fontWeight: 600 }}>Create account</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;