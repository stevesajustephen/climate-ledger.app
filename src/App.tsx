import "./App.css";
import { Routes, Route, Outlet, Navigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { useUserInfo } from "./hooks/useUserInfo";
import NavBar from "./components/NavBar";
import { AWS_CONFIG } from "./config/constants";
import Home from "./pages/Home";
import Reports from "./pages/Reports";
import Orders from "./pages/Orders";
import PublicPassport from "./pages/PublicPassport";
import Profile from "./pages/Profile";
import Emissions from "./pages/Emission";

function Layout() {
  const auth = useAuth();
  const { role, orgId } = useUserInfo();

  const handleLogin = () => auth.signinRedirect();

  const handleLogout = () => {
    auth.removeUser();
    window.location.href = `${AWS_CONFIG.COGNITO_DOMAIN}/logout?client_id=${
      AWS_CONFIG.CLIENT_ID
    }&logout_uri=${encodeURIComponent(AWS_CONFIG.REDIRECT_URI)}`;
  };

  return (
    <>
      <NavBar
        role={role}
        isAuthenticated={auth.isAuthenticated}
        userName={auth.user?.profile?.email}
        partnerName={orgId ? `${orgId} (${role})` : "Guest"}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      {/* Passing role and orgId down to all child pages via context */}
      <Outlet context={{ role, orgId }} />
    </>
  );
}

export default function App() {
  const auth = useAuth();
  const { role } = useUserInfo();

  if (auth.isLoading) {
    return <div className="loading-screen">Loading Climate Ledger...</div>;
  }

  return (
    <div className="wrapper">
      <Routes>
        <Route path="/verify/:slug" element={<PublicPassport />} />

        <Route element={<Layout />}>
          {/* Public / Common Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/emissions" element={<Emissions retailerId={""} />} />

          {/* RETAILER ONLY: The Order List and Final Emission verification */}
          <Route
            path="/orders"
            element={
              role === "retailer" ? (
                <Orders retailerId={""} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          {/* PARTNER ONLY: Managing production and allocating to retailers */}
          <Route
            path="/report"
            element={
              role === "partner" ? <Reports /> : <Navigate to="/" replace />
            }
          />

          {/* Fallback for unauthorized access or broken links */}
          <Route
            path="/unauthorized"
            element={<div>You do not have permission to view this page.</div>}
          />
        </Route>
      </Routes>
    </div>
  );
}
