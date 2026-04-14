import { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "employee"
  });

  const nav = useNavigate();

  const register = async () => {
  try {
    const res = await API.post("/auth/register", form);

    alert("Registered successfully ✅");

    localStorage.setItem("user", JSON.stringify({
      ...res.data.user,
      token: res.data.token
    }));

    setTimeout(() => {
      nav("/dashboard");
    }, 1000);

  } catch (err) {
    alert(err.response?.data?.msg || "User already exists ❌");
  }
};

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="card w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Register</h1>

        <input placeholder="Name"
          onChange={e => setForm({...form, name: e.target.value})}
          className="w-full mb-3 p-2 border rounded"
        />

        <input placeholder="Email"
          onChange={e => setForm({...form, email: e.target.value})}
          className="w-full mb-3 p-2 border rounded"
        />

        <input type="password" placeholder="Password"
          onChange={e => setForm({...form, password: e.target.value})}
          className="w-full mb-3 p-2 border rounded"
        />

        {/* 🔥 ROLE SELECT */}
        <select
          onChange={(e) => setForm({...form, role: e.target.value})}
          className="w-full mb-3 p-2 border rounded"
        >
          <option value="employee">Employee</option>
          <option value="admin">Admin</option>
        </select>

        <button onClick={register} className="btn btn-primary w-full mb-3">
          Register
        </button>

        <p className="text-gray-500 text-sm">Create your account 🚀</p>

        <p className="text-sm mt-2">
          Already have an account?{" "}
          <Link to="/" className="text-indigo-600 font-semibold">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}