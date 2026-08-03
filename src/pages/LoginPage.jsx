import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { iniciarSesion } from "../services/authService.js";
import "./LoginPage.css";

function LoginPage() {
  const navigate = useNavigate();
  const [formulario, setFormulario] = useState({ correo: "", contrasena: "" });
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  function manejarCambio(evento) { const { name, value } = evento.target; setFormulario((anterior) => ({ ...anterior, [name]: value })); }
  async function manejarEnvio(evento) { evento.preventDefault(); try { setCargando(true); setError(""); const resultado = await iniciarSesion(formulario); localStorage.setItem("usuario", JSON.stringify(resultado.data)); navigate("/"); } catch (error) { setError(error.message); } finally { setCargando(false); } }

  return <div className="login-container">
    <div className="login-decoration decoration-one"/><div className="login-decoration decoration-two"/>
    <div className="login-shell">
      <aside className="login-welcome">
        <span className="welcome-pill"><i/> Plataforma de gestión clínica</span>
        <h2>La atención médica comienza con una gestión excepcional.</h2>
        <p>Centraliza pacientes, especialidades y citas en una experiencia simple, segura y profesional.</p>
        <div className="welcome-metrics"><div><strong>24/7</strong><span>Disponibilidad</span></div><div><strong>100%</strong><span>Organización</span></div></div>
      </aside>
      <form className="login-card" onSubmit={manejarEnvio}>
        <div className="login-logo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2a4 4 0 0 1 4 4v2h2a4 4 0 0 1 0 8h-2v2a4 4 0 0 1-8 0v-2H6a4 4 0 0 1 0-8h2V6a4 4 0 0 1 4-4Z"/><path d="M12 7v10M7 12h10"/></svg></div>
        <div className="login-title"><span>MEDICARE</span><h1>Bienvenido de nuevo</h1><p>Ingresa tus credenciales para continuar</p></div>
        <div className="login-field"><label htmlFor="correo">Correo electrónico</label><div className="input-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><input id="correo" name="correo" type="email" placeholder="nombre@clinica.com" value={formulario.correo} onChange={manejarCambio} required /></div></div>
        <div className="login-field"><label htmlFor="contrasena">Contraseña</label><div className="input-icon"><svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><input id="contrasena" name="contrasena" type="password" placeholder="••••••••" value={formulario.contrasena} onChange={manejarCambio} required /></div></div>
        {error && <p className="mensaje-error">{error}</p>}
        <button className="login-submit" type="submit" disabled={cargando}>{cargando ? <><i className="button-spinner"/>Ingresando...</> : <>Ingresar al sistema <span>→</span></>}</button>
        <p className="login-security"><svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>Acceso protegido y seguro</p>
      </form>
    </div>
  </div>;
}
export default LoginPage;
