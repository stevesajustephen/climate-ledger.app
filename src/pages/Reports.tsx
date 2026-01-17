// pages/Reports.tsx
import DataForm from "../components/DataForm";
import { useAuth } from "react-oidc-context";
import { createReport } from "../api/reports.api";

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
      <h2>Reports</h2>
      <DataForm onSubmit={handleSubmit} />
    </div>
  );
}
