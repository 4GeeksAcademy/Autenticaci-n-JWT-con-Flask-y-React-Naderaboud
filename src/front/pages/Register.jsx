import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { signup } from "../Services/ApiServices";

export default function Register() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if(!form.email || !form.password){
        alert("All fields are required")
        return
    }
    signup(form)

  };

  return (
    <div className="card shadow p-4 rounded-3" style={{ maxWidth: "400px", margin: "auto" }}>
      <h3 className="text-center mb-3">Registro de Usuario</h3>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            name="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
            placeholder="ejemplo@correo.com"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            name="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
            placeholder="Tu contraseña"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Registrarse
        </button>
      </form>

      {message && (
        <div className="alert alert-info text-center mt-3">{message}</div>
      )}
    </div>
  );
}