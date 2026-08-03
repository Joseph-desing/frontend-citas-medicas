import { useEffect, useState } from "react";
import "./CitaForm.css";

const formularioInicial = {
  paciente_id: "",
  especialidad_id: "",
  fecha_cita: "",
  hora_cita: "",
  estado: "PENDIENTE",
  observaciones: "",
};

function CitaForm({
  citaSeleccionada,
  pacientes,
  especialidades,
  onGuardar,
  onCancelar,
}) {
  const [formulario, setFormulario] = useState(formularioInicial);

  useEffect(() => {
    if (citaSeleccionada) {
      setFormulario({
        paciente_id:
          citaSeleccionada.paciente_id?.toString() || "",
        especialidad_id:
          citaSeleccionada.especialidad_id?.toString() || "",
        fecha_cita: citaSeleccionada.fecha_cita || "",
        hora_cita: citaSeleccionada.hora_cita || "",
        estado: citaSeleccionada.estado || "PENDIENTE",
        observaciones: citaSeleccionada.observaciones || "",
      });
    } else {
      setFormulario(formularioInicial);
    }
  }, [citaSeleccionada]);

  function manejarCambio(evento) {
    const { name, value } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: value,
    }));
  }

  function manejarEnvio(evento) {
    evento.preventDefault();

    onGuardar({
      ...formulario,
      paciente_id: Number(formulario.paciente_id),
      especialidad_id: Number(formulario.especialidad_id),
    });

    if (!citaSeleccionada) {
      setFormulario(formularioInicial);
    }
  }

  function manejarCancelacion() {
    setFormulario(formularioInicial);
    onCancelar();
  }

  const especialidadesActivas = especialidades.filter(
    (especialidad) =>
      especialidad.estado === "ACTIVA" ||
      especialidad.id === citaSeleccionada?.especialidad_id
  );

  return (
    <form className="entity-form cita-form" onSubmit={manejarEnvio}>
      <h3>
        {citaSeleccionada
          ? "Editar cita"
          : "Registrar cita"}
      </h3>

      <label htmlFor="paciente_id">Paciente</label>
      <select
        id="paciente_id"
        name="paciente_id"
        value={formulario.paciente_id}
        onChange={manejarCambio}
        required
      >
        <option value="">Seleccione un paciente</option>

        {pacientes.map((paciente) => (
          <option key={paciente.id} value={paciente.id}>
            {paciente.cedula} - {paciente.nombres}{" "}
            {paciente.apellidos}
          </option>
        ))}
      </select>

      <label htmlFor="especialidad_id">Especialidad</label>
      <select
        id="especialidad_id"
        name="especialidad_id"
        value={formulario.especialidad_id}
        onChange={manejarCambio}
        required
      >
        <option value="">Seleccione una especialidad</option>

        {especialidadesActivas.map((especialidad) => (
          <option
            key={especialidad.id}
            value={especialidad.id}
          >
            {especialidad.nombre} - $
            {Number(especialidad.precio_consulta).toFixed(2)}
          </option>
        ))}
      </select>

      <label htmlFor="fecha_cita">Fecha</label>
      <input
        id="fecha_cita"
        name="fecha_cita"
        type="date"
        value={formulario.fecha_cita}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="hora_cita">Hora</label>
      <input
        id="hora_cita"
        name="hora_cita"
        type="time"
        value={formulario.hora_cita}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="estado">Estado</label>
      <select
        id="estado"
        name="estado"
        value={formulario.estado}
        onChange={manejarCambio}
        required
      >
        <option value="PENDIENTE">PENDIENTE</option>
        <option value="CONFIRMADA">CONFIRMADA</option>
        <option value="ATENDIDA">ATENDIDA</option>
        <option value="CANCELADA">CANCELADA</option>
      </select>

      <label htmlFor="observaciones">Observaciones</label>
      <textarea
        id="observaciones"
        name="observaciones"
        value={formulario.observaciones}
        onChange={manejarCambio}
        rows="4"
      />

      <div className="form-actions"><button type="submit" className="btn-primary">
        {citaSeleccionada ? "Actualizar" : "Guardar"}
      </button>

      {citaSeleccionada && (
        <button className="btn-secondary" type="button" onClick={manejarCancelacion}>
          Cancelar
        </button>
      )}</div>
    </form>
  );
}

export default CitaForm;
