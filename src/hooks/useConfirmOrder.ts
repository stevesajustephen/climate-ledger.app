import { useState } from "react";
import { confirmOrderReceipt } from "../api/retailer.api";
import { toast } from "react-toastify";

export function useConfirmOrder(
  idToken: string | undefined,
  retailerId: string,
) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const confirm = async (
    params: {
      batchId: string;
      orderId: string;
      distanceKm: number;
      productName: string;
    },
    onSuccess: () => void,
  ) => {
    if (!idToken) return;
    setIsSubmitting(true);
    const toastId = toast.loading("Allocating order...");
    try {
      toast.update(toastId, {
        render: "Order allocated successfully",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      await confirmOrderReceipt(idToken, retailerId, params);
      onSuccess();
    } catch (err) {
      console.error("Confirmation error:", err);
      toast.update(toastId, {
        render: "Failed to allocate order. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { confirm, isSubmitting };
}
