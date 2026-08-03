import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import LoginPage from "./pages/LoginPage";

import InicioPage from "./pages/InicioPage";
import PacientesPage from "./pages/PacientesPage";
import EspecialidadesPage from "./pages/EspecialidadesPage";
import CitasPage from "./pages/CitasPage";

import MainLayout from "./layouts/MainLayout";

function RutaProtegida({ children }) {

  const usuario = localStorage.getItem("usuario");

  return usuario
    ? children
    : <Navigate to="/login" replace />;

}

function App() {

  return (

    <Routes>

      <Route
        path="/login"
        element={<LoginPage />}
      />

      <Route
        element={
          <RutaProtegida>

            <MainLayout />

          </RutaProtegida>
        }
      >

        <Route
          path="/"
          element={<InicioPage />}
        />

        <Route
          path="/pacientes"
          element={<PacientesPage />}
        />

        <Route
          path="/especialidades"
          element={<EspecialidadesPage />}
        />

        <Route
          path="/citas"
          element={<CitasPage />}
        />

      </Route>

    </Routes>

  );

}

export default App;