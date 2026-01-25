import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "react-oidc-context";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AWS_CONFIG } from "./config/constants";
import "./index.css";

const cognitoAuthConfig = {
  authority: AWS_CONFIG.AUTHORITY,
  client_id: AWS_CONFIG.CLIENT_ID,
  redirect_uri: AWS_CONFIG.REDIRECT_URI,
  post_logout_redirect_uri: AWS_CONFIG.REDIRECT_URI,
  response_type: "code",
  scope: "email openid profile",
  automaticSilentRenew: true,
  loadUserInfo: true,
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider {...cognitoAuthConfig}>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
