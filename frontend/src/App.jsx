import React from 'react';
import { BrowserRouter as Router, Route, Switch, Redirect } from 'react-router-dom';
import Home from './pages/Home';
import AddSkill from './pages/AddSkill';
import LogProgress from './pages/LogProgress';
import SkillMap from './pages/SkillMap';
import Analytics from './pages/Analytics';
import Explorer from './pages/Explorer';
import Login from './pages/Login';
import Register from './pages/Register';
import Settings from './pages/Settings';
import PathFinder from './pages/PathFinder';
import Assessment from './pages/Assessment';
import Layout from './components/Layout';

const ProtectedRoute = ({ component: Component, ...rest }) => {
  const isAuthenticated = !!localStorage.getItem('token');
  return (
    <Route
      {...rest}
      render={(props) =>
        isAuthenticated ? (
          <Component {...props} />
        ) : (
          <Redirect to="/login" />
        )
      }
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
          
          <ProtectedRoute path="/" exact component={Home} />
          <ProtectedRoute path="/add-skill" component={AddSkill} />
          <ProtectedRoute path="/log-progress" component={LogProgress} />
          <ProtectedRoute path="/skill-map" component={SkillMap} />
          <ProtectedRoute path="/analytics" component={Analytics} />
          <ProtectedRoute path="/explorer" component={Explorer} />
          <ProtectedRoute path="/path-finder" component={PathFinder} />
          <ProtectedRoute path="/assessment" component={Assessment} />
          <ProtectedRoute path="/settings" component={Settings} />
          
          <Redirect to="/" />
        </Switch>
      </Layout>
    </Router>
  );
};

export default App;