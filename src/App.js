import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import NavBar from './components/navbar/NavBar';
import LoginPage from './pages/authentication/Login';
import SignupPage from './pages/authentication/Signup';
import { connect } from 'react-redux';
import rolesConfig from './config/roles';
import * as allRoutes from './components/routes/index';

const { Header, Content } = Layout;

const PrivateRoute = ({ children, role, route }) => {
  const allowed = rolesConfig[role]?.routes.some(r => r.url === route.url);
  return allowed ? children : <Navigate to="/login" />;
};

const App = ({ user }) => {
  const role = user.role || 'guest';
  const availableRoutes = rolesConfig[role]?.routes || [];

  return (
    <div className="App">
      <Layout>
        <Header style={{ height: 'max-content', lineHeight: '0' }}>
          <NavBar />
        </Header>
        <Content style={{ height: '95vh' }}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            {availableRoutes.map(route => {
              const Component = allRoutes[route.component];
              return (
                <Route
                  key={route.url}
                  path={route.url}
                  element={
                    <PrivateRoute role={role} route={route}>
                      <Component />
                    </PrivateRoute>
                  }
                />
              );
            })}
            <Route path="*" element={<Navigate to="/login" />} />
          </Routes>
        </Content>
      </Layout>
    </div>
  );
};

const mapStateToProps = (state) => ({
  user: state.user,
});

export default connect(mapStateToProps)(App);
