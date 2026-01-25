import { useAuth } from "react-oidc-context";
import { useUserInfo } from "../hooks/useUserInfo";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import { AWS_CONFIG } from "../config/constants";

export default function Layout() {
  const auth = useAuth();
  const { role, orgId } = useUserInfo();

  const handleLogin = () => auth.signinRedirect();

  const handleLogout = () => {
    auth.removeUser();
    const logoutUrl = `${AWS_CONFIG.COGNITO_DOMAIN}/logout?client_id=${
      AWS_CONFIG.CLIENT_ID
    }&logout_uri=${encodeURIComponent(AWS_CONFIG.REDIRECT_URI)}`;
    window.location.href = logoutUrl;
  };

  return (
    <div className="app-layout">
      <NavBar
        role={role}
        isAuthenticated={auth.isAuthenticated}
        userName={auth.user?.profile?.email}
        partnerName={orgId ? `${orgId} (${role})` : "Guest"}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
