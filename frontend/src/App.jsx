import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddEntry from "./pages/AddEntry";
import Recommendations from "./pages/Recommendations";
import Profile from "./pages/Profile";
import History from "./pages/History";
import Resources from "./pages/Resources";
import FocusMode from "./pages/FocusMode";
import Landing from "./pages/Landing";
import Navbar from "./components/Navbar";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("deviceId");
    setUser(null);
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error("Failed to parse user data", e);
        handleLogout();
      }
    }
    setLoading(false);

    // Global axios interceptor: auto-logout on 401 Invalid Token
    const interceptor = axios.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          const msg = error.response?.data?.message || "";
          if (msg.includes("Invalid token") || msg.includes("Auth failed")) {
            console.warn("Token invalid or expired. Logging out.");
            handleLogout();
            window.location.href = "/login";
          }
        }
        return Promise.reject(error);
      }
    );

    return () => axios.interceptors.response.eject(interceptor);
  }, []);

  const ProtectedRoute = ({ children }) => {
    if (loading) return <div className="flex-center" style={{ height: "100vh" }}>Loading...</div>;
    if (!user) return <Navigate to="/login" />;
    return children;
  };

  return (
    <Router>
      <div className="app-container">
        {user && <Navbar user={user} setUser={setUser} onLogout={handleLogout} />}
        <Routes>
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard user={user} /></ProtectedRoute>} />
          <Route path="/add-entry" element={<ProtectedRoute><AddEntry /></ProtectedRoute>} />
          <Route path="/recommendations" element={<ProtectedRoute><Recommendations /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile user={user} /></ProtectedRoute>} />
          <Route path="/history" element={<ProtectedRoute><History /></ProtectedRoute>} />
          <Route path="/resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
          <Route path="/focus" element={<ProtectedRoute><FocusMode /></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
