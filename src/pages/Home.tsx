import { useAuth } from "react-oidc-context";

export default function Home() {
  const auth = useAuth();
  console.log(auth.user);

  if (auth.isLoading) {
    return <h2>Loading...</h2>;
  }

  if (!auth.isAuthenticated) {
    return <h2>Please log in</h2>;
  }

  return <div>Home {auth.user?.profile.email}</div>;
}
