import {Navigate} from "react-router-dom";

const ProtectedRoute = ({children}) => {
  // Placeholder for auth logic
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
