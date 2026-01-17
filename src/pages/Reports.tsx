// pages/Reports.tsx
import { useState } from "react";
import { useAuth } from "react-oidc-context";
import BatchList from "../components/BatchList";
import DataForm from "../components/DataForm";
import { createReport } from "../api/reports.api";
import Modal from "../components/Modals";
import EmissionSummary from "../components/EmissionSummary";

export default function Reports() {
  const auth = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [totalEmission, setTotalEmission] = useState(0);

  if (!auth.isAuthenticated) {
    return <h2>Please log in to view reports</h2>;
  }

  const handleSummary = (totalEmission = 0) => {
    setTotalEmission(totalEmission);
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    if (!auth.user?.id_token) return;

    try {
      await createReport(data, auth.user.id_token);
      alert("Batch added successfully");
      setShowForm(false);
      setRefreshKey((k) => k + 1); // refresh list
    } catch (err) {
      console.error(err);
      alert("Failed to submit batch");
    }
  };

  return (
    <div>
      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <DataForm
            onSubmit={handleSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>
      )}
      <EmissionSummary
        totalEmission={totalEmission}
        totalProduced={5}
        totalAssigned={5}
      />
      <BatchList
        idToken={auth.user?.id_token}
        refreshKey={refreshKey}
        onAddBatch={() => setShowForm(true)}
        handleSummary={handleSummary}
      />
    </div>
  );
}
