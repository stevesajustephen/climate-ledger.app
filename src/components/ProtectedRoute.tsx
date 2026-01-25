import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { useUserInfo } from "../hooks/useUserInfo";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRole?: "retailer" | "partner";
}

export default function ProtectedRoute({
  children,
  allowedRole,
}: ProtectedRouteProps) {
  const auth = useAuth();
  const { role } = useUserInfo();

  if (!auth.isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (allowedRole && role !== allowedRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}
