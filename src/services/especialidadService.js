const API_URL = "http://127.0.0.1:5000/api/especialidades";

export async function obtenerEspecialidades() {
  const respuesta = await fetch(API_URL);
  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || "Error al obtener las especialidades."
    );
  }

  return resultado.data || [];
}

export async function crearEspecialidad(especialidad) {
  const respuesta = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(especialidad),
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || "Error al crear la especialidad."
    );
  }

  return resultado;
}

export async function actualizarEspecialidad(id, especialidad) {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(especialidad),
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || "Error al actualizar la especialidad."
    );
  }

  return resultado;
}

export async function eliminarEspecialidad(id) {
  const respuesta = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(
      resultado.message || "Error al eliminar la especialidad."
    );
  }

  return resultado;
}