"use client"; // Obligatorio para usar estados y formularios en Next.js

import React, { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation'; // Para la redirección

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter(); // Inicializamos el router

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Llamada a tu servidor Node.js en el puerto 3001
      const response = await axios.post('http://localhost:3001/login', {
        username,
        password
      });

      if (response.data.token) {
        // 1. Guardamos el token para que el Dashboard lo valide
        localStorage.setItem('token', response.data.token);
        
        // 2. Redirigimos al dashboard automáticamente
        router.push('/dashboard'); 
      }
    } catch (err) {
      // Si el backend responde con error (401, 500, etc.)
      setError(err.response?.data?.message || 'Error al conectar con el servidor');
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Control de Asistencia</h2>
        
        <div className="input-group">
          <label htmlFor="username">Usuario (Cédula)</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Ingresa tu cédula"
            required
          />
        </div>

        <div className="input-group">
          <label htmlFor="password">Contraseña</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="login-button">
          Entrar al Sistema
        </button>
      </form>

      <style jsx>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh; /* Cambiado a vh para centrarlo en toda la pantalla */
          background-color: #f0f2f5;
        }
        .login-form {
          background: white;
          padding: 2.5rem;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 400px;
        }
        h2 { text-align: center; color: #1a1a1a; margin-bottom: 2rem; font-family: sans-serif; }
        .input-group { margin-bottom: 1.2rem; }
        label { display: block; margin-bottom: 0.5rem; color: #555; font-weight: 500; }
        input {
          width: 100%;
          padding: 0.9rem;
          border: 1px solid #ccd0d5;
          border-radius: 6px;
          box-sizing: border-box;
          font-size: 1rem;
        }
        input:focus { outline-color: #0070f3; border-color: #0070f3; }
        .login-button {
          width: 100%;
          padding: 1rem;
          background-color: #0070f3;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          font-size: 1.1rem;
          margin-top: 1.5rem;
          transition: background 0.3s ease;
        }
        .login-button:hover { background-color: #0051bb; }
        .error-message { 
          color: #d93025; 
          background: #fce8e6;
          padding: 0.5rem;
          border-radius: 4px;
          font-size: 0.9rem; 
          margin-top: 1rem; 
          text-align: center; 
        }
      `}</style>
    </div>
  );
};

export default Login;