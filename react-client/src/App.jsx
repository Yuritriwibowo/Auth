import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import ProductList from "./ProductList";
import { getToken } from "./api";

export default function App() {
  const isLoggedIn = !!getToken();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={isLoggedIn ? "/products" : "/login"} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/products"
          element={isLoggedIn ? <ProductList /> : <Navigate to="/login" />}
        />
      </Routes>
    </BrowserRouter>
  );
}
