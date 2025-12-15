import { useEffect, useState } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import { obtenerMenu } from "../services/menuService";
import { logout } from "../services/authService";
import { type MenuItem } from "../models/Menu";
import MenuSidebar from "../components/MenuSidebar";
import "./home.css";
import { obtenerUsuarioSesion } from "../utils/session";

const Home = () => {

    const usuario = obtenerUsuarioSesion();

    
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    cargarMenu();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cargarMenu = async () => {
    try {
      const resp = await obtenerMenu(usuario?.ID_PERFIL ?? 0);
      setMenu(resp.data);
    } catch (error) {
      console.error("Error cargando menú", error);
    } finally {
      setLoading(false);
    }
  };

  const cerrarSesion = () => {
    logout();
    navigate("/");
  };

  if (loading) return <p style={{ padding: 20 }}>Cargando menú...</p>;

  return (
    <div className="layout">
      <MenuSidebar menu={menu} />

      <div className="content">
        <div className="content-header">
          <h2>Sistema de Gestión de Expedientes - Sede: {usuario?.NOMBRE_SEDE}</h2>
          <h4>Usuario: {usuario?.NOMBRE_USUARIO}, perfil: {usuario?.NOMBRE_PERFIL}</h4>
          <button className="logout-button" onClick={cerrarSesion}>
            Cerrar sesión
          </button>
        </div>

        {/* ✅ SOLO se refresca esta parte */}
        <div className="content-body">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;


