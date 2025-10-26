import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/auth-context";
import * as ROUTES from "../constants/routes";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to={ROUTES.SIGN_IN} replace />;
  }

  return children;
}
