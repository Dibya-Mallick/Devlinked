import React from "react";
import { Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import Profile from './pages/Profile';
import ChatHome from './pages/ChatHome';
import TaskHistory from "./pages/TaskHistory";
import JobPortal from "./pages/JobPortal";
import Games from "./pages/Games";

const App = () => {
  let user = null;
  try {
    const userData = localStorage.getItem('user');
    if (userData) {
      user = JSON.parse(userData);
    }
  } catch (error) {
    console.error('Error parsing user data:', error);
    localStorage.removeItem('user'); // Clear invalid data
  }

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/home" replace /> : <Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route 
        path="/home" 
        element={user ? <Home /> : <Navigate to="/login" replace />} 
      />
      <Route
        path="/profile"
        element={
          user && user.role === 'freelancer' ? (
            <Profile />
          ) : user ? (
            <Navigate to="/home" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      <Route
        path="/chat"
        element={user ? <ChatHome /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/job-portal"
        element={user ? <JobPortal /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/task-history"
        element={user ? <TaskHistory /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/games"
        element={user ? <Games /> : <Navigate to="/login" replace />}
      />
      {/* Fallback route for any unmatched paths */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
