import { Navigate } from 'react-router-dom';
import { setAuth } from '../api';

export default function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  
  // Set the auth token for API calls
  setAuth(token);
  
  return children;
}
