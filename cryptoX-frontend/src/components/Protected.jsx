// components/Protected.jsx
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Protected({ children, authentication = true }) {
  const navigate = useNavigate();
  const authStatus = useSelector((state) => state.auth.status);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // If user needs to be authenticated but isn't, redirect to /login
    if (authentication && !authStatus) {
      navigate("/login");
    }
    // If user should NOT be authenticated (guest route), but is, redirect to home
    else if (!authentication && authStatus) {
      navigate("/");
    }
    setLoading(false);
  }, [authStatus, authentication, navigate]);

  return loading ? <h1>Loading...</h1> : <>{children}</>;
}
