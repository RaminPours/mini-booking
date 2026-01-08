import { NavLink, Outlet } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  fontWeight: isActive ? "700" : "400",
  textDecoration: "none",
  marginRight: 12,
});

export default function Layout() {
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 16, fontFamily: "system-ui" }}>
      <header style={{ display: "flex", maxWidth: 600, alignItems: "center", gap: 16, marginBottom: 16, background: "#00000015", padding: 16, borderRadius: 8 }}>
        <h1 style={{ margin: 0 }}>Planning</h1>
        <nav>
          <NavLink to="/" style={linkStyle}>Home</NavLink>
          <NavLink to="/new" style={linkStyle}>Nieuwe afspraak</NavLink>
          <NavLink to="/bookings" style={linkStyle}>Afspraken</NavLink>
        </nav>
      </header>

      <div className="app">
      <Outlet />
      </div>

    </div>
  );
}
