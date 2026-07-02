import React from 'react';
import type { Estudiante } from '../types/student';
import { StudentRow } from './StudentRow';

interface StudentListProps {
  estudiantes: Estudiante[];
  onDeleteStudent: (id: string) => void;
  onSelectStudent: (estudiante: Estudiante) => void;
}

export const StudentList: React.FC<StudentListProps> = ({ estudiantes, onDeleteStudent, onSelectStudent }) => {
  if (estudiantes.length === 0) {
    return <p style={{ textAlign: 'center', color: '#666' }}>No se encontraron estudiantes registrados o coincidentes.</p>;
  }

  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
      <thead>
        <tr style={{ backgroundColor: '#f2f2f2', textAlign: 'left' }}>
          <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Estudiante</th>
          <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>C.I.</th>
          <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Carrera</th>
          <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Tiempo en la U</th>
          <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {estudiantes.map((estudiante) => (
          <StudentRow 
            key={estudiante.id} 
            estudiante={estudiante} 
            onDelete={onDeleteStudent} 
            onSelect={onSelectStudent} 
          />
        ))}
      </tbody>
    </table>
  );
};