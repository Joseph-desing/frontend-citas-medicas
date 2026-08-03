import { useEffect, useState } from "react";
import "./EntityPages.css";

import CitaForm from "../components/CitaForm.jsx";
import CitaTable from "../components/CitaTable.jsx";

import { obtenerPacientes } from "../services/pacienteService.js";
import {
  obtenerEspecialidades,
} from "../services/especialidadService.js";

import {
  actualizarCita,
  crearCita,
  eliminarCita,
  obtenerCitas,
} from "../services/citaService.js";

function CitasPage() {
  const [citas, setCitas] = useState([]);
  const [pacientes, setPacientes] = useState([]);
  const [especialidades, setEspecialidades] = useState([]);

  const [citaSeleccionada, setCitaSeleccionada] =
    useState(null);

  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  async function cargarDatos() {
    try {
      setCargando(true);
      setError("");

      const [
        datosCitas,
        datosPacientes,
        datosEspecialidades,
      ] = await Promise.all([
        obtenerCitas(),
        obtenerPacientes(),
        obtenerEspecialidades(),
      ]);

      setCitas(datosCitas || []);
      setPacientes(datosPacientes || []);
      setEspecialidades(datosEspecialidades || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  async function guardarCita(formulario) {
    try {
      setMensaje("");
      setError("");

      if (citaSeleccionada) {
        const resultado = await actualizarCita(
          citaSeleccionada.id,
          formulario
        );

        setMensaje(
          resultado.message ||
            "Cita actualizada correctamente."
        );
      } else {
        const resultado = await crearCita(formulario);

        setMensaje(
          resultado.message ||
            "Cita creada correctamente."
        );
      }

      setCitaSeleccionada(null);
      await cargarDatos();
    } catch (error) {
      setError(error.message);
    }
  }

  function editarCita(cita) {
    setMensaje("");
    setError("");
    setCitaSeleccionada(cita);
  }

  function cancelarEdicion() {
    setCitaSeleccionada(null);
  }

  async function borrarCita(id) {
    const confirmar = window.confirm(
      "¿Está seguro de eliminar esta cita?"
    );

    if (!confirmar) {
      return;
    }

    try {
      setMensaje("");
      setError("");

      const resultado = await eliminarCita(id);

      setMensaje(
        resultado.message ||
          "Cita eliminada correctamente."
      );

      if (citaSeleccionada?.id === id) {
        setCitaSeleccionada(null);
      }

      await cargarDatos();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <section className="page-section entity-page">
      <div className="page-heading"><span className="page-kicker">AGENDA MÉDICA</span><h2>Gestión de citas</h2><p>Programa consultas y realiza seguimiento al estado de cada atención.</p></div>

      <CitaForm
        citaSeleccionada={citaSeleccionada}
        pacientes={pacientes}
        especialidades={especialidades}
        onGuardar={guardarCita}
        onCancelar={cancelarEdicion}
      />

      {mensaje && (
        <p className="mensaje-exito">{mensaje}</p>
      )}

      {error && (
        <p className="mensaje-error">{error}</p>
      )}

      {cargando ? (
        <p className="loading-state">Cargando citas...</p>
      ) : (
        <CitaTable
          citas={citas}
          onEditar={editarCita}
          onEliminar={borrarCita}
        />
      )}
    </section>
  );
}

export default CitasPage;
