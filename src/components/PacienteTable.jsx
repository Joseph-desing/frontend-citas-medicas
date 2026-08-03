import "./PacienteTable.css";
function PacienteTable({
  pacientes,
  onEditar,
  onEliminar,
}) {
  if (pacientes.length === 0) {
    return <p className="empty-state">No existen pacientes registrados.</p>;
  }

  return (
    <div className="table-card">
      <h3>Lista de pacientes</h3>

      <div className="table-scroll"><table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Cédula</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Correo</th>
            <th>Teléfono</th>
            <th>Dirección</th>
            <th>Fecha de nacimiento</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {pacientes.map((paciente) => (
            <tr key={paciente.id}>
              <td>{paciente.id}</td>
              <td>{paciente.cedula}</td>
              <td>{paciente.nombres}</td>
              <td>{paciente.apellidos}</td>
              <td>{paciente.correo || "Sin correo"}</td>
              <td>{paciente.telefono || "Sin teléfono"}</td>
              <td>{paciente.direccion || "Sin dirección"}</td>
              <td>
                {paciente.fecha_nacimiento || "Sin fecha"}
              </td>

              <td>
                <button
                  type="button"
                  onClick={() => onEditar(paciente)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => onEliminar(paciente.id)}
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

export default PacienteTable;
