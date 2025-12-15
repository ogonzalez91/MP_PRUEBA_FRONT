import { useState } from "react";
import {
  insertarIndicio,
  type CrearIndicioRequest,
} from "../services/indicioService";
import { obtenerUsuarioSesion } from "../utils/session";
import "../styles/indicio.css";

interface Props {
  idExpediente: number;
  onSuccess?: () => void;
}

const IndicioForm = ({ idExpediente, onSuccess }: Props) => {
  const usuario = obtenerUsuarioSesion();

  const [form, setForm] = useState<CrearIndicioRequest>({
    idExpediente,
    descripcion: "",
    color: "",
    tamanio: "",
    peso: "",
    ubicacion: "",
    idUsuarioTecnico: usuario?.ID_USUARIO ?? 0,
    observaciones: "",
  });

  const [loading, setLoading] = useState(false);
  const [mensaje, setMensaje] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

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

    try {
      setLoading(true);
      const resp = await insertarIndicio(form);

      if (resp.respuesta) {
        setMensaje(resp.mensaje || "Indicio registrado correctamente.");

        // Limpiar formulario
        setForm({
          ...form,
          descripcion: "",
          color: "",
          tamanio: "",
          peso: "",
          ubicacion: "",
          observaciones: "",
        });

        
        setTimeout(() => {
          onSuccess?.();
        }, 1500); // 1.5 segundos (puedes ajustar)
      } else {
        setError(resp.mensaje || "No se pudo registrar el indicio.");
      }

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      setError(
        err?.response?.data?.mensaje ||
          "Error inesperado al registrar el indicio."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="indicio-container">
      <h4 className="indicio-title">Registrar Indicio</h4>

      <form onSubmit={onSubmit} className="indicio-form">
        <input
          className="indicio-input"
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion}
          onChange={onChange}
          required
        />

        <input
          className="indicio-input"
          name="color"
          placeholder="Color"
          value={form.color}
          onChange={onChange}
        />

        <input
          className="indicio-input"
          name="tamanio"
          placeholder="Tamaño"
          value={form.tamanio}
          onChange={onChange}
        />

        <input
          className="indicio-input"
          name="peso"
          placeholder="Peso"
          value={form.peso}
          onChange={onChange}
        />

        <input
          className="indicio-input"
          name="ubicacion"
          placeholder="Ubicación"
          value={form.ubicacion}
          onChange={onChange}
        />

        <textarea
          className="indicio-textarea"
          name="observaciones"
          placeholder="Observaciones"
          value={form.observaciones}
          onChange={onChange}
          rows={3}
        />

        {mensaje && <div className="indicio-success">{mensaje}</div>}
        {error && <div className="indicio-error">{error}</div>}

        <div className="indicio-actions">
          <button className="indicio-button" disabled={loading}>
            {loading ? "Guardando..." : "Registrar Indicio"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default IndicioForm;
