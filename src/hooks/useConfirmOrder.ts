import { useState } from "react";
import { confirmOrderReceipt } from "../api/retailer.api";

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
    try {
      await confirmOrderReceipt(idToken, retailerId, params);
      onSuccess();
    } catch (err) {
      console.error("Confirmation error:", err);
      alert("Failed to confirm order receipt.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return { confirm, isSubmitting };
}
