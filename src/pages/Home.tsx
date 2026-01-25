import { useOutletContext } from "react-router-dom";
import type { AuthContextType } from "../components/Layout";

export default function Home() {
  const { isAuthenticated, role, orgId, email } =
    useOutletContext<AuthContextType>();

  return (
    <div className="p-8">
      <h1>Welcome to the Climate Ledger</h1>
      {isAuthenticated ? (
        <>
          <h2>
            Welcome back,
            <span style={{ color: "green", fontSize: "2rem" }}>
              {" "}
              {email?.split("@")[0]}!
            </span>
          </h2>
          <h3>
            {role} ({orgId})
          </h3>
        </>
      ) : (
        <p>Please log in to see your carbon data.</p>
      )}
    </div>
  );
}
