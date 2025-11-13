import { useEffect, useState } from "react";
import { apiFetch, clearToken } from "./api";
import { useNavigate } from "react-router-dom";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });
  const [editForm, setEditForm] = useState({ id: null, name: "", price: "", stock: "" });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const navigate = useNavigate();

  // ✅ Fungsi toast (notifikasi bootstrap)
  const showToast = (msg, success = true) => {
    const toastEl = document.getElementById("toast");
    const toastMsg = document.getElementById("toastMessage");
    toastEl.classList.remove("text-bg-success", "text-bg-danger");
    toastEl.classList.add(success ? "text-bg-success" : "text-bg-danger");
    toastMsg.innerText = msg;
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  };

  // 🚀 Ambil data produk dari API Laravel
  const load = async () => {
    try {
      setLoading(true);
      const data = await apiFetch("/products");
      setProducts(data);
      setLoading(false);
    } catch (err) {
      console.error("Load products error:", err);
      setLoading(false);
      setErrorMsg("Gagal memuat data produk.");
      navigate("/login"); // kalau token invalid, kembali ke login
    }
  };

  useEffect(() => {
    load();
  }, []);

  // ➕ Tambah produk baru
  const create = async (e) => {
    e.preventDefault();
    try {
      await apiFetch("/products", {
        method: "POST",
        body: JSON.stringify(form),
      });
      setForm({ name: "", price: "", stock: "" });
      await load();
      showToast("Produk berhasil ditambahkan!");
    } catch {
      showToast("Gagal menambah produk", false);
    }
  };

  // ✏️ Buka modal edit
  const openEdit = (p) => {
    setEditForm({ id: p.id, name: p.name, price: p.price, stock: p.stock });
    const modal = new bootstrap.Modal(document.getElementById("editModal"));
    modal.show();
  };

  // 💾 Simpan hasil edit
  const update = async (e) => {
    e.preventDefault();
    try {
      await apiFetch(`/products/${editForm.id}`, {
        method: "PUT",
        body: JSON.stringify(editForm),
      });
      await load();
      const modal = bootstrap.Modal.getInstance(document.getElementById("editModal"));
      modal.hide();
      showToast("Produk berhasil diperbarui!");
    } catch {
      showToast("Gagal memperbarui produk", false);
    }
  };

  // ❌ Hapus produk
  const remove = async (id) => {
    if (!window.confirm("Yakin ingin hapus produk ini?")) return;
    try {
      await apiFetch(`/products/${id}`, { method: "DELETE" });
      await load();
      showToast("Produk berhasil dihapus!");
    } catch {
      showToast("Gagal menghapus produk", false);
    }
  };

  // 🚪 Logout
  const logout = () => {
    clearToken();
    navigate("/login");
  };

  return (
    <div className="bg-light min-vh-100">
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">Pemograman Lanjut</span>
          <button onClick={logout} className="btn btn-outline-light btn-sm">
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-5">
        {/* Form Tambah Produk */}
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0">
            <h5 className="fw-semibold text-secondary mb-0">Tambah Produk</h5>
          </div>
          <div className="card-body">
            <form onSubmit={create} className="row g-3">
              <div className="col-md-4">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nama Barang"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Harga"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  type="number"
                  className="form-control"
                  placeholder="Stok"
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-2 d-grid">
                <button className="btn btn-primary">Tambah</button>
              </div>
            </form>
          </div>
        </div>

        {/* Tabel Produk */}
        <div className="card border-0 shadow-sm">
          <div className="card-header bg-white border-0">
            <h5 className="fw-semibold text-secondary mb-0">Daftar Produk</h5>
          </div>
          <div className="card-body p-0">
            {loading ? (
              <div className="text-center py-4">Memuat data...</div>
            ) : errorMsg ? (
              <div className="text-danger text-center py-4">{errorMsg}</div>
            ) : products.length === 0 ? (
              <div className="text-center py-4">Belum ada produk.</div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light">
                    <tr className="text-center">
                      <th>No</th>
                      <th>Nama Barang</th>
                      <th>Harga</th>
                      <th>Stok</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p, i) => (
                      <tr key={p.id}>
                        <td className="text-center">{i + 1}</td>
                        <td>{p.name}</td>
                        <td>Rp{Number(p.price).toLocaleString("id-ID")}</td>
                        <td>{p.stock}</td>
                        <td className="text-center">
                          <button
                            onClick={() => openEdit(p)}
                            className="btn btn-sm btn-warning me-2"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => remove(p.id)}
                            className="btn btn-sm btn-danger"
                          >
                            Hapus
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Edit Produk */}
      <div className="modal fade" id="editModal" tabIndex="-1">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <form onSubmit={update}>
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">Edit Produk</h5>
                <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Nama Barang</label>
                  <input
                    type="text"
                    className="form-control"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Harga</label>
                  <input
                    type="number"
                    className="form-control"
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({ ...editForm, price: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Stok</label>
                  <input
                    type="number"
                    className="form-control"
                    value={editForm.stock}
                    onChange={(e) =>
                      setEditForm({ ...editForm, stock: e.target.value })
                    }
                    required
                  />
                </div>
              </div>
              <div className="modal-footer bg-light">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Batal
                </button>
                <button className="btn btn-primary">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
