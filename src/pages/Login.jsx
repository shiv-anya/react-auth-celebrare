import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { app } from "../firebase";
import { useEffect } from "react";

export default function Login() {
  const navigate = useNavigate();
  const auth = getAuth(app);
  const provider = new GoogleAuthProvider();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      navigate("/dashboard");
    }
  });

  const loginHandler = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      const userData = {
        name: user.displayName,
        email: user.email,
        expiry: Date.now() + 24 * 60 * 60 * 1000,
      };

      localStorage.setItem("user", JSON.stringify(userData));
      navigate("/dashboard");
    } catch (error) {
      console.error("Login failed:", error.message);
      alert("Authentication failed. Please try again.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <button
        onClick={loginHandler}
        className="px-6 py-3 bg-black text-white rounded"
      >
        Login with Google
      </button>
    </div>
  );
}
