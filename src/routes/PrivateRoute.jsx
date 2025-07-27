// import { Navigate } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth'; // Custom hook for auth

// const PrivateRoute = ({ children }) => {
//   const { user } = useAuth(); // Get user data

//   if (!user) {
//     return <Navigate to="/login" replace />; // Redirect to login if no user
//   }

//   return children; // Allow access to the route if the user is logged in
// };

// export default PrivateRoute;
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const PrivateRoute = ({ children }) => {
  const { token } = useAuth(); // Get the JWT token from AuthContext

  if (!token) {
    return <Navigate to="/login" replace />; // Redirect to login if token is not available
  }

  return children; // If token is available, allow access to the route
};

export default PrivateRoute;
