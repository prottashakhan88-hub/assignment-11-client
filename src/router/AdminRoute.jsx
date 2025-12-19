import { Navigate } from "react-router";
import useRole from "../hooks/useRole";
import LoadingSpinner from "../pages/Home/Shared/LodingSpinner";

const AdminRoute = ({ children }) => {
  const [role, isRoleLoading] = useRole();

  if (isRoleLoading) return <LoadingSpinner />;
  if (role === "admin") return children;
  return <Navigate to="/" replace="true" />;
};

export default AdminRoute;
