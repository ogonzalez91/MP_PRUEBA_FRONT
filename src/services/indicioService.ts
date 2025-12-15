import type { Indicio } from "../models/Indicio";
import http from "./http";

export interface CrearIndicioRequest {
  idExpediente: number;
  descripcion: string;
  color: string;
  tamanio: string;
  peso: string;
  ubicacion: string;
  idUsuarioTecnico: number;
  observaciones: string;
}

interface RespuestaServicio {
  respuesta: boolean;
  mensaje: string;
}

export async function insertarIndicio(
  data: CrearIndicioRequest
): Promise<RespuestaServicio> {
  const resp = await http.post(
    "http://localhost:4000/api/expedientes/insertarIndicio",
    data
  );
  return resp.data;
}

export async function obtenerIndicios(
  idExpediente: number
): Promise<Indicio[]> {
  const resp = await http.get(
    `http://localhost:4000/api/expedientes/obtieneIndicios?idExpediente=${idExpediente}`
  );
  return resp.data.data;
}
