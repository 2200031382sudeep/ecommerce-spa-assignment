import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../state/auth.jsx";

export default function Signup() {
  const nav = useNavigate();
  const { login, API_BASE } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    try {
      const { data } = await axios.post(`${API_BASE}/api/auth/signup`, { name, email, password });
      login(data.token, data.user);
      nav("/items");
    } catch (e) {
      setErr(e.response?.data?.error || "Signup failed");
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-2xl font-semibold mb-4">Create your account</h1>
        {err && <p className="text-red-600 mb-2">{err}</p>}
        <form onSubmit={onSubmit} className="space-y-3">
          <input className="input" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} required />
          <input className="input" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input className="input" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
          <button className="btn btn-primary w-full">Create account</button>
        </form>
        <p className="text-sm text-gray-600 mt-3">Already have an account? <Link to="/login" className="text-blue-600 underline">Login</Link></p>
      </div>
    </div>
  );
}
