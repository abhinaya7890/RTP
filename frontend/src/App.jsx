import React, { useContext } from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Home from './pages/Home';
import AddSkill from './pages/AddSkill';
import LogProgress from './pages/LogProgress';
import SkillMap from './pages/SkillMap';
import Analytics from './pages/Analytics';
import Login from './pages/Login';
import Register from './pages/Register';
import Settings from './pages/Settings';
import CareerExplorer from './pages/CareerExplorer';
import Onboarding from './pages/Onboarding';
import Layout from './components/Layout';
import { AuthContext } from './context/AuthContext';

const ProtectedRoute = ({ component: Component, ...rest }) => {
  const isAuthenticated = !!localStorage.getItem('token');
  const { user, setupComplete } = useContext(AuthContext);

  return (
    <Route
      {...rest}
      render={(props) => {
        if (!isAuthenticated) {
          return <Redirect to="/login" />;
        }

        if (rest.path === '/' && user && !setupComplete) {
          return <Redirect to="/setup" />;
        }

        return <Component {...props} />;
      }}
    />
  );
};

const App = () => {
  return (
    <Router>
      <Layout>
        <Switch>
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          
          <ProtectedRoute path="/setup" component={Onboarding} />
          <ProtectedRoute path="/" exact component={Home} />
          <ProtectedRoute path="/add-skill" component={AddSkill} />
          <ProtectedRoute path="/log-progress" component={LogProgress} />
          <ProtectedRoute path="/skill-map" component={SkillMap} />
          <ProtectedRoute path="/analytics" component={Analytics} />
          <ProtectedRoute path="/explorer" component={CareerExplorer} />
          <ProtectedRoute path="/path-finder" component={CareerExplorer} />
          <ProtectedRoute path="/career-explorer" component={CareerExplorer} />
          <ProtectedRoute path="/settings" component={Settings} />
          
          <Redirect to="/" />
        </Switch>
      </Layout>
    </Router>
  );
};

export default App;
