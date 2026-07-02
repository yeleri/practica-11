import React from 'react';

interface SearchBarProps {
  criterio: string;
  onCriterioChange: (nuevoCriterio: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ criterio, onCriterioChange }) => {
  return (
    <div style={{ marginBottom: '20px', padding: '10px', backgroundColor: '#f9f9f9', borderRadius: '5px' }}>
      <label style={{ fontWeight: 'bold', marginRight: '10px' }}>🔍 Buscar Estudiante: </label>
      <input
        type="text"
        placeholder="Buscar por Nombre, Apellido o CI..."
        value={criterio}
        onChange={(e) => onCriterioChange(e.target.value)}
        style={{ width: '60%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
      />
    </div>
  );
};