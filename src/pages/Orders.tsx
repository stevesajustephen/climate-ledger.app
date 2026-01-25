import { useState } from "react";
import { useAuth } from "react-oidc-context";
import OrderList from "../components/OrderList";
import EmissionSummary from "../components/EmissionSummary";
import { useRetailerOrders } from "../hooks/useRetailerOrders";
import { useConfirmOrder } from "../hooks/useConfirmOrder";

export default function Orders({ retailerId }: { retailerId: string }) {
  const auth = useAuth();
  const [refreshKey, setRefreshKey] = useState(0);

  // Hook 1: Fetching & Data Logic
  const { orders, loading, stats } = useRetailerOrders(
    auth.user?.id_token,
    retailerId,
    refreshKey,
  );

  // Hook 2: Action Logic
  const { confirm, isSubmitting } = useConfirmOrder(
    auth.user?.id_token,
    retailerId,
  );

  const handleConfirm = async (
    batchId: string,
    orderId: string,
    distanceKm: number,
    productName: string,
  ) => {
    await confirm(
      { batchId, orderId, distanceKm, productName },
      () => setRefreshKey((prev) => prev + 1), // Trigger re-fetch
    );
  };

  if (loading)
    return <div className="p-8 font-medium">Loading ledger data...</div>;

  return (
    <div className="orders-container">
      <EmissionSummary
        firstIndex={{
          label: "Total Emission (kg)",
          value: Number(stats.totalEmission.toFixed(2)),
        }}
        secondIndex={{
          label: "Avg Carbon / Unit",
          value: Number(stats.avgCarbon.toFixed(2)),
        }}
        thirdIndex={{
          label: "Total Units Verified",
          value: stats.totalUnits,
        }}
      />

      <div className="p-4">
        <OrderList
          orders={orders}
          retailerId={retailerId}
          onConfirm={handleConfirm}
        />
      </div>

      {isSubmitting && (
        <div className="fixed inset-0 bg-white/50 flex items-center justify-center z-50">
          <p className="font-bold text-green-700">Recalculating Footprint...</p>
        </div>
      )}
    </div>
  );
}
