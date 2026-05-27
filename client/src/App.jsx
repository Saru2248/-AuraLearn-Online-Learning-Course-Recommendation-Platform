import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { api } from './services/api';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CourseList from './pages/CourseList';
import CourseDetail from './pages/CourseDetail';
import EnrolledCourses from './pages/EnrolledCourses';
import ProgressTracking from './pages/ProgressTracking';

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check auth status on load
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const response = await api.auth.getMe();
        if (response.success) {
          setUser(response.data || response); // support raw user or wrapped data
        }
      } catch (error) {
        console.error('Session expired or invalid:', error);
        localStorage.removeItem('token');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const handleUserUpdate = (updatedUserData) => {
    setUser(updatedUserData);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', width: '100vw', alignItems: 'center', justifyContent: 'center', background: '#0a0e1a', color: '#94a3b8' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'sans-serif', fontWeight: '400', letterSpacing: '0.05em' }}>AuraLearn</h2>
          <p style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>Securing sandbox context...</p>
        </div>
      </div>
    );
  }

  // Route Guard wrapper
  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar user={user} onLogout={handleLogout} />
        
        <Routes>
          {/* Public or Redirect depending on auth */}
          <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <Navigate to="/courses" replace />} />
          
          {/* Auth Routes */}
          <Route path="/login" element={!user ? <Login onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/dashboard" replace />} />
          <Route path="/register" element={!user ? <Register onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/dashboard" replace />} />
          
          {/* Protected Main Pages */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard user={user} onUserUpdate={handleUserUpdate} />
            </ProtectedRoute>
          } />
          
          <Route path="/enrolled" element={
            <ProtectedRoute>
              <EnrolledCourses />
            </ProtectedRoute>
          } />

          <Route path="/courses/:id/classroom" element={
            <ProtectedRoute>
              <ProgressTracking user={user} />
            </ProtectedRoute>
          } />

          {/* Public Course Catalog & Details */}
          <Route path="/courses" element={<CourseList />} />
          <Route path="/courses/:id" element={<CourseDetail user={user} />} />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
