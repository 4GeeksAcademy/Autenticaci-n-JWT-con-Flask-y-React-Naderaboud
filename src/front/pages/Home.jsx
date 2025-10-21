import React from "react";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container mt-5" style={{ maxWidth: "400px" }}>
      <div className="text-center mb-4">
        <h2>Bienvenido</h2>
        <p>Selecciona una opción:</p>
      </div>

      <div className="d-flex flex-column gap-3">
        <button
          className="btn btn-primary"
          onClick={() => navigate("/signup")}
        >
          Registrarse
        </button>

        <button
          className="btn btn-secondary"
          onClick={() => navigate("/login")}
        >
          Iniciar sesión
        </button>
      </div>
    </div>
  );
};