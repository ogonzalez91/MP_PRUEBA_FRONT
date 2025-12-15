/* eslint-disable @typescript-eslint/no-explicit-any */
import "../../styles/crearExpediente.css";
import { useState, useEffect } from "react";
import {
  crearExpediente,
  type CrearExpedienteRequest,
} from "../../services/expedienteService";
import { obtenerUsuarioSesion } from "../../utils/session";

const CrearExpediente = () => {
  const usuario = obtenerUsuarioSesion();

  const [form, setForm] = useState<CrearExpedienteRequest>({
    numeroExpediente: "",
    fechaRegistro: "",
    idEstadoExpediente: 1,
    idUsuarioReg: usuario?.ID_USUARIO ?? 0,
    idUsuarioCord: usuario?.ID_USUARIO ?? 0,
    observaciones: "",
    idSede: usuario?.ID_SEDE ?? 0,
  });

  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Seguridad extra: si no hay sesión, no permitir uso del formulario
  useEffect(() => {
    if (!usuario) {
      setError("Sesión no válida. Por favor inicie sesión nuevamente.");
    }
  }, [usuario]);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje(null);
    setError(null);

    if (!usuario) {
      setError("No se pudo obtener información del usuario.");
      return;
    }

    try {
      setLoading(true);

      await crearExpediente({
        ...form,
        idUsuarioReg: usuario.ID_USUARIO,
        idUsuarioCord: usuario.ID_USUARIO,
        idSede: usuario.ID_SEDE,
      });

      setMensaje("✅ Expediente creado exitosamente.");
      setForm({
        ...form,
        numeroExpediente: "",
        observaciones: "",
      });
    } catch (err: any) {
      setError(
        err?.response?.data?.mensaje ||
          "❌ Ocurrió un error al crear el expediente."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="expediente-container">
    <h2 className="expediente-title">Crear Expediente</h2>

    <form onSubmit={onSubmit} className="expediente-form">

      <div>
        <label className="expediente-label">Número de Expediente</label>
        <input
          className="expediente-input"
          name="numeroExpediente"
          value={form.numeroExpediente}
          onChange={onChange}
          required
        />
      </div>

      <div>
        <label className="expediente-label">Fecha Registro</label>
        <input
          className="expediente-input"
          type="date"
          name="fechaRegistro"
          value={form.fechaRegistro}
          onChange={onChange}
          required
        />
      </div>

      <div>
        <label className="expediente-label">Observaciones</label>
        <textarea
          className="expediente-textarea"
          name="observaciones"
          value={form.observaciones}
          onChange={onChange}
          rows={3}
        />
      </div>

      {mensaje && (
        <div className="expediente-success">{mensaje}</div>
      )}

      {error && (
        <div className="expediente-error">{error}</div>
      )}

      <div className="expediente-actions">
        <button className="expediente-button" disabled={loading}>
          {loading ? "Guardando..." : "Crear Expediente"}
        </button>
      </div>

    </form>
  </div>
);

};

export default CrearExpediente;
