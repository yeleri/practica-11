import React, { useState } from 'react';
import type { Estudiante } from '../types/student';

interface StudentFormProps {
  onAddStudent: (student: Estudiante) => void;
}

export const StudentForm: React.FC<StudentFormProps> = ({ onAddStudent }) => {
  const [nombre, setNombre] = useState('');
  const [apellidos, setApellidos] = useState('');
  const [lugarNacimiento, setLugarNacimiento] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [ci, setCi] = useState('');
  const [colegio, setColegio] = useState('');
  const [tipoColegio, setTipoColegio] = useState<'Fiscal' | 'Particular'>('Fiscal');
  const [anoEgreso, setAnoEgreso] = useState(2020);
  const [carrera, setCarrera] = useState('');
  const [anoIngreso, setAnoIngreso] = useState(2023);

  // Estados para el Apoderado
  const [nombreApoderado, setNombreApoderado] = useState('');
  const [telefonoApoderado, setTelefonoApoderado] = useState('');
  const [parentescoApoderado, setParentescoApoderado] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!nombre || !apellidos || !ci) {
      alert("Por favor rellena los campos obligatorios (Nombre, Apellidos y CI)");
      return;
    }

    const nuevoEstudiante: Estudiante = {
      id: crypto.randomUUID(), // Genera un ID único automático
      nombre,
      apellidos,
      lugarNacimiento,
      fechaNacimiento,
      ci,
      colegio,
      tipoColegio,
      anoEgreso,
      carrera,
      anoIngreso,
      apoderado: {
        nombreCompleto: nombreApoderado,
        telefono: telefonoApoderado,
        parentesco: parentescoApoderado
      }
    };

    onAddStudent(nuevoEstudiante);
    
    // Limpiar el formulario
    setNombre('');
    setApellidos('');
    setCi('');
    // ... puedes limpiar los demás campos aquí si lo deseas
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
      <h3>Registro de Estudiante</h3>
      <div>
        <label>Nombre: </label>
        <input type="text" value={nombre} onChange={e => setNombre(e.target.value)} />
      </div>
      <div>
        <label>Apellidos: </label>
        <input type="text" value={apellidos} onChange={e => setApellidos(e.target.value)} />
      </div>
      <div>
        <label>Cédula de Identidad (CI): </label>
        <input type="text" value={ci} onChange={e => setCi(e.target.value)} />
      </div>
      <div>
        <label>Lugar de Nacimiento: </label>
        <input type="text" value={lugarNacimiento} onChange={e => setLugarNacimiento(e.target.value)} />
      </div>
      <div>
        <label>Fecha de Nacimiento: </label>
        <input type="date" value={fechaNacimiento} onChange={e => setFechaNacimiento(e.target.value)} />
      </div>
      <div>
        <label>Colegio de egreso: </label>
        <input type="text" value={colegio} onChange={e => setColegio(e.target.value)} />
      </div>
      <div>
        <label>Tipo de colegio: </label>
        <select value={tipoColegio} onChange={e => setTipoColegio(e.target.value as 'Fiscal' | 'Particular')}>
          <option value="Fiscal">Fiscal</option>
          <option value="Particular">Particular</option>
        </select>
      </div>
      <div>
        <label>Año de Egreso Colegio: </label>
        <input type="number" value={anoEgreso} onChange={e => setAnoEgreso(Number(e.target.value))} />
      </div>
      <div>
        <label>Carrera Universitaria: </label>
        <input type="text" value={carrera} onChange={e => setCarrera(e.target.value)} />
      </div>
      <div>
        <label>Año de Ingreso Universidad: </label>
        <input type="number" value={anoIngreso} onChange={e => setAnoIngreso(Number(e.target.value))} />
      </div>

      <h4>Datos del Apoderado</h4>
      <div>
        <label>Nombre Completo: </label>
        <input type="text" value={nombreApoderado} onChange={e => setNombreApoderado(e.target.value)} />
      </div>
      <div>
        <label>Teléfono: </label>
        <input type="text" value={telefonoApoderado} onChange={e => setTelefonoApoderado(e.target.value)} />
      </div>
      <div>
        <label>Parentesco: </label>
        <input type="text" value={parentescoApoderado} onChange={e => setParentescoApoderado(e.target.value)} />
      </div>

      <button type="submit" style={{ marginTop: '10px' }}>Guardar Estudiante</button>
    </form>
  );
};