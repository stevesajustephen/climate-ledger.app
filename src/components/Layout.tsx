import { useAuth } from "react-oidc-context";
import { useUserInfo } from "../hooks/useUserInfo";
import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";
import { AWS_CONFIG } from "../config/constants";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export type AuthContextType = {
  isAuthenticated: boolean;
  role: string | null;
  orgId: string | null;
  email: string | undefined;
};

export default function Layout() {
  const auth = useAuth();
  const { isAuthenticated } = auth;
  const { role, orgId } = useUserInfo();
  const email = auth.user?.profile?.email;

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
        role={role || ""}
        isAuthenticated={isAuthenticated}
        userName={auth.user?.profile?.email}
        partnerName={orgId ? `${orgId} (${role})` : "Guest"}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      <main className="main-content">
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
        <Outlet context={{ isAuthenticated, role, orgId, email }} />
      </main>
    </div>
  );
}
