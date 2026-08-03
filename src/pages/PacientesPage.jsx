import { useEffect, useState } from "react";
import "./EntityPages.css";

import PacienteForm from "../components/PacienteForm.jsx";
import PacienteTable from "../components/PacienteTable.jsx";

import {
  actualizarPaciente,
  crearPaciente,
  eliminarPaciente,
  obtenerPacientes,
} from "../services/pacienteService.js";

function PacientesPage() {
  const [pacientes, setPacientes] = useState([]);
  const [pacienteSeleccionado, setPacienteSeleccionado] =
    useState(null);

  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");

  async function cargarPacientes() {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerPacientes();
      setPacientes(datos || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarPacientes();
  }, []);

  async function guardarPaciente(formulario) {
    try {
      setMensaje("");
      setError("");

      if (pacienteSeleccionado) {
        const resultado = await actualizarPaciente(
          pacienteSeleccionado.id,
          formulario
        );

        setMensaje(
          resultado.message ||
            "Paciente actualizado correctamente."
        );
      } else {
        const resultado = await crearPaciente(formulario);

        setMensaje(
          resultado.message ||
            "Paciente creado correctamente."
        );
      }

      setPacienteSeleccionado(null);
      await cargarPacientes();
    } catch (error) {
      setError(error.message);
    }
  }

  function editarPaciente(paciente) {
    setMensaje("");
    setError("");
    setPacienteSeleccionado(paciente);
  }

  function cancelarEdicion() {
    setPacienteSeleccionado(null);
  }

  async function borrarPaciente(id) {
    const confirmar = window.confirm(
      "¿Está seguro de eliminar este paciente?"
    );

    if (!confirmar) {
      return;
    }

    try {
      setMensaje("");
      setError("");

      const resultado = await eliminarPaciente(id);

      setMensaje(
        resultado.message ||
          "Paciente eliminado correctamente."
      );

      if (pacienteSeleccionado?.id === id) {
        setPacienteSeleccionado(null);
      }

      await cargarPacientes();
    } catch (error) {
      setError(error.message);
    }
  }

  return (
    <section className="page-section entity-page">
      <div className="page-heading"><span className="page-kicker">GESTIÓN CLÍNICA</span><h2>Pacientes</h2><p>Administra la información y los datos de contacto de tus pacientes.</p></div>

      <PacienteForm
        pacienteSeleccionado={pacienteSeleccionado}
        onGuardar={guardarPaciente}
        onCancelar={cancelarEdicion}
      />

      {mensaje && (
        <p className="mensaje-exito">{mensaje}</p>
      )}

      {error && (
        <p className="mensaje-error">{error}</p>
      )}

      {cargando ? (
        <p className="loading-state">Cargando pacientes...</p>
      ) : (
        <PacienteTable
          pacientes={pacientes}
          onEditar={editarPaciente}
          onEliminar={borrarPaciente}
        />
      )}
    </section>
  );
}

export default PacientesPage;
