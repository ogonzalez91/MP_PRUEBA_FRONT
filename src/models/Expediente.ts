export interface Expediente {
  ID_EXPEDIENTE: number;
  NUMERO_EXPEDIENTE: string;
  FECHA_REGISTRO: string;
  USUARIO_GRABACION: string;
  FECHA_GRABACION: string;
  NOMBRE_SEDE_EXPEDIENTE: string;
  COORDINADOR: string;
  ESTADO_EXPEDIENTE: string;
}

export interface EstadoExpediente {
  ID: number;
  NOMBRE: string;
}
