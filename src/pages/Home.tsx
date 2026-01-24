import { useAuth } from "react-oidc-context";

export default function Home() {
  const auth = useAuth();

  if (auth.isLoading) {
    return <h2>Loading...</h2>;
  }

  if (!auth.isAuthenticated) {
    return (
      <>
        <br />
        <br />
        <h2>Welcome to Climate Ledger</h2>
        <h3>Please log in</h3>
      </>
    );
  }

  return (
    <div>
      {" "}
      <br />
      <br />
      <h2>Welcome to Climate Ledger Home</h2>
      <h3></h3> {auth.user?.profile.email}
    </div>
  );
}
