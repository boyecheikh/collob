
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import React, { ReactNode } from 'react';

type Props = { children: ReactNode };

const ProtectedRoute: React.FC<Props> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return <div>Chargement...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;
