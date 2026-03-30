import { Navigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';

// Wraps a route and redirects to /login if not authenticated
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;
