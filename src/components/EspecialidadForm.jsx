import { useEffect, useState } from "react";
import "./EspecialidadForm.css";

const formularioInicial = {
  nombre: "",
  descripcion: "",
  duracion_minutos: "",
  precio_consulta: "",
  estado: "ACTIVA",
};

function EspecialidadForm({
  especialidadSeleccionada,
  onGuardar,
  onCancelar,
}) {
  const [formulario, setFormulario] = useState(formularioInicial);

  useEffect(() => {
    if (especialidadSeleccionada) {
      setFormulario({
        nombre: especialidadSeleccionada.nombre || "",
        descripcion: especialidadSeleccionada.descripcion || "",
        duracion_minutos:
          especialidadSeleccionada.duracion_minutos || "",
        precio_consulta:
          especialidadSeleccionada.precio_consulta || "",
        estado: especialidadSeleccionada.estado || "ACTIVA",
      });
    } else {
      setFormulario(formularioInicial);
    }
  }, [especialidadSeleccionada]);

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
      duracion_minutos: Number(formulario.duracion_minutos),
      precio_consulta: Number(formulario.precio_consulta),
    });

    if (!especialidadSeleccionada) {
      setFormulario(formularioInicial);
    }
  }

  function manejarCancelacion() {
    setFormulario(formularioInicial);
    onCancelar();
  }

  return (
    <form className="entity-form especialidad-form" onSubmit={manejarEnvio}>
      <h3>
        {especialidadSeleccionada
          ? "Editar especialidad"
          : "Registrar especialidad"}
      </h3>

      <label htmlFor="nombre">Nombre</label>
      <input
        id="nombre"
        name="nombre"
        type="text"
        value={formulario.nombre}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="descripcion">Descripción</label>
      <input
        id="descripcion"
        name="descripcion"
        type="text"
        value={formulario.descripcion}
        onChange={manejarCambio}
      />

      <label htmlFor="duracion_minutos">
        Duración en minutos
      </label>
      <input
        id="duracion_minutos"
        name="duracion_minutos"
        type="number"
        min="1"
        value={formulario.duracion_minutos}
        onChange={manejarCambio}
        required
      />

      <label htmlFor="precio_consulta">
        Precio de consulta
      </label>
      <input
        id="precio_consulta"
        name="precio_consulta"
        type="number"
        min="0.01"
        step="0.01"
        value={formulario.precio_consulta}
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
        <option value="ACTIVA">ACTIVA</option>
        <option value="INACTIVA">INACTIVA</option>
      </select>

      <div className="form-actions"><button type="submit" className="btn-primary">
        {especialidadSeleccionada ? "Actualizar" : "Guardar"}
      </button>

      {especialidadSeleccionada && (
        <button className="btn-secondary" type="button" onClick={manejarCancelacion}>
          Cancelar
        </button>
      )}</div>
    </form>
  );
}

export default EspecialidadForm;
