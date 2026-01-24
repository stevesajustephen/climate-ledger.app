import { useEffect, useState } from "react";
import { getBatches } from "../api/partner.api";
import type { Batch } from "../types/report";

export function useBatches(idToken?: string, refreshKey?: number) {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const totalEmission = batches.reduce((sum, b) => sum + b.totalCarbonKg, 0);

  useEffect(() => {
    if (!idToken) return;

    const fetchBatches = async () => {
      try {
        setLoading(true);
        const data = await getBatches(idToken);
        setBatches(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load batches");
      } finally {
        setLoading(false);
      }
    };

    fetchBatches();
  }, [idToken, refreshKey]);

  return { batches, loading, error, totalEmission };
}
