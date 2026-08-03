import "./CitaTable.css";
function CitaTable({
  citas,
  onEditar,
  onEliminar,
}) {
  if (citas.length === 0) {
    return <p className="empty-state">No existen citas registradas.</p>;
  }

  return (
    <div className="table-card">
      <h3>Lista de citas</h3>

      <div className="table-scroll"><table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Paciente</th>
            <th>Especialidad</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Precio</th>
            <th>Estado</th>
            <th>Observaciones</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {citas.map((cita) => (
            <tr key={cita.id}>
              <td>{cita.id}</td>

              <td>
                {cita.paciente
                  ? `${cita.paciente.nombres} ${cita.paciente.apellidos}`
                  : `Paciente ID ${cita.paciente_id}`}
              </td>

              <td>
                {cita.especialidad
                  ? cita.especialidad.nombre
                  : `Especialidad ID ${cita.especialidad_id}`}
              </td>

              <td>{cita.fecha_cita}</td>
              <td>{cita.hora_cita}</td>

              <td>
                ${Number(cita.precio_consulta).toFixed(2)}
              </td>

              <td><span className={`status-badge ${cita.estado.toLowerCase()}`}>{cita.estado}</span></td>

              <td>
                {cita.observaciones || "Sin observaciones"}
              </td>

              <td>
                <button
                  type="button"
                  onClick={() => onEditar(cita)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => onEliminar(cita.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table></div>
    </div>
  );
}

export default CitaTable;
