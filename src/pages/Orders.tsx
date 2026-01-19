// src/pages/RetailerOrders.tsx
import React, { useEffect, useState } from "react";
import { fetchRetailerOrders } from "../api/retailer.api";
import { useAuth } from "react-oidc-context";
import type { Order } from "../types/report";

export default function Orders({ retailerId }: { retailerId: string }) {
  const auth = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRetailerOrders(auth.user?.id_token as string, retailerId)
      .then((data) => {
        setOrders(data);
        console.log(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [auth.user?.id_token, retailerId]);

  function onConfirmReceipt(orderpk: string, ordersk: string) {
    console.log(orderpk, ordersk);
  }

  if (loading) return <div className="p-8">Loading your orders...</div>;

  return (
    <div className="batch-table-wrapper">
      <table className="batch-table">
        <thead>
          <tr className="table-header-row">
            <th
              colSpan={9}
              style={{
                textAlign: "center",
                fontSize: "1.2rem",
                padding: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span>&nbsp;</span>
                <span>Order Ledger: {retailerId}</span>
                <span style={{ fontSize: "0.9rem", opacity: 0.8 }}>
                  Total Orders: {orders.length}
                </span>
              </div>
            </th>
          </tr>

          <tr>
            <th>Order ID</th>
            <th>Batch Ref</th>
            <th>Date Allocated</th>
            <th>Quantity</th>
            <th>Carbon (kg CO2e)</th>
            <th>Destination</th>
            <th>Partner ID</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {orders.map((order: Order) => (
            <tr key={`${order.pk}-${order.sk}`}>
              <td style={{ fontWeight: "bold" }}>{order.order_id}</td>
              <td>{order.pk.replace("BATCH#", "")}</td>
              <td>{new Date(order.created_at).toLocaleDateString()}</td>
              <td>{order.order_quantity}</td>
              <td style={{ color: "#059669", fontWeight: "bold" }}>
                {order.production_co2_kg.toFixed(2)}
              </td>
              <td>{order.destination}</td>
              <td>{order.partner_id}</td>
              <td>
                <span className={`status-badge ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </td>
              <td>
                {order.status !== "RECEIVED" ? (
                  <button
                    onClick={() => onConfirmReceipt(order.pk, order.sk)}
                    style={{
                      backgroundColor: "#059669",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "4px 8px",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                    }}
                  >
                    Confirm
                  </button>
                ) : (
                  <span style={{ color: "#6b7280", fontSize: "0.8rem" }}>
                    Verified ✓
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
