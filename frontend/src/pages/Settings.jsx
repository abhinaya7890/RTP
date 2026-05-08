import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Bell, Shield, Palette, Save, Camera, LogOut, Moon, Eye, EyeOff, CheckCircle, AlertCircle, Key } from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({ displayName: 'SkillMap User', email: 'user@example.com', bio: 'Passionate about learning and growing.', location: 'India' });
  const [notifications, setNotifications] = useState({ dailyReminder: true, weeklyReport: true, achievements: true, newSkills: false });
  const [security, setSecurity] = useState({ currentPassword: '', newPassword: '', confirmPassword: '', showPasswords: false });
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState('dark');

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'appearance', name: 'Appearance', icon: Palette },
  ];

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    showToast('Profile updated successfully!');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (security.newPassword !== security.confirmPassword) {
      showToast('Passwords do not match', 'error');
      return;
    }
    setSaving(true);
    await new Promise(r => setTimeout(r, 800));
    setSaving(false);
    setSecurity({ currentPassword: '', newPassword: '', confirmPassword: '', showPasswords: false });
    showToast('Password updated!');
  };

  const toggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const inputStyle = {
    background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-color)',
    padding: '0.9rem 1.2rem', borderRadius: '10px', color: 'white', width: '100%', outline: 'none', fontSize: '1rem', fontFamily: 'inherit'
  };

  return (
    <div>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', top: '2rem', right: '2rem', zIndex: 9999, padding: '1rem 1.5rem', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '0.8rem', background: toast.type === 'error' ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)', border: `1px solid ${toast.type === 'error' ? 'rgba(239,68,68,0.4)' : 'rgba(16,185,129,0.4)'}`, color: toast.type === 'error' ? '#ef4444' : '#10b981' }}
          >
            {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
            {toast.msg}
          </motion.div>
        )}
      </AnimatePresence>

      <header style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Account Settings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage your profile and preferences.</p>
      </header>

      <div style={{ display: 'flex', gap: '2rem' }}>
        {/* Sidebar */}
        <div style={{ width: '220px', display: 'flex', flexDirection: 'column', gap: '0.4rem', flexShrink: 0 }}>
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                style={{ width: '100%', justifyContent: 'flex-start', border: 'none', background: activeTab === tab.id ? 'white' : 'transparent', cursor: 'pointer' }}
              >
                <Icon size={18} />
                {tab.name}
              </button>
            );
          })}

          <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
            <button
              className="nav-item"
              onClick={() => { localStorage.removeItem('token'); window.location.href = '/login'; }}
              style={{ width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', color: '#ef4444' }}
            >
              <LogOut size={18} /> Sign Out
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="card glass" style={{ flex: 1, padding: '2.5rem' }}>
          <AnimatePresence mode="wait">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>Profile Information</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
                  <div style={{ position: 'relative' }}>
                    <div style={{ width: '90px', height: '90px', borderRadius: '50%', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 800 }}>
                      {profile.displayName.charAt(0)}
                    </div>
                    <button style={{ position: 'absolute', bottom: 0, right: 0, width: '28px', height: '28px', borderRadius: '50%', background: 'var(--accent-blue)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Camera size={14} color="white" />
                    </button>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{profile.displayName}</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{profile.email}</p>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Display Name</label>
                    <input style={inputStyle} value={profile.displayName} onChange={e => setProfile(p => ({ ...p, displayName: e.target.value }))} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Location</label>
                    <input style={inputStyle} value={profile.location} onChange={e => setProfile(p => ({ ...p, location: e.target.value }))} placeholder="City, Country" />
                  </div>
                  <div style={{ gridColumn: 'span 2' }}>
                    <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Bio</label>
                    <textarea rows="3" style={{ ...inputStyle, resize: 'vertical' }} value={profile.bio} onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))} />
                  </div>
                </div>

                <button
                  onClick={handleSaveProfile} disabled={saving}
                  style={{ padding: '0.9rem 2rem', background: 'white', color: 'black', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                  <Save size={18} /> {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </motion.div>
            )}

            {/* Notifications Tab */}
            {activeTab === 'notifications' && (
              <motion.div key="notifications" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>Notification Preferences</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  {[
                    { key: 'dailyReminder', label: 'Daily Study Reminder', desc: 'Get reminded to study every day' },
                    { key: 'weeklyReport', label: 'Weekly Progress Report', desc: 'Summary of your week sent every Sunday' },
                    { key: 'achievements', label: 'Achievement Unlocked', desc: 'Notify when you reach a milestone' },
                    { key: 'newSkills', label: 'New Skills Available', desc: 'Get notified when new skills are added' },
                  ].map(item => (
                    <div key={item.key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                      <div>
                        <p style={{ fontWeight: 600 }}>{item.label}</p>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{item.desc}</p>
                      </div>
                      <div
                        onClick={() => toggleNotification(item.key)}
                        style={{ width: '48px', height: '26px', borderRadius: '13px', background: notifications[item.key] ? 'var(--accent-blue)' : 'var(--bg-accent)', position: 'relative', cursor: 'pointer', transition: 'all 0.3s' }}
                      >
                        <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', position: 'absolute', top: '3px', left: notifications[item.key] ? '25px' : '3px', transition: 'all 0.3s' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <motion.div key="security" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>Change Password</h3>
                <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', maxWidth: '420px' }}>
                  {['currentPassword', 'newPassword', 'confirmPassword'].map(field => (
                    <div key={field}>
                      <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
                        {field === 'currentPassword' ? 'Current Password' : field === 'newPassword' ? 'New Password' : 'Confirm New Password'}
                      </label>
                      <div style={{ position: 'relative' }}>
                        <input
                          type={security.showPasswords ? 'text' : 'password'}
                          required
                          value={security[field]}
                          onChange={e => setSecurity(p => ({ ...p, [field]: e.target.value }))}
                          style={{ ...inputStyle, paddingRight: '3rem' }}
                        />
                        <button type="button" onClick={() => setSecurity(p => ({ ...p, showPasswords: !p.showPasswords }))}
                          style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                          {security.showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                      </div>
                    </div>
                  ))}
                  <button type="submit" disabled={saving} style={{ padding: '0.9rem', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <Key size={18} /> {saving ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </motion.div>
            )}

            {/* Appearance Tab */}
            {activeTab === 'appearance' && (
              <motion.div key="appearance" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '2rem' }}>Appearance Settings</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div>
                    <label style={{ fontSize: '0.9rem', fontWeight: 600, display: 'block', marginBottom: '1rem' }}>Color Theme</label>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      {[
                        { id: 'dark', label: 'Dark', bg: '#050505' },
                        { id: 'midnight', label: 'Midnight', bg: '#0a0a1f' },
                        { id: 'forest', label: 'Forest', bg: '#040d0a' },
                      ].map(t => (
                        <div key={t.id} onClick={() => setTheme(t.id)} style={{ cursor: 'pointer', textAlign: 'center' }}>
                          <div style={{ width: '80px', height: '50px', borderRadius: '10px', background: t.bg, border: `2px solid ${theme === t.id ? 'var(--accent-blue)' : 'transparent'}`, marginBottom: '0.5rem' }} />
                          <span style={{ fontSize: '0.85rem', color: theme === t.id ? 'white' : 'var(--text-secondary)' }}>{t.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                    <div>
                      <p style={{ fontWeight: 600 }}>Glassmorphism Effects</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Enable blur/glass effects on cards</p>
                    </div>
                    <div style={{ width: '48px', height: '26px', borderRadius: '13px', background: 'var(--accent-blue)', position: 'relative', cursor: 'pointer' }}>
                      <div style={{ width: '20px', height: '20px', background: 'white', borderRadius: '50%', position: 'absolute', top: '3px', right: '3px' }} />
                    </div>
                  </div>
                  <div style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem' }}>
                      <p style={{ fontWeight: 600 }}>Animation Speed</p>
                      <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>Normal</span>
                    </div>
                    <input type="range" min="0" max="2" step="1" defaultValue="1" style={{ width: '100%', accentColor: 'var(--accent-blue)' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.3rem' }}>
                      <span>Slow</span><span>Normal</span><span>Fast</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Settings;