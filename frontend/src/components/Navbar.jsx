
"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">Asistencia App</div>
        
        {/* Icono de Hamburguesa */}
        <div className={`hamburger ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Enlaces del menú */}
        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          <li><a href="/dashboard">Inicio</a></li>
          <li><a href="/reportes">Mis Asistencias</a></li>
          <li><a href="/perfil">Mi Perfil</a></li>
          <li><button onClick={handleLogout} className="logout-mobile">Cerrar Sesión</button></li>
        </ul>

        {/* Botón de Logout para Desktop */}
        <button onClick={handleLogout} className="logout-desktop">Salir</button>
      </div>

      <style jsx>{`
        .navbar {
          background: #2c3e50;
          color: white;
          padding: 1rem 2rem;
          position: sticky;
          top: 0;
          z-index: 1000;
        }
        .nav-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
        }
        .logo { font-size: 1.5rem; font-weight: bold; }

        .nav-links {
          display: flex;
          list-style: none;
          gap: 2rem;
          align-items: center;
        }
        .nav-links a {
          color: white;
          text-decoration: none;
          transition: 0.3s;
        }
        .nav-links a:hover { color: #3498db; }

        .hamburger {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 5px;
        }
        .hamburger span {
          width: 25px;
          height: 3px;
          background: white;
          transition: 0.3s;
        }

        .logout-desktop {
          background: #e74c3c;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 4px;
          color: white;
          cursor: pointer;
        }
        .logout-mobile { display: none; }

        /* Responsivo - Móvil */
        @media (max-width: 768px) {
          .hamburger { display: flex; }
          .logout-desktop { display: none; }
          
          .nav-links {
            position: absolute;
            top: 60px;
            right: 0;
            background: #2c3e50;
            width: 100%;
            flex-direction: column;
            padding: 2rem 0;
            display: ${isOpen ? 'flex' : 'none'};
            box-shadow: 0 10px 10px rgba(0,0,0,0.2);
          }
          .logout-mobile {
            display: block;
            background: #e74c3c;
            border: none;
            color: white;
            padding: 0.8rem 2rem;
            border-radius: 5px;
            margin-top: 1rem;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;