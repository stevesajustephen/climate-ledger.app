import { NavLink } from "react-router-dom";

type NavBarProps = {
  isAuthenticated: boolean;
  userName?: string;
  partnerName?: string;
  onLogin: () => void;
  onLogout: () => void;
};

export default function NavBar({
  isAuthenticated,
  userName,
  partnerName,
  onLogin,
  onLogout,
}: NavBarProps) {
  return (
    <div className="navbar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/profile">Profile</NavLink>
      <NavLink to="/emissions">Emissions</NavLink>
      <NavLink to="/report">Batch Reports</NavLink>

      {isAuthenticated ? (
        <div style={{ float: "right" }}>
          <span style={{ fontWeight: "600" }}>{partnerName}</span>
          <button onClick={onLogout}> | Logout {userName && ``}</button>
        </div>
      ) : (
        <button onClick={onLogin} style={{ float: "right" }}>
          Login
        </button>
      )}
    </div>
  );
}
