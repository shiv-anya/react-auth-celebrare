import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect } from "react";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/dashboard");
    }
  });

  return (
    <div className="h-screen flex items-center justify-center">
      <button onClick={login} className="px-6 py-3 bg-black text-white rounded">
        Login with Google
      </button>
    </div>
  );
}
