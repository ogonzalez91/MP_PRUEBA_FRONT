/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useState } from "react";
import {
  listarExpedientes,
  obtenerEstadosExpediente,
} from "../../services/expedienteService";
import { obtenerIndicios } from "../../services/indicioService";
import {
  type Expediente,
  type EstadoExpediente,
} from "../../models/Expediente";
import { type Indicio } from "../../models/Indicio";
import { obtenerUsuarioSesion } from "../../utils/session";
import IndicioForm from "../../components/IndicioForm";
import "../../styles/listarExpediente.css";
import CambiarEstadoForm from "../../components/CambiarEstadoForm";

const ListarExpediente = () => {
  const usuario = obtenerUsuarioSesion();
  const [mostrarModalCambiarEstado, setMostrarModalCambiarEstado] =
    useState(false);

  const [estados, setEstados] = useState<EstadoExpediente[]>([]);
  const [estadoSeleccionado, setEstadoSeleccionado] = useState<number>(1);
  const [expedientes, setExpedientes] = useState<Expediente[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  // Modal registrar indicio
  const [mostrarModalIndicio, setMostrarModalIndicio] = useState(false);
  const [idExpedienteSeleccionado, setIdExpedienteSeleccionado] = useState<
    number | null
  >(null);

  // Modal ver indicios
  const [mostrarModalVerIndicios, setMostrarModalVerIndicios] = useState(false);
  const [indicios, setIndicios] = useState<Indicio[]>([]);
  const [loadingIndicios, setLoadingIndicios] = useState(false);

  /* =============================
     CARGA INICIAL
  ============================== */
  useEffect(() => {
    cargarEstados();
  }, []);

  useEffect(() => {
    if (usuario) cargarExpedientes();
  }, [estadoSeleccionado]);

  /* =============================
     FUNCIONES
  ============================== */
  const cargarEstados = async () => {
    const data = await obtenerEstadosExpediente();
    setEstados(data);
  };

  const cargarExpedientes = async () => {
    if (!usuario) return;
    try {
      setLoading(true);
      const data = await listarExpedientes(estadoSeleccionado, usuario.ID_SEDE);
      setExpedientes(data);
    } finally {
      setLoading(false);
    }
  };

  const abrirModalRegistrarIndicio = (id: number) => {
    // 🔒 cerrar cualquier otro modal
    setMostrarModalVerIndicios(false);
      setMostrarModalCambiarEstado(false);
    setIndicios([]);

    setIdExpedienteSeleccionado(id);
    setMostrarModalIndicio(true);
  };

  const abrirModalVerIndicios = async (id: number) => {
    // 🔒 cerrar TODOS los modales existentes
    setMostrarModalIndicio(false);
    setMostrarModalCambiarEstado(false);
    setIndicios([]);

    // abrir SOLO ver indicios
    setIdExpedienteSeleccionado(id);
    setMostrarModalVerIndicios(true);
    setLoadingIndicios(true);

    try {
      const data = await obtenerIndicios(id);
      setIndicios(data);
    } finally {
      setLoadingIndicios(false);
    }
  };

  const cerrarModales = () => {
    setMostrarModalIndicio(false);
    setMostrarModalVerIndicios(false);
    setMostrarModalCambiarEstado(false);
    setIdExpedienteSeleccionado(null);
    setIndicios([]);
  };

  const abrirModalCambiarEstado = (id: number) => {
    // 🔒 cerrar TODOS los modales existentes
    setMostrarModalIndicio(false);
    setMostrarModalVerIndicios(false);
    setIndicios([]);

    // abrir solo cambiar estado
    setIdExpedienteSeleccionado(id);
    setMostrarModalCambiarEstado(true);
  };

  /* =============================
     RENDER
  ============================== */
  return (
    <div className="listar-container">
      <h2 className="listar-title">Listado de Expedientes</h2>

      {/* FILTROS */}
      <div className="listar-filtros">
        <label>Estado del expediente</label>
        <select
          value={estadoSeleccionado}
          onChange={(e) => setEstadoSeleccionado(Number(e.target.value))}
        >
          {estados.map((e) => (
            <option key={e.ID} value={e.ID}>
              {e.NOMBRE}
            </option>
          ))}
        </select>
      </div>

      {/* TABLA */}
      <div className="listar-tabla-container">
        {loading ? (
          <p>Cargando expedientes...</p>
        ) : (
          <table className="listar-tabla">
            <thead>
              <tr>
                <th>#</th>
                <th>Número</th>
                <th>Fecha Registro</th>
                <th>Usuario</th>
                <th>Sede</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {expedientes == null ? (
                <tr>
                  <td colSpan={7} className="sin-datos">
                    No existen expedientes
                  </td>
                </tr>
              ) : (
                expedientes.map((e) => (
                  <tr key={e.ID_EXPEDIENTE}>
                    <td>{e.ID_EXPEDIENTE}</td>
                    <td>{e.NUMERO_EXPEDIENTE}</td>
                    <td>{e.FECHA_REGISTRO}</td>
                    <td>{e.USUARIO_GRABACION}</td>
                    <td>{e.NOMBRE_SEDE_EXPEDIENTE}</td>
                    <td>
                      <span className="estado-badge">
                        {e.ESTADO_EXPEDIENTE}
                      </span>
                    </td>
                    <td>
                      {/* SOLO si el estado es CREADO */}
                      {e.ESTADO_EXPEDIENTE === "CREADO" && (
                        <button
                          className="accion-btn"
                          onClick={() =>
                            abrirModalRegistrarIndicio(e.ID_EXPEDIENTE)
                          }
                        >
                          Registrar Indicio
                        </button>
                      )}

                      <button
                        className="accion-btn secondary"
                        onClick={() => abrirModalVerIndicios(e.ID_EXPEDIENTE)}
                      >
                        Ver Indicios
                      </button>

                      {(e.ESTADO_EXPEDIENTE === "CREADO" ||
                        e.ESTADO_EXPEDIENTE === "EN REVISIÓN") && (
                        <button
                          className="accion-btn warning"
                          onClick={() =>
                            abrirModalCambiarEstado(e.ID_EXPEDIENTE)
                          }
                        >
                          Cambiar Estado
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL REGISTRAR INDICIO */}
      {mostrarModalIndicio && idExpedienteSeleccionado && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Registrar Indicio</h3>
              <button className="modal-close" onClick={cerrarModales}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <IndicioForm
                idExpediente={idExpedienteSeleccionado}
                onSuccess={() => {
                  cerrarModales();
                  cargarExpedientes();
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* MODAL VER INDICIOS */}
      {mostrarModalVerIndicios && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Indicios del Expediente #{idExpedienteSeleccionado}</h3>
              <button className="modal-close" onClick={cerrarModales}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              {loadingIndicios ? (
                <p>Cargando indicios...</p>
              ) : (
                <table className="indicio-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Descripción</th>
                      <th>Color</th>
                      <th>Tamaño</th>
                      <th>Peso</th>
                      <th>Ubicación</th>
                      <th>Usuario</th>
                    </tr>
                  </thead>
                  <tbody>
                    {indicios == null ? (
                      <tr>
                        <td colSpan={7} className="sin-indicios">
                          No existen indicios
                        </td>
                      </tr>
                    ) : (
                      indicios.map((i) => (
                        <tr key={i.ID_INDICIO}>
                          <td>{i.ID_INDICIO}</td>
                          <td>{i.DESCRIPCION}</td>
                          <td>{i.COLOR || "-"}</td>
                          <td>{i.TAMANIO || "-"}</td>
                          <td>{i.PESO ?? "-"}</td>
                          <td>{i.UBICACION || "-"}</td>
                          <td>{i.NOMBRE_USUARIO}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}

      {mostrarModalCambiarEstado && idExpedienteSeleccionado && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Cambiar Estado del Expediente</h3>
              <button className="modal-close" onClick={cerrarModales}>
                ✕
              </button>
            </div>

            <div className="modal-body">
              <CambiarEstadoForm
                idExpediente={idExpedienteSeleccionado}
                estados={estados}
                onSuccess={() => {
                  cerrarModales();
                  cargarExpedientes();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListarExpediente;
