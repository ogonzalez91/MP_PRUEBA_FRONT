export interface UsuarioSesion {
  ID_USUARIO: number;
  NOMBRE_USUARIO: string;
  PRIMER_NOMBRE: string;
  PRIMER_APELLIDO: string;
  ID_PERFIL: number;
  NOMBRE_PERFIL: string;
  ID_SEDE: number;
  NOMBRE_SEDE: string;
  ID_PAIS: number;
  NOMBRE_PAIS: string;
  ID_DEPTO: number;
  NOMBRE_DEPTO: string;
  ID_MUNIC: number;
  NOMBRE_MUNIC: string;
  DIRECCION: string;
  ESTATUS: string;
}

export function obtenerUsuarioSesion(): UsuarioSesion | null {
  const data = localStorage.getItem("dataU");
  if (!data) return null;

  try {
    return JSON.parse(data) as UsuarioSesion;
  } catch {
    return null;
  }
}
