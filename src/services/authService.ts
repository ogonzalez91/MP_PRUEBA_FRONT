/* eslint-disable @typescript-eslint/no-explicit-any */
import axios from "axios";


const API_URL = "http://localhost:4000"; 

export async function login(
  usuario: string,
  password: string
): Promise<string> {

  const resp = await axios.post<any>(
    `${API_URL}/api/usuarios/login`,
    { usuario, password }
  );

  const token = resp.data?.token;

  if (!token) {
    throw new Error("Token no recibido del servicio.");
  }

  localStorage.setItem("token", token);
  localStorage.setItem("dataU", JSON.stringify(resp.data.data[0]));
  return token;
}

export function logout(): void {
  localStorage.clear();
}

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export function isAuthenticated(): boolean {
  return !!getToken();
}
