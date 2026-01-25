/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { createReport, allocateOrder } from "../api/partner.api";
import { toast } from "react-toastify";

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

    const toastId = toast.loading("Saving batch details...");
    try {
      await createReport(data, idToken);
      toast.update(toastId, {
        render: "Batch added successfully",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      setShowForm(false);
      onUpdate();
    } catch (err) {
      console.error("Report Error:", err);
      toast.update(toastId, {
        render: "Failed to add batch. Please check your inputs.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };

  const handleAllocationSubmit = async (data: any) => {
    if (!idToken) return;

    const toastId = toast.loading("Allocating order...");
    try {
      await allocateOrder(data, idToken, showAllocateForm.batchId);
      toast.update(toastId, {
        render: "Order allocated successfully",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      setShowAllocateForm({ show: false, batchId: "" });
      onUpdate();
    } catch (err) {
      console.error("Allocation Error:", err);
      toast.update(toastId, {
        render: "Failed to allocate order. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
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
