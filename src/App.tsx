import "./App.css";
import { Outlet, createBrowserRouter, RouterProvider } from "react-router-dom";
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

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/profile", element: <div>Profile page</div> },
      { path: "/createSpace", element: <div>Create space page</div> },
      { path: "/spaces", element: <div>Spaces page</div> },
    ],
  },
]);

export default function App() {
  return (
    <div className="wrapper">
      <RouterProvider router={router} />
    </div>
  );
}
