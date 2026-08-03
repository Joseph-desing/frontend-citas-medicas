import { NavLink, Outlet, useNavigate } from "react-router-dom";
import "./MainLayout.css";

const Icon = ({ children }) => <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;

function MainLayout() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario"));
  function cerrarSesion() { localStorage.removeItem("usuario"); navigate("/login"); }

  return <>
    <header className="app-header">
      <div className="header-inner">
        <div className="brand">
          <span className="brand-mark"><Icon><path d="M12 2a4 4 0 0 1 4 4v2h2a4 4 0 0 1 0 8h-2v2a4 4 0 0 1-8 0v-2H6a4 4 0 0 1 0-8h2V6a4 4 0 0 1 4-4Z"/><path d="M12 7v10M7 12h10"/></Icon></span>
          <div><h1>Sistema de Gestión de Citas Médicas</h1><p>Administración integral de pacientes y consultas.</p></div>
        </div>
        <div className="user-area">
          <span className="user-avatar">{usuario?.nombre?.charAt(0)?.toUpperCase() || "U"}</span>
          <div className="user-meta"><small>Sesión activa</small><strong>{usuario?.nombre || "Usuario"}</strong></div>
          <button className="header-logout" onClick={cerrarSesion}><Icon><path d="M10 17l5-5-5-5M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/></Icon><span>Cerrar sesión</span></button>
        </div>
      </div>
      <nav className="main-nav" aria-label="Navegación principal"><div className="nav-inner">
        <NavLink to="/" end><Icon><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10M9 20v-6h6v6"/></Icon>Inicio</NavLink>
        <NavLink to="/pacientes"><Icon><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/></Icon>Pacientes</NavLink>
        <NavLink to="/especialidades"><Icon><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="M9 12h6M12 9v6"/></Icon>Especialidades</NavLink>
        <NavLink to="/citas"><Icon><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18M8 15h.01M12 15h.01M16 15h.01"/></Icon>Citas</NavLink>
        <button className="nav-logout" onClick={cerrarSesion}><Icon><path d="M10 17l5-5-5-5M15 12H3"/><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/></Icon>Cerrar sesión</button>
      </div></nav>
    </header>
    <main className="contenido"><Outlet /></main>
  </>;
}
export default MainLayout;
