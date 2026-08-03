import { useEffect, useState } from "react";
import "./EntityPages.css";

import EspecialidadForm from "../components/EspecialidadForm.jsx";
import EspecialidadTable from "../components/EspecialidadTable.jsx";

import {
  actualizarEspecialidad,
  crearEspecialidad,
  eliminarEspecialidad,
  obtenerEspecialidades,
} from "../services/especialidadService.js";

function EspecialidadesPage() {
  const [especialidades, setEspecialidades] = useState([]);
  const [
    especialidadSeleccionada,
    setEspecialidadSeleccionada,
  ] = useState(null);

  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  async function cargarEspecialidades() {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerEspecialidades();
      setEspecialidades(datos || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarEspecialidades();
  }, []);

  async function guardarEspecialidad(formulario) {
    try {
      setMensaje("");
      setError("");

      if (especialidadSeleccionada) {
        const resultado = await actualizarEspecialidad(
          especialidadSeleccionada.id,
          formulario
        );

        setMensaje(
          resultado.message ||
            "Especialidad actualizada correctamente."
        );
      } else {
        const resultado = await crearEspecialidad(formulario);

        setMensaje(
          resultado.message ||
            "Especialidad creada correctamente."
        );
      }

      setEspecialidadSeleccionada(null);
      await cargarEspecialidades();
    } catch (error) {
      setError(error.message);
    }
  }

  function editarEspecialidad(especialidad) {
    setMensaje("");
    setError("");
    setEspecialidadSeleccionada(especialidad);
  }

  function cancelarEdicion() {
    setEspecialidadSeleccionada(null);
  }

  async function borrarEspecialidad(id) {
    const confirmar = window.confirm(
      "¿Está seguro de eliminar esta especialidad?"
    );

    if (!confirmar) {
      return;
    }

    try {
      setMensaje("");
      setError("");

      const resultado = await eliminarEspecialidad(id);

      setMensaje(
        resultado.message ||
          "Especialidad eliminada correctamente."
      );

      if (especialidadSeleccionada?.id === id) {
        setEspecialidadSeleccionada(null);
      }

      await cargarEspecialidades();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <section className="page-section entity-page">
      <div className="page-heading"><span className="page-kicker">CATÁLOGO MÉDICO</span><h2>Especialidades</h2><p>Configura los servicios, tiempos de atención y precios de consulta.</p></div>

      <EspecialidadForm
        especialidadSeleccionada={especialidadSeleccionada}
        onGuardar={guardarEspecialidad}
        onCancelar={cancelarEdicion}
      />

      {mensaje && (
        <p className="mensaje-exito">{mensaje}</p>
      )}

      {error && (
        <p className="mensaje-error">{error}</p>
      )}

      {cargando ? (
        <p className="loading-state">Cargando especialidades...</p>
      ) : (
        <EspecialidadTable
          especialidades={especialidades}
          onEditar={editarEspecialidad}
          onEliminar={borrarEspecialidad}
        />
      )}
    </section>
  );
}

export default EspecialidadesPage;
