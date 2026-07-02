export interface Apoderado {
  nombreCompleto: string;
  telefono: string;
  parentesco: string;
}

export interface Estudiante {
  id: string; // Identificador único para el CRUD
  nombre: string;
  apellidos: string;
  lugarNacimiento: string;
  fechaNacimiento: string;
  ci: string;
  colegio: string;
  tipoColegio: 'Fiscal' | 'Particular';
  anoEgreso: number;
  carrera: string;
  anoIngreso: number;
  apoderado: Apoderado;
}