import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import ProtectedRoute from "./routes/ProtectedRoute";

// Página nueva
import CrearExpediente from "./pages/expedientes/CrearExpediente";
import ListarExpediente from "./pages/expedientes/ListarExpediente";

function App() {
  return (
    <Routes>
      {/* Login */}
      <Route path="/" element={<Login />} />

      {/* Layout protegido */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      >
        {/* Página por defecto dentro del Home */}
        <Route index element={<div>Seleccione una opción del menú.</div>} />

        {/* ✅ Ruta anidada: /home/crear-expediente */}
        <Route path="crear-expediente" element={<CrearExpediente />} />
        <Route path="listar-expediente" element={<ListarExpediente />} />

      </Route>

      {/* Opcional: cualquier ruta no encontrada */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
