/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { createReport, allocateOrder } from "../api/partner.api";

export function useReportActions(
  idToken: string | undefined,
  onUpdate: () => void,
) {
  const [showForm, setShowForm] = useState(false);
  const [showAllocateForm, setShowAllocateForm] = useState({
    show: false,
    batchId: "",
  });

  const handleReportSubmit = async (data: any) => {
    if (!idToken) return;
    try {
      await createReport(data, idToken);
      alert("Batch added successfully");
      setShowForm(false);
      onUpdate();
    } catch (err) {
      console.log(err);

      alert("Failed to submit batch");
    }
  };

  const handleAllocationSubmit = async (data: any) => {
    if (!idToken) return;
    try {
      await allocateOrder(data, idToken, showAllocateForm.batchId);
      alert("Order added successfully");
      setShowAllocateForm({ show: false, batchId: "" });
      onUpdate();
    } catch (err) {
      console.log(err);
      alert("Failed to submit allocation");
    }
  };

  return {
    showForm,
    setShowForm,
    showAllocateForm,
    setShowAllocateForm,
    handleReportSubmit,
    handleAllocationSubmit,
  };
}
