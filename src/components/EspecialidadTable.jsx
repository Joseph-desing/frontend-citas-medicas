function EspecialidadTable({
  especialidades,
  onEditar,
  onEliminar,
}) {
  if (especialidades.length === 0) {
    return <p>No existen especialidades registradas.</p>;
  }

  return (
    <div>
      <h3>Lista de especialidades</h3>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Duración</th>
            <th>Precio</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {especialidades.map((especialidad) => (
            <tr key={especialidad.id}>
              <td>{especialidad.id}</td>
              <td>{especialidad.nombre}</td>
              <td>
                {especialidad.descripcion || "Sin descripción"}
              </td>
              <td>
                {especialidad.duracion_minutos} minutos
              </td>
              <td>
                ${Number(
                  especialidad.precio_consulta
                ).toFixed(2)}
              </td>
              <td>{especialidad.estado}</td>

              <td>
                <button
                  type="button"
                  onClick={() => onEditar(especialidad)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  onClick={() => onEliminar(especialidad.id)}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EspecialidadTable;