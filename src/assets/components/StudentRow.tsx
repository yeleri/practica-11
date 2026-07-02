// src/components/StudentRow.tsx
import React from 'react';
import type { Estudiante } from '../types/student';
import { calcularTiempoUniversidad } from '../utils/dateUtils';

interface StudentRowProps {
  estudiante: Estudiante;
  onDelete: (id: string) => void;
  onSelect: (estudiante: Estudiante) => void;
}

export const StudentRow: React.FC<StudentRowProps> = ({ estudiante, onDelete, onSelect }) => {
  return (
    <tr>
      <td>{estudiante.nombre} {estudiante.apellidos}</td>
      <td>{estudiante.ci}</td>
      <td>{estudiante.carrera}</td>
      <td>{calcularTiempoUniversidad(estudiante.anoIngreso)}</td>
      <td>
        <button 
          onClick={() => onSelect(estudiante)} 
          style={{ backgroundColor: '#007bff', color: 'white', marginRight: '5px', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}
        >
          📄 Ver Detalles / Editar
        </button>
        <button 
          onClick={() => onDelete(estudiante.id)} 
          style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}
        >
          🗑️ Eliminar
        </button>
      </td>
    </tr>
  );
};