export interface MenuItem {
  id: number;
  label: string;
  icon: string | null;
  url?: string;
  items?: MenuItem[];
}

export interface MenuResponse {
  respuesta: boolean;
  status: number;
  mensaje: string;
  data: MenuItem[];
}
