import { NavLink } from "react-router-dom";

type NavBarProps = {
  isAuthenticated: boolean;
  userName?: string;
  onLogin: () => void;
  onLogout: () => void;
};

export default function NavBar({
  isAuthenticated,
  userName,
  onLogin,
  onLogout,
}: NavBarProps) {
  return (
    <div className="navbar">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/profile">Profile</NavLink>
      <NavLink to="/emissions">Emissions</NavLink>
      <NavLink to="/report">Report</NavLink>

      {isAuthenticated ? (
        <button onClick={onLogout} style={{ float: "right" }}>
          Logout {userName && `(${userName})`}
        </button>
      ) : (
        <button onClick={onLogin} style={{ float: "right" }}>
          Login
        </button>
      )}
    </div>
  );
}
