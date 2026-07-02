export const calcularTiempoUniversidad = (anoIngreso: number): string => {
  const anoActual = new Date().getFullYear();
  const diferencia = anoActual - anoIngreso;
  
  if (diferencia < 0) return "No ingresado aún";
  if (diferencia === 0) return "Primer año (Ingreso reciente)";
  return `${diferencia} año(s)`;
};