import { Navigate } from "react-router-dom";
import { isAdminAuthenticated } from "../../services/api";

const ProtectedRoute = ({ children }) => {
  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

export default ProtectedRoute;