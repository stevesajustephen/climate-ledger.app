// pages/Reports.tsx
import { useState } from "react";
import { useAuth } from "react-oidc-context";
import BatchList from "../components/BatchList";
import DataForm from "../components/DataForm";
import { allocateOrder, createReport } from "../api/partner.api";
import Modal from "../components/Modals";
import EmissionSummary from "../components/EmissionSummary";
import AllocateOrderForm from "../components/AllocateOrderForm";

export default function Reports() {
  const auth = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [showAllocateForm, setShowAllocateForm] = useState({
    show: false,
    batchId: "",
  });
  const [refreshKey, setRefreshKey] = useState(0);
  const [totalEmission, setTotalEmission] = useState(0);

  if (!auth.isAuthenticated) {
    return <h2>Please log in to view reports</h2>;
  }

  const handleSummary = (totalEmission = 0) => {
    setTotalEmission(totalEmission);
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleReportSubmit = async (data: any) => {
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

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleAllocationSubmit = async (data: any) => {
    if (!auth.user?.id_token) return;

    try {
      await allocateOrder(data, auth.user.id_token, showAllocateForm.batchId);
      alert("Order added successfully");
      setShowAllocateForm({ show: false, batchId: "" });
      setRefreshKey((k) => k + 1); // refresh list
    } catch (err) {
      console.error(err);
      alert("Failed to submit allocation");
    }
  };

  return (
    <div>
      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <DataForm
            onSubmit={handleReportSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>
      )}

      {showAllocateForm.show && (
        <Modal
          onClose={() => setShowAllocateForm({ show: false, batchId: "" })}
        >
          <AllocateOrderForm
            onSubmit={handleAllocationSubmit}
            batchId={showAllocateForm.batchId}
            onCancel={() => setShowAllocateForm({ show: false, batchId: "" })}
          />
        </Modal>
      )}
      <EmissionSummary
        firstIndex={{ label: "Total Emission", value: totalEmission }}
        secondIndex={{ label: "Total Produced", value: 10 }}
        thirdIndex={{ label: "Total Assigned", value: 10 }}
      />
      <BatchList
        idToken={auth.user?.id_token}
        refreshKey={refreshKey}
        onAddBatch={() => setShowForm(true)}
        onAddAllocate={(batchId: string) =>
          setShowAllocateForm({ show: true, batchId })
        }
        handleSummary={handleSummary}
      />
    </div>
  );
}
