import React, { useState } from "react";
import API from "../utils/api";
import '../styles/login.css';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");

    try {
      const response = await API.post("/signin", { email, password });

      localStorage.setItem("token", response.data._jwt);

      setSuccessMessage("¡Inicio de sesión exitoso! Token guardado.");

    } catch (err) {

      setError(err.response?.data?.message || "Credenciales inválidas o error de red.");
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleLogin} className="login-card">
        <h2 className="login-title">🔒 Iniciar Sesión</h2>

        <input
          type="email"
          placeholder="Correo Electrónico"
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="login-button">
          Acceder
        </button>

        {successMessage && <p className="login-success">{successMessage}</p>}

        {error && <p className="login-error">{error}</p>}
      </form>
    </div>
  );
};

export default Login;