import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();

  const login = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });

      localStorage.setItem("user", JSON.stringify({
        ...res.data.user,
        token: res.data.token
      }));

      nav("/dashboard");
    } catch (err) {
      const msg = err.response?.data?.msg;

      if (msg === "User not found") {
        alert("User not found ❌ Please register first");
      } else if (msg === "Wrong password") {
        alert("Invalid password ❌");
      } else {
        alert("Login failed");
      }
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="card w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">HR Portal</h1>

        <input className="w-full mb-3 p-2 border rounded"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)}
        />

        <input type="password" className="w-full mb-3 p-2 border rounded"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={login} className="btn btn-primary w-full mb-3">
          Login
        </button>

        <p className="text-gray-500 text-sm">Welcome back 👋</p>

        <p className="text-sm mt-2">
          New user?{" "}
          <Link to="/register" className="text-indigo-600 font-semibold">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}