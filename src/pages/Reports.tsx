/* eslint-disable @typescript-eslint/no-explicit-any */
// pages/Reports.tsx
import { useState, useEffect } from "react";
import { useAuth } from "react-oidc-context";
import BatchList from "../components/BatchList";
import DataForm from "../components/DataForm";
import Modal from "../components/Modals";
import EmissionSummary from "../components/EmissionSummary";
import AllocateOrderForm from "../components/AllocateOrderForm";
import { createReport, allocateOrder } from "../api/partner.api";
import { useBatches } from "../hooks/useBatches";

export default function Reports() {
  const auth = useAuth();
  const [showForm, setShowForm] = useState(false);
  const [showAllocateForm, setShowAllocateForm] = useState({
    show: false,
    batchId: "",
  });
  const [refreshKey, setRefreshKey] = useState(0);
  const [totalEmission, setTotalEmission] = useState(0);

  const {
    batches,
    loading,
    error,
    totalEmission: hookTotalEmission,
  } = useBatches(auth.user?.id_token, refreshKey);

  useEffect(() => {
    setTotalEmission(hookTotalEmission);
  }, [hookTotalEmission]);

  if (!auth.isAuthenticated) {
    return <h2>Please log in to view reports</h2>;
  }

  const handleReportSubmit = async (data: any) => {
    if (!auth.user?.id_token) return;

    try {
      await createReport(data, auth.user.id_token);
      alert("Batch added successfully");
      setShowForm(false);
      setRefreshKey((k) => k + 1); // trigger refetch
    } catch (err) {
      console.error(err);
      alert("Failed to submit batch");
    }
  };

  const handleAllocationSubmit = async (data: any) => {
    if (!auth.user?.id_token) return;

    try {
      await allocateOrder(data, auth.user.id_token, showAllocateForm.batchId);
      alert("Order added successfully");
      setShowAllocateForm({ show: false, batchId: "" });
      setRefreshKey((k) => k + 1);
    } catch (err) {
      console.error(err);
      alert("Failed to submit allocation");
    }
  };

  return (
    <div>
      {/* Create Batch Modal */}
      {showForm && (
        <Modal onClose={() => setShowForm(false)}>
          <DataForm
            onSubmit={handleReportSubmit}
            onCancel={() => setShowForm(false)}
          />
        </Modal>
      )}

      {/* Allocate Order Modal */}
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

      {/* Summary */}
      <EmissionSummary
        firstIndex={{ label: "Total Emission", value: totalEmission }}
        secondIndex={{ label: "Total Produced", value: 0 }}
        thirdIndex={{ label: "Total Assigned", value: 0 }}
      />

      {/* Batch Table */}
      <BatchList
        batches={batches}
        loading={loading}
        error={error}
        onAddBatch={() => setShowForm(true)}
        onAddAllocate={(batchId: string) =>
          setShowAllocateForm({ show: true, batchId })
        }
      />
    </div>
  );
}
