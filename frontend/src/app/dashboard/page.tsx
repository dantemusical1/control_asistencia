"use client";
import Navbar from '../../components/Navbar';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("Fuera de turno");

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/'); 
    } else {
      // En el futuro, aquí decodificaremos el token real
      setUser({ name: "Victor Adrian" }); 
    }
  }, [router]);

  const handleAttendance = (type) => {
    const time = new Date().toLocaleTimeString();
    alert(`Marcada ${type} a las ${time}`);
    setStatus(type === 'Entrada' ? "Trabajando" : "Turno Finalizado");
  };

  if (!user) return <p style={{ textAlign: 'center', marginTop: '2rem' }}>Cargando...</p>;

  return (
    <>
      {/* 1. Usamos el componente Navbar que creamos con menú de hamburguesa */}
      <Navbar />

      <div className="dashboard-container">
        <main className="content">
          <div className="welcome-card">
            <h2>Bienvenido, {user.name}</h2>
            <p className="status-text">Estado actual: <strong>{status}</strong></p>
            
            <div className="button-group">
              <button onClick={() => handleAttendance('Entrada')} className="btn entry">
                Marcar Entrada
              </button>
              <button onClick={() => handleAttendance('Salida')} className="btn exit">
                Marcar Salida
              </button>
            </div>
          </div>
        </main>
      </div>



      <style jsx>{`
        .dashboard-container { 
          min-height: calc(100vh - 60px); 
          background: #f4f7f6; 
          display: flex;
          justify-content: center;
          padding-top: 3rem;
        }
        .welcome-card {
          background: white; 
          padding: 2.5rem; 
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08); 
          text-align: center; 
          width: 100%;
          max-width: 450px;
          height: fit-content;
        }
        .status-text { margin: 1.5rem 0; font-size: 1.2rem; color: #555; }
        .button-group { display: flex; gap: 1rem; justify-content: center; }
        .btn { 
          padding: 1rem 1.5rem; 
          border: none; 
          border-radius: 8px; 
          cursor: pointer; 
          font-weight: bold; 
          font-size: 1rem;
          transition: transform 0.2s, background 0.3s;
          flex: 1;
        }
        .btn:active { transform: scale(0.95); }
        .entry { background: #27ae60; color: white; }
        .entry:hover { background: #219150; }
        .exit { background: #e74c3c; color: white; }
        .exit:hover { background: #c0392b; }
      `}</style>
    </>
  );
}