import http from "./http";
import { type MenuResponse } from "../models/Menu";

const API_URL = "http://localhost:4000"; 

export async function obtenerMenu(idPerfil: number): Promise<MenuResponse> {
  const resp = await http.get<MenuResponse>(`${API_URL}/api/usuarios/funcionesPorPerfil?idPerfil=` + idPerfil); 


  return resp.data;
}
