import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await fetch("http://127.0.0.1:8000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
          password_confirmation: form.confirm,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Gagal daftar");
      setMsg("Berhasil daftar! Silakan login.");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <main className="container py-5" style={{ maxWidth: 400 }}>
      <h2 className="mb-3 text-center">Daftar Akun</h2>
      <form onSubmit={submit} className="d-grid gap-2">
        <input
          className="form-control"
          placeholder="Nama Lengkap"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          className="form-control"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="form-control"
          placeholder="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <input
          className="form-control"
          placeholder="Konfirmasi Password"
          type="password"
          value={form.confirm}
          onChange={(e) => setForm({ ...form, confirm: e.target.value })}
        />
        <button className="btn btn-success">Daftar</button>
      </form>
      {msg && <p className="text-center mt-3 text-primary">{msg}</p>}
      <p className="text-center mt-3">
        Sudah punya akun? <Link to="/login">Login</Link>
      </p>
    </main>
  );
}
