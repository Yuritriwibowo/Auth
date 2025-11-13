import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { setToken } from "./api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login gagal");
      const token = data?.data?.token;
      if (!token) throw new Error("Token tidak ditemukan");
      setToken(token);
      navigate("/products");
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <main className="container py-5" style={{ maxWidth: 400 }}>
      <h2 className="mb-3 text-center">Login</h2>
      <form onSubmit={submit} className="d-grid gap-2">
        <input
          className="form-control"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="form-control"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn btn-primary">Login</button>
      </form>
      {msg && <p className="text-danger text-center mt-3">{msg}</p>}
      <p className="text-center mt-3">
        Belum punya akun? <Link to="/register">Daftar</Link>
      </p>
    </main>
  );
}
