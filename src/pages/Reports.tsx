// pages/Reports.tsx
import DataForm from "../components/DataForm";
import { useAuth } from "react-oidc-context";
import { createReport } from "../api/reports.api";
import BatchList from "../components/BatchList";

export default function Reports() {
  const auth = useAuth();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    try {
      await createReport(data, auth.user?.id_token);
      alert("Report submitted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to submit report");
    }
  };

  if (!auth.isAuthenticated) {
    return <h2>Please log in to view reports</h2>;
  }

  return (
    <div>
      <div>
        <h2>Add Reports Form</h2>
        <DataForm onSubmit={handleSubmit} />
      </div>

      <div>
        <h2>Batch Details</h2>
        <BatchList idToken={auth.user?.id_token} />
      </div>
    </div>
  );
}
