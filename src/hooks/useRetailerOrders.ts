import { useState, useEffect, useMemo } from "react";
import { fetchRetailerOrders } from "../api/retailer.api";
import type { Order } from "../types/report";

export function useRetailerOrders(
  idToken: string | undefined,
  retailerId: string,
  refreshKey: number,
) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!idToken) return;
      try {
        setLoading(true);
        const data = await fetchRetailerOrders(idToken, retailerId);
        setOrders(data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [idToken, retailerId, refreshKey]);

  const stats = useMemo(() => {
    const confirmed = orders.filter((o) => o.status === "RECEIVED");
    const totalEmission = confirmed.reduce(
      (sum, o) => sum + (o.totalOrderCo2Kg || 0),
      0,
    );
    const totalUnits = confirmed.reduce(
      (sum, o) => sum + (o.orderQuantity || 0),
      0,
    );
    const avgCarbon = totalUnits > 0 ? totalEmission / totalUnits : 0;

    return { totalEmission, totalUnits, avgCarbon };
  }, [orders]);

  return { orders, loading, stats };
}
