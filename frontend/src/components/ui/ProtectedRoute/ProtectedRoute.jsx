import { Navigate } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';

function ProtectedRoute({ children, role }) {
  const { user, isLoggedIn, loading } = useAuth();

  // Show nothing while checking auth state
  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', padding: '80px 0' }}>
        <div className="btn__spinner" style={{ width: 32, height: 32, borderWidth: 3 }}></div>
      </div>
    );
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  // If a role is required, check it
  if (role && user?.role !== role && user?.role !== 'admin') {
    // Redirect to home if they don't have the right role
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
