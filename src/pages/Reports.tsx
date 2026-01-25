/* eslint-disable @typescript-eslint/no-explicit-any */

import { useAuth } from "react-oidc-context";
import BatchList from "../components/BatchList";
import DataForm from "../components/DataForm";
import Modal from "../components/Modals";
import EmissionSummary from "../components/EmissionSummary";
import AllocateOrderForm from "../components/AllocateOrderForm";
import { useBatches } from "../hooks/useBatches";
import { useReportActions } from "../hooks/useReportActions";
import { useState } from "react";

export default function Reports() {
  const auth = useAuth();

  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = () => setRefreshKey((k) => k + 1);

  const { batches, loading, error, totalEmission } = useBatches(
    auth.user?.id_token,
    refreshKey,
  );

  const {
    showForm,
    setShowForm,
    showAllocateForm,
    setShowAllocateForm,
    handleReportSubmit,
    handleAllocationSubmit,
  } = useReportActions(auth.user?.id_token, triggerRefresh);

  if (!auth.isAuthenticated) return <h2>Please log in to view reports</h2>;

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
        secondIndex={{ label: "Total Produced", value: 0 }}
        thirdIndex={{ label: "Total Assigned", value: 0 }}
      />

      <BatchList
        batches={batches}
        loading={loading}
        error={error}
        onAddBatch={() => setShowForm(true)}
        onAddAllocate={(batchId) =>
          setShowAllocateForm({ show: true, batchId })
        }
      />
    </div>
  );
}
