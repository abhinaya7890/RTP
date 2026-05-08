import React, { useContext } from 'react';
import { Link, useHistory } from 'react-router-dom';
import { LogOut, LogIn } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { isLoggedIn, logout } = useContext(AuthContext);
  const history = useHistory();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          SkillMap
        </Link>
        
        <div className="navbar-buttons">
          {isLoggedIn ? (
            <button 
              className="navbar-logout-btn"
              onClick={logout}
            >
              <LogOut size={18} />
              Logout
            </button>
          ) : (
            <>
              <button 
                className="navbar-login-btn"
                onClick={() => history.push('/login')}
              >
                <LogIn size={18} />
                Login
              </button>
              <button 
                className="navbar-register-btn"
                onClick={() => history.push('/register')}
              >
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;