import { useAuth0 } from "@auth0/auth0-react";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Protected = ({ children }) => {
  const { user, isAuthenticated, isLoading } = useAuth0();

  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoading && !isAuthenticated && !user) {
      navigate("/signup");
    }
  }, [isAuthenticated, user, isLoading, navigate]);

  // Loading Screen
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFF9F0]">
        <h1 className="text-3xl font-bold text-slate-700">Loading...</h1>
      </div>
    );
  }

  // Prevent page flash before redirect
  if (!isAuthenticated) {
    return null;
  }

  return children;
};

export default Protected;
