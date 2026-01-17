import "./App.css";
import { Routes, Route, Outlet } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import NavBar from "./components/NavBar";
import { AWS_CONFIG } from "./config/constants";
import Home from "./pages/Home";

function Layout() {
  const auth = useAuth();

  const handleLogin = () => {
    auth.signinRedirect();
  };

  const handleLogout = () => {
    auth.removeUser();
    window.location.href = `${AWS_CONFIG.COGNITO_DOMAIN}/logout?client_id=${
      AWS_CONFIG.CLIENT_ID
    }&logout_uri=${encodeURIComponent(AWS_CONFIG.REDIRECT_URI)}`;
  };

  return (
    <>
      <NavBar
        isAuthenticated={auth.isAuthenticated}
        userName={auth.user?.profile?.email}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      <Outlet />
    </>
  );
}

export default function App() {
  return (
    <div className="wrapper">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<div>Profile page</div>} />
          <Route path="/emissions" element={<div>see emissions</div>} />
          <Route path="/report" element={<div>create report here</div>} />
        </Route>
      </Routes>
    </div>
  );
}
