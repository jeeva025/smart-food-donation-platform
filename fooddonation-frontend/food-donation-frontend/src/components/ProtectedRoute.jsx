import { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);

  // If not logged in, send to login page
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // If logged in but wrong role, send to their respective dashboard
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    if (user.role === 'RESTAURANT') return <Navigate to="/restaurant" replace />;
    if (user.role === 'NGO') return <Navigate to="/ngo" replace />;
    if (user.role === 'ADMIN') return <Navigate to="/admin" replace />;
    return <Navigate to="/" replace />;
  }

  // If authorized, render the requested component
  return children;
};

export default ProtectedRoute;