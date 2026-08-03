import { useEffect, useState } from "react";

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
    <section>
      <h2>Citas</h2>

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
        <p>Cargando citas...</p>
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