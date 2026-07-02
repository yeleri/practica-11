import React from 'react';
import type { Estudiante } from '../types/student';

interface StudentSummaryProps {
  estudiantes: Estudiante[];
}

export const StudentSummary: React.FC<StudentSummaryProps> = ({ estudiantes }) => {
  const total = estudiantes.length;
  const fiscales = estudiantes.filter(e => e.tipoColegio === 'Fiscal').length;
  const particulares = estudiantes.filter(e => e.tipoColegio === 'Particular').length;

  return (
    <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
      <div style={{ padding: '10px 20px', backgroundColor: '#e3f2fd', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
        <strong>Total Estudiantes:</strong>
        <h2 style={{ margin: '5px 0 0 0', color: '#0d47a1' }}>{total}</h2>
      </div>
      <div style={{ padding: '10px 20px', backgroundColor: '#e8f5e9', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
        <strong>Colegio Fiscal:</strong>
        <h2 style={{ margin: '5px 0 0 0', color: '#1b5e20' }}>{fiscales}</h2>
      </div>
      <div style={{ padding: '10px 20px', backgroundColor: '#fff3e0', borderRadius: '8px', flex: 1, textAlign: 'center' }}>
        <strong>Colegio Particular:</strong>
        <h2 style={{ margin: '5px 0 0 0', color: '#e65100' }}>{particulares}</h2>
      </div>
    </div>
  );
};