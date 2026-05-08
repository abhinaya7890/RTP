import React from 'react';
import Sidebar from './Sidebar';
import AIAssistant from './AIAssistant';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div className="app-container">
      {!isAuthPage && <Sidebar />}
      <main 
        className="main-content" 
        style={{ 
          marginLeft: isAuthPage ? '0' : '280px', 
          width: isAuthPage ? '100%' : 'calc(100% - 280px)',
          padding: isAuthPage ? '0' : '4rem 5rem'
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      {!isAuthPage && <AIAssistant />}
    </div>
  );
};

export default Layout;

