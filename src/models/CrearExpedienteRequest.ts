export interface CrearExpedienteRequest {
  numeroExpediente: string;
  fechaRegistro: string;
  idEstadoExpediente: number;
  idUsuarioReg: number;
  idUsuarioCord: number;
  observaciones: string;
  idSede: number;
}
