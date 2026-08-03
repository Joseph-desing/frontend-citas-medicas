import { Link, Outlet, useNavigate } from "react-router-dom";

function MainLayout() {
  const navigate = useNavigate();

  const usuario = JSON.parse(
    localStorage.getItem("usuario")
  );

  function cerrarSesion() {
    localStorage.removeItem("usuario");
    navigate("/login");
  }

  return (
    <>
      <header className="navbar">

        <div>

          <h1>Sistema de Citas Médicas</h1>

          <p>
            Bienvenido, {usuario?.nombre}
          </p>

        </div>

        <nav>

          <Link to="/">Inicio</Link>

          <Link to="/pacientes">
            Pacientes
          </Link>

          <Link to="/especialidades">
            Especialidades
          </Link>

          <Link to="/citas">
            Citas
          </Link>

          <button onClick={cerrarSesion}>
            Cerrar sesión
          </button>

        </nav>

      </header>

      <main className="contenido">

        <Outlet />

      </main>

    </>
  );
}

export default MainLayout;