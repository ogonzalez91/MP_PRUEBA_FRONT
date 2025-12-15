import type { EstadoExpediente, Expediente } from "../models/Expediente";
import http from "./http";

export interface CrearExpedienteRequest {
  numeroExpediente: string;
  fechaRegistro: string;
  idEstadoExpediente: number;
  idUsuarioReg: number;
  idUsuarioCord: number;
  observaciones: string;
  idSede: number;
}

interface CambiarEstadoRequest {
  idExpediente: number;
  idEstadoExpediente: number;
  observaciones: string;
  idUsuarioReg: number;
}

interface RespuestaServicio {
  respuesta: boolean;
  mensaje: string;
}

export async function cambiarEstadoExpediente(
  data: CambiarEstadoRequest
): Promise<RespuestaServicio> {
  const resp = await http.post(
    "http://localhost:4000/api/expedientes/cambiarEstadoExpediente",
    data
  );
  return resp.data;
}


export async function crearExpediente(
  data: CrearExpedienteRequest
): Promise<void> {
  await http.post(
    "http://localhost:4000/api/expedientes/crearExpediente",
    data
  );
}

export async function obtenerEstadosExpediente(): Promise<EstadoExpediente[]> {
  const resp = await http.get(
    "http://localhost:4000/api/expedientes/obtieneEstadosExpediente"
  );
  return resp.data.data;
}

export async function listarExpedientes(
  idEstado: number,
  idSede: number
): Promise<Expediente[]> {
  const resp = await http.get(
    `http://localhost:4000/api/expedientes/obtieneExpediente?idEstado=${idEstado}&idSede=${idSede}`
  );
  return resp.data.data;
}
