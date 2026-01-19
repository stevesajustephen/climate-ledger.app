import React, { useEffect, useState } from "react";
import { fetchRetailerOrders, confirmOrderReceipt } from "../api/retailer.api";
import { useAuth } from "react-oidc-context";
import OrderList from "../components/OrderList"; // Adjust path as needed
import type { Order } from "../types/report";

export default function Orders({ retailerId }: { retailerId: string }) {
  const auth = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const data = await fetchRetailerOrders(
        auth.user?.id_token as string,
        retailerId,
      );
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [auth.user?.id_token, retailerId]);

  const handleConfirm = async (
    batchId: string,
    orderId: string,
    distanceKm: number,
  ) => {
    await confirmOrderReceipt(auth.user?.id_token as string, retailerId, {
      batchId,
      orderId,
      distanceKm,
    });
    // Re-fetch to show updated CO2 and "Verified" status
    await loadData();
  };

  if (loading) return <div className="p-8">Loading your orders...</div>;

  return (
    <div className="p-4">
      <OrderList
        orders={orders}
        retailerId={retailerId}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
