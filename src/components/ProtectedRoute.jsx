import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    return <Navigate to="/" />;
  }

  if (Date.now() > user.expiry) {
    localStorage.removeItem("user");
    return <Navigate to="/" />;
  }

  return children;
}