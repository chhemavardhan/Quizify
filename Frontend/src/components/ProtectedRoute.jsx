import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

// Only logged in users can open these pages. adminOnly also checks the role.
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, initializing } = useAuth();
  const location = useLocation();

  if (initializing) return <Loader fullPage text="Loading..." />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (adminOnly && user.role !== 'admin') return <Navigate to="/dashboard" replace />;

  return children;
};

export default ProtectedRoute;
