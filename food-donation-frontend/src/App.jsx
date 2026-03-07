import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Auth from './pages/Auth'; // <-- Add this import
import RestaurantDashboard from './pages/RestaurantDashboard';
import NgoDashboard from './pages/NgoDashboard';
import Home from './pages/Home';
import AdminPanel from './pages/AdminPanel';
// Temporary Placeholders

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Replace the placeholder with our real Auth component */}
            <Route path="/login" element={<Auth />} />

            <Route path="/restaurant/*" element={<ProtectedRoute allowedRoles={['RESTAURANT']}><RestaurantDashboard /></ProtectedRoute>} />
            <Route path="/ngo/*" element={<ProtectedRoute allowedRoles={['NGO']}><NgoDashboard /></ProtectedRoute>} />
            <Route path="/admin/*" element={<ProtectedRoute allowedRoles={['ADMIN']}><AdminPanel /></ProtectedRoute>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;