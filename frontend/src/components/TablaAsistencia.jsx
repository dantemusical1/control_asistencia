"use client";
import { useState } from 'react';

const TablaAsistencia = ({ data }) => {
  const [filtro, setFiltro] = useState("");

  // Filtramos los registros por nombre o por fecha
  const registrosFiltrados = data.filter((item) =>
    item.nombre_completo.toLowerCase().includes(filtro.toLowerCase()) ||
    item.fecha.includes(filtro)
  );

  return (
    <div className="tabla-container">
      <div className="tabla-header">
        <h3>Historial de Asistencia - Alcaldía Andrés Bello</h3>
        <input
          type="text"
          placeholder="Filtrar por nombre o fecha..."
          className="input-busqueda"
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
      </div>

      <div className="tabla-scroll">
        <table>
          <thead>
            <tr>
              <th>Funcionario</th>
              <th>Fecha</th>
              <th>Entrada</th>
              <th>Salida</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {registrosFiltrados.length > 0 ? (
              registrosFiltrados.map((reg, index) => (
                <tr key={index}>
                  <td><strong>{reg.nombre_completo}</strong></td>
                  <td>{reg.fecha}</td>
                  <td>{reg.hora_entrada}</td>
                  <td>{reg.hora_salida || '--:--'}</td>
                  <td>
                    <span className={`etiqueta ${reg.hora_salida ? 'terminado' : 'en-curso'}`}>
                      {reg.hora_salida ? 'Finalizado' : 'Presente'}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="sin-resultados">
                  No se encontraron registros coincidentes.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <style jsx>{`
        .tabla-container {
          background: #fff;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0 4px 6px rgba(0,0,0,0.1);
          margin-top: 25px;
          width: 95%;
          max-width: 1100px;
        }
        .tabla-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 10px;
        }
        .input-busqueda {
          padding: 10px 15px;
          border: 1px solid #ccc;
          border-radius: 5px;
          width: 300px;
        }
        .tabla-scroll { overflow-x: auto; }
        table { width: 100%; border-collapse: collapse; }
        th { background: #f4f4f4; padding: 12px; text-align: left; color: #444; }
        td { padding: 12px; border-bottom: 1px solid #eee; }
        .etiqueta {
          padding: 5px 10px;
          border-radius: 15px;
          font-size: 0.85rem;
          font-weight: bold;
        }
        .terminado { background: #d4edda; color: #155724; }
        .en-curso { background: #fff3cd; color: #856404; }
        .sin-resultados { text-align: center; padding: 30px; color: #888; }
        
        @media (max-width: 600px) {
          .input-busqueda { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default TablaAsistencia;