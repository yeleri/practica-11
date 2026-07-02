// src/App.tsx
import { useState } from 'react';
import type { Estudiante } from './assets/types/student';
import { StudentForm } from './assets/components/StudentForm';
import { SearchBar } from './assets/components/SearchBar';
import { StudentList } from './assets/components/StudentList';
import { StudentSummary } from './assets/components/StudentSummary';
import { calcularTiempoUniversidad } from './assets/utils/dateUtils';
import './App.css';

export default function App() {
  // Estado global para almacenar los estudiantes (CRUD)
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
  
  // Estado para controlar en qué "página" estamos ('dashboard' o 'detalle')
  const [vista, setVista] = useState<'dashboard' | 'detalle'>('dashboard');
  
  // Estado para saber qué estudiante está seleccionado para ver o editar
  const [estudianteSeleccionado, setEstudianteSeleccionado] = useState<Estudiante | null>(null);
  
  // Estado para el criterio de búsqueda
  const [criterioBusqueda, setCriterioBusqueda] = useState('');

  // --- OPERACIONES DEL CRUD ---

  // 1. Crear / Añadir Estudiante
  const handleAddStudent = (nuevoEstudiante: Estudiante) => {
    setEstudiantes([...estudiantes, nuevoEstudiante]);
  };

  // 2. Eliminar Estudiante
  const handleDeleteStudent = (id: string) => {
    if (confirm("¿Estás seguro de eliminar este estudiante?")) {
      setEstudiantes(estudiantes.filter(e => e.id !== id));
      if (estudianteSeleccionado?.id === id) {
        setEstudianteSeleccionado(null);
        setVista('dashboard');
      }
    }
  };

  // 3. Seleccionar para ver detalles
  const handleSelectStudent = (estudiante: Estudiante) => {
    setEstudianteSeleccionado(estudiante);
    setVista('detalle'); // Cambia a la Página 2
  };

  // Filtro de búsqueda por coincidencia (Nombre, Apellido o CI)
  const estudiantesFiltrados = estudiantes.filter(e =>
    e.nombre.toLowerCase().includes(criterioBusqueda.toLowerCase()) ||
    e.apellidos.toLowerCase().includes(criterioBusqueda.toLowerCase()) ||
    e.ci.includes(criterioBusqueda)
  );

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ borderBottom: '2px solid #333', marginBottom: '20px', paddingBottom: '10px' }}>
        <h2>Sistema de Control de Estudiantes (React + TS)</h2>
        <nav>
          <button 
            onClick={() => setVista('dashboard')} 
            style={{ fontWeight: vista === 'dashboard' ? 'bold' : 'normal', marginRight: '10px' }}
          >
            Página 1: Dashboard
          </button>
          <button 
            onClick={() => { if(estudianteSeleccionado) setVista('detalle') }} 
            disabled={!estudianteSeleccionado}
            style={{ fontWeight: vista === 'detalle' ? 'bold' : 'normal' }}
          >
            Página 2: Detalles {estudianteSeleccionado ? `(${estudianteSeleccionado.nombre})` : ''}
          </button>
        </nav>
      </header>

      {/* --- PÁGINA 1: DASHBOARD --- */}
      {vista === 'dashboard' && (
        <div>
          <StudentSummary estudiantes={estudiantes} />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <StudentForm onAddStudent={handleAddStudent} />
            </div>
            <div>
              <h3>Lista de Estudiantes Registrados</h3>
              <SearchBar criterio={criterioBusqueda} onCriterioChange={setCriterioBusqueda} />
              <StudentList 
                estudiantes={estudiantesFiltrados} 
                onDeleteStudent={handleDeleteStudent} 
                onSelectStudent={handleSelectStudent} 
              />
            </div>
          </div>
        </div>
      )}

      {/* --- PÁGINA 2: DETALLES DEL ESTUDIANTE --- */}
      {vista === 'detalle' && estudianteSeleccionado && (
        <div style={{ padding: '20px', border: '1px solid #007bff', borderRadius: '8px', backgroundColor: '#f4f9ff' }}>
          <h3>📋 Información Detallada del Estudiante</h3>
          <hr />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
            <p><strong>Nombre Completo:</strong> {estudianteSeleccionado.nombre} {estudianteSeleccionado.apellidos}</p>
            <p><strong>Cédula de Identidad:</strong> {estudianteSeleccionado.ci}</p>
            <p><strong>Lugar de Nacimiento:</strong> {estudianteSeleccionado.lugarNacimiento}</p>
            <p><strong>Fecha de Nacimiento:</strong> {estudianteSeleccionado.fechaNacimiento}</p>
            <p><strong>Colegio de Egreso:</strong> {estudianteSeleccionado.colegio} ({estudianteSeleccionado.tipoColegio})</p>
            <p><strong>Año de Egreso:</strong> {estudianteSeleccionado.anoEgreso}</p>
            <p><strong>Carrera Actual:</strong> {estudianteSeleccionado.carrera}</p>
            <p><strong>Año de Ingreso a la Universidad:</strong> {estudianteSeleccionado.anoIngreso}</p>
            <p><strong>Tiempo transcurrido en la U:</strong> {calcularTiempoUniversidad(estudianteSeleccionado.anoIngreso)}</p>
          </div>

          <h3 style={{ marginTop: '30px' }}>👤 Datos del Apoderado</h3>
          <hr />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginTop: '15px' }}>
            <p><strong>Nombre del Apoderado:</strong> {estudianteSeleccionado.apoderado.nombreCompleto || 'No asignado'}</p>
            <p><strong>Teléfono:</strong> {estudianteSeleccionado.apoderado.telefono || 'No asignado'}</p>
            <p><strong>Parentesco:</strong> {estudianteSeleccionado.apoderado.parentesco || 'No asignado'}</p>
          </div>

          <button 
            onClick={() => setVista('dashboard')} 
            style={{ marginTop: '30px', padding: '10px 20px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
          >
            ⬅️ Volver al Dashboard
          </button>
        </div>
      )}
    </div>
  );
}