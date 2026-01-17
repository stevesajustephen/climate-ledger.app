import { useAuth } from "react-oidc-context";
import { useAWSCredentials } from "../hooks/useAWSCredentials";

export default function Reports() {
  const auth = useAuth();
  const credentials = useAWSCredentials(auth.user?.id_token);

  console.log(credentials);

  return <h2>Reports</h2>;
}
