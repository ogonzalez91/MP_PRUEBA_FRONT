import "../styles/cambiarEstado.css";

import { useState } from "react";
import { cambiarEstadoExpediente } from "../services/expedienteService";
import { obtenerUsuarioSesion } from "../utils/session";

interface Props {
  idExpediente: number;
  estados: { ID: number; NOMBRE: string }[];
  onSuccess?: () => void;
}

const CambiarEstadoForm = ({ idExpediente, estados, onSuccess }: Props) => {
  const usuario = obtenerUsuarioSesion();

  const [idEstadoExpediente, setIdEstadoExpediente] = useState<number>(
    estados[0]?.ID ?? 0
  );
  const [observaciones, setObservaciones] = useState("");
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje(null);
    setError(null);

    try {
      setLoading(true);
      const resp = await cambiarEstadoExpediente({
        idExpediente,
        idEstadoExpediente,
        observaciones,
        idUsuarioReg: usuario?.ID_USUARIO ?? 0,
      });

      if (resp.respuesta) {
        setMensaje(resp.mensaje || "Estado actualizado correctamente.");

        setTimeout(() => {
          onSuccess?.();
        }, 1500);
      } else {
        setError(resp.mensaje || "No se pudo cambiar el estado.");
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(
        err?.response?.data?.mensaje || "Error inesperado al cambiar el estado."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="cambiar-estado-container">
      <h4 className="cambiar-estado-title">Cambiar Estado del Expediente</h4>

      <form onSubmit={onSubmit} className="cambiar-estado-form">
        <div className="cambiar-estado-group">
          <label className="cambiar-estado-label">Nuevo estado</label>
          <select
            className="cambiar-estado-select"
            value={idEstadoExpediente}
            onChange={(e) => setIdEstadoExpediente(Number(e.target.value))}
            required
          >
            {estados.map((e) => (
              <option key={e.ID} value={e.ID}>
                {e.NOMBRE}
              </option>
            ))}
          </select>
        </div>

        <div className="cambiar-estado-group">
          <label className="cambiar-estado-label">Observaciones</label>
          <textarea
            className="cambiar-estado-textarea"
            value={observaciones}
            onChange={(e) => setObservaciones(e.target.value)}
          />
        </div>

        {mensaje && <div className="cambiar-estado-success">{mensaje}</div>}
        {error && <div className="cambiar-estado-error">{error}</div>}

        <div className="cambiar-estado-actions">
          <button className="cambiar-estado-button" disabled={loading}>
            {loading ? "Guardando..." : "Cambiar Estado"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CambiarEstadoForm;
