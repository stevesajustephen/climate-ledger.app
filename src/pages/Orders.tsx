import React, { useEffect, useState } from "react";
import { fetchRetailerOrders, confirmOrderReceipt } from "../api/retailer.api";
import { useAuth } from "react-oidc-context";
import OrderList from "../components/OrderList";
import type { Order } from "../types/report";
import EmissionSummary from "../components/EmissionSummary";

export default function Orders({ retailerId }: { retailerId: string }) {
  const auth = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  const confirmedOrders = orders.filter((o) => o.status === "RECEIVED");

  const totalEmission = confirmedOrders.reduce(
    (sum, order) => sum + (order.totalOrderCo2Kg || 0),
    0,
  );

  const totalUnits = confirmedOrders.reduce(
    (sum, order) => sum + (order.orderQuantity || 0),
    0,
  );

  const avgCarbonPerUnit = totalUnits > 0 ? totalEmission / totalUnits : 0;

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
    productName: string,
  ) => {
    await confirmOrderReceipt(auth.user?.id_token as string, retailerId, {
      batchId,
      orderId,
      distanceKm,
      productName,
    });
    await loadData();
  };

  if (loading) return <div className="p-8">Loading your orders...</div>;

  return (
    <div>
      <EmissionSummary
        firstIndex={{
          label: "Total Emission",
          value: Number(totalEmission.toFixed(2)),
        }}
        secondIndex={{
          label: "Avg Carbon Per Unit",
          value: Number(avgCarbonPerUnit.toFixed(2)),
        }}
        thirdIndex={{
          label: "Total Units",
          value: Number(totalUnits.toFixed(2)),
        }}
      />
      <div className="p-4">
        <OrderList
          orders={orders}
          retailerId={retailerId}
          onConfirm={handleConfirm}
        />
      </div>
    </div>
  );
}
