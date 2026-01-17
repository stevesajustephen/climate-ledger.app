import { useAuth } from "react-oidc-context";
import { useAWSCredentials } from "../hooks/useAWSCredentials";
import { FileUpload } from "../components/FileUpload";

export default function Reports() {
  const auth = useAuth();
  const credentials = useAWSCredentials(auth.user?.id_token);

  return (
    <div className="container py-5">
      <div className="p-4 bg-light rounded-3">
        <h2>Reports / Upload</h2>
        {auth.isAuthenticated ? (
          credentials ? (
            <FileUpload credentials={credentials} />
          ) : (
            <p>Initializing secure AWS session...</p>
          )
        ) : (
          <p>Please sign in to upload reports.</p>
        )}
      </div>
    </div>
  );
}
