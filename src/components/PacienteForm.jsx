import { useEffect, useState } from "react";
import "./PacienteForm.css";

const formularioInicial = {
  cedula: "",
  nombres: "",
  apellidos: "",
  correo: "",
  telefono: "",
  direccion: "",
  fecha_nacimiento: "",
};

function PacienteForm({
  pacienteSeleccionado,
  onGuardar,
  onCancelar,
}) {
  const [formulario, setFormulario] = useState(formularioInicial);

  useEffect(() => {
    if (pacienteSeleccionado) {
      setFormulario({
        cedula: pacienteSeleccionado.cedula || "",
        nombres: pacienteSeleccionado.nombres || "",
        apellidos: pacienteSeleccionado.apellidos || "",
        correo: pacienteSeleccionado.correo || "",
        telefono: pacienteSeleccionado.telefono || "",
        direccion: pacienteSeleccionado.direccion || "",
        fecha_nacimiento:
          pacienteSeleccionado.fecha_nacimiento || "",
      });
    } else {
      setFormulario(formularioInicial);
    }
  }, [pacienteSeleccionado]);

  function manejarCambio(evento) {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function manejarEnvio(evento) {
    evento.preventDefault();
    onGuardar(formulario);

    if (!pacienteSeleccionado) {
      setFormulario(formularioInicial);
    }
  }

  function manejarCancelacion() {
    setFormulario(formularioInicial);
    onCancelar();
  }

  return (
    <form className="entity-form paciente-form" onSubmit={manejarEnvio}>
      <h3>
        {pacienteSeleccionado
          ? "Editar paciente"
          : "Registrar paciente"}
      </h3>

      <label htmlFor="cedula">Cédula</label>
      <input
        id="cedula"
        name="cedula"
        type="text"
        maxLength="10"
        value={formulario.cedula}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="nombres">Nombres</label>
      <input
        id="nombres"
        name="nombres"
        type="text"
        value={formulario.nombres}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="apellidos">Apellidos</label>
      <input
        id="apellidos"
        name="apellidos"
        type="text"
        value={formulario.apellidos}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="correo">Correo</label>
      <input
        id="correo"
        name="correo"
        type="email"
        value={formulario.correo}
        onChange={manejarCambio}
      />

      <label htmlFor="telefono">Teléfono</label>
      <input
        id="telefono"
        name="telefono"
        type="text"
        value={formulario.telefono}
        onChange={manejarCambio}
      />

      <label htmlFor="direccion">Dirección</label>
      <input
        id="direccion"
        name="direccion"
        type="text"
        value={formulario.direccion}
        onChange={manejarCambio}
      />

      <label htmlFor="fecha_nacimiento">
        Fecha de nacimiento
      </label>
      <input
        id="fecha_nacimiento"
        name="fecha_nacimiento"
        type="date"
        value={formulario.fecha_nacimiento}
        onChange={manejarCambio}
      />

      <div className="form-actions"><button type="submit" className="btn-primary">
        {pacienteSeleccionado ? "Actualizar" : "Guardar"}
      </button>

      {pacienteSeleccionado && (
        <button className="btn-secondary" type="button" onClick={manejarCancelacion}>
          Cancelar
        </button>
      )}</div>
    </form>
  );
}

export default PacienteForm;
