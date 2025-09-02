import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Login from './components/Login';
import TechnicianDashboard from './components/TechnicianDashboard';
import DentistDashboard from './components/DentistDashboard';
import Header from './components/Header';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token && role) {
      setUser({ token, role });
    }
    setLoading(false);
  }, []);

  const handleLogin = (token, role) => {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    setUser({ token, role });
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setUser(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        {user && <Header onLogout={handleLogout} userRole={user.role} />}
        <Routes>
          <Route
            path="/"
            element={user ? <Navigate to={user.role === 'Technician' ? '/technician' : '/dentist'} /> : <Login onLogin={handleLogin} />}
          />
          <Route
            path="/technician"
            element={user && user.role === 'Technician' ? <TechnicianDashboard token={user.token} /> : <Navigate to="/" />}
          />
          <Route
            path="/dentist"
            element={user && user.role === 'Dentist' ? <DentistDashboard token={user.token} /> : <Navigate to="/" />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
