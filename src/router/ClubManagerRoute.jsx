import React from "react";
import useRole from "../hooks/useRole";
import LoadingSpinner from "../pages/Home/Shared/LodingSpinner";
import { Navigate } from "react-router";

const ClubManagerRoute = ({ children }) => {
  const [role, isRoleLoading] = useRole();

  if (isRoleLoading) return <LoadingSpinner />;
  if (role === "club manager ") return children;
  return <Navigate to="/" replace="true" />;
};

export default ClubManagerRoute;
