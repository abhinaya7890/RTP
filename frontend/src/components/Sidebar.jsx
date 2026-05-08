import React from 'react';
import { Link, useLocation, useHistory } from 'react-router-dom';
import { 
  Home as HomeIcon, 
  Map, 
  BarChart2, 
  Compass, 
  PlusCircle, 
  History, 
  Settings as SettingsIcon,
  LogOut,
  Sparkles,
  Brain
} from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();
  const history = useHistory();
  
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: HomeIcon },
    { name: 'Skill Map', path: '/skill-map', icon: Map },
    { name: 'Explorer', path: '/explorer', icon: Compass },
    { name: 'Path Finder', path: '/path-finder', icon: Sparkles },
    { name: 'Assessment', path: '/assessment', icon: Brain },
    { name: 'Analytics', path: '/analytics', icon: BarChart2 },
    { name: 'Log Progress', path: '/log-progress', icon: History },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    history.push('/login');
  };

  return (
    <div className="sidebar">
      <div className="logo" style={{ fontSize: '1.8rem', fontWeight: 900, color: 'white', display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '4rem' }}>
        <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Map color="black" size={24} />
        </div>
        SkillMap
      </div>

      <nav className="nav-links">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link 
              key={item.name} 
              to={item.path} 
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={22} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto' }}>
        <Link to="/settings" className="nav-item" style={{ textDecoration: 'none' }}>
          <SettingsIcon size={22} /> Settings
        </Link>
        <button 
          onClick={handleLogout}
          className="nav-item" 
          style={{ width: '100%', border: 'none', background: 'transparent', cursor: 'pointer', color: '#ff4d4d', textAlign: 'left' }}
        >
          <LogOut size={22} /> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

