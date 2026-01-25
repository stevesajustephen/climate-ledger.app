import React, { Suspense, lazy } from "react";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "react-oidc-context";
import { useUserInfo } from "./hooks/useUserInfo";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import PublicPassport from "./pages/PublicPassport";
import Layout from "./components/Layout";

// Lazy Components
const Reports = lazy(() => import("./pages/Reports"));
const Orders = lazy(() => import("./pages/Orders"));
const Profile = lazy(() => import("./pages/Profile"));
const Emissions = lazy(() => import("./pages/Emission"));

export default function App() {
  const auth = useAuth();
  const { orgId } = useUserInfo();

  if (auth.isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-lg font-medium text-emerald-600 animate-pulse">
          Initializing Climate Ledger...
        </div>
      </div>
    );
  }

  return (
    <div className="wrapper">
      <Suspense
        fallback={
          <div className="p-20 text-center text-gray-400">
            Loading module...
          </div>
        }
      >
        <Routes>
          <Route path="/verify/:slug" element={<PublicPassport />} />

          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/emissions"
              element={
                <ProtectedRoute>
                  <Emissions retailerId={orgId || ""} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/orders"
              element={
                <ProtectedRoute allowedRole="retailer">
                  <Orders retailerId={orgId || ""} />
                </ProtectedRoute>
              }
            />

            <Route
              path="/report"
              element={
                <ProtectedRoute allowedRole="partner">
                  <Reports />
                </ProtectedRoute>
              }
            />

            <Route
              path="/unauthorized"
              element={
                <div className="p-20 text-center">
                  <h2 className="text-2xl font-bold">Access Denied</h2>
                  <p>
                    You do not have the required permissions for this section.
                  </p>
                </div>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
}
