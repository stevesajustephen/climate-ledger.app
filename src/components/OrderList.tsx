import React, { useState } from "react";
import type { Order } from "../types/report";
import Modal from "./Modals"; // Adjust path to your Modal.tsx

interface OrderListProps {
  orders: Order[];
  retailerId: string;
  onConfirm: (
    batchId: string,
    orderId: string,
    distance: number,
    productNmae: string,
  ) => Promise<void>;
}

export default function OrderList({
  orders,
  retailerId,
  onConfirm,
}: OrderListProps) {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [distance, setDistance] = useState<string>("");
  const [productName, setProductName] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!selectedOrder || !distance || !productName) return;

    setIsSubmitting(true);
    try {
      const cleanBatchId = selectedOrder.pk.replace("BATCH#", "");
      await onConfirm(
        cleanBatchId,
        selectedOrder.order_id,
        Number(distance),
        productName,
      );
      setSelectedOrder(null);
      setDistance("");
    } catch (err) {
      console.error(err);
      alert("Update failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="batch-table-wrapper">
      <table className="batch-table">
        <thead>
          <tr className="table-header-row">
            <th colSpan={12} style={{ textAlign: "center", padding: "10px" }}>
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
                  Total: {orders.length}
                </span>
              </div>
            </th>
          </tr>
          <tr>
            <th>Order ID</th>
            <th>Batch Ref</th>
            <th>Date Allocated</th>
            <th>Quantity</th>
            <th>Production Carbon (kg)</th>
            <th>Transport Carbon (kg)</th>
            <th>Total Carbon (kg)</th>
            <th>Destination</th>
            <th>Partner ID</th>
            <th>Status</th>
            <th>Actions</th>
            <th>Passport</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={`${order.pk}-${order.sk}`}>
              <td style={{ fontWeight: "bold" }}>{order.order_id}</td>
              <td>{order.pk.replace("BATCH#", "")}</td>
              <td>{new Date(order.created_at).toLocaleDateString()}</td>
              <td>{order.order_quantity}</td>
              <td style={{ color: "#059669", fontWeight: "bold" }}>
                {order.production_co2_kg.toFixed(2)}
              </td>

              <td style={{ color: "#059669", fontWeight: "bold" }}>
                {order.transport_co2_kg && order.transport_co2_kg.toFixed(2)}
              </td>

              <td style={{ color: "#b91b1bff", fontWeight: "bold" }}>
                {order.total_order_co2_kg &&
                  order.total_order_co2_kg.toFixed(2)}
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
                    onClick={() => setSelectedOrder(order)}
                    style={{
                      backgroundColor: "#059669",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                    }}
                  >
                    Confirm
                  </button>
                ) : (
                  <span
                    style={{
                      color: "#6b7280",
                      fontSize: "0.8rem",
                      fontWeight: "bold",
                    }}
                  >
                    Verified ✓<button>view</button>
                  </span>
                )}
              </td>

              <td>
                {order.status === "RECEIVED" ? (
                  <button
                    onClick={() => setSelectedOrder(order)}
                    style={{
                      border: "none",
                      borderRadius: "4px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                    }}
                  >
                    {`View/Publish QR.${order.public_slug ? order.public_slug : ""}`}
                  </button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* --- USING YOUR REUSABLE MODAL --- */}
      {selectedOrder && (
        <Modal onClose={() => setSelectedOrder(null)}>
          <div style={{ textAlign: "left" }}>
            <h2 style={{ marginTop: 0, color: "#111827" }}>
              Finalize Order Receipt
            </h2>
            <p style={{ color: "#4b5563", fontSize: "0.9rem" }}>
              Confirming receipt for <strong>{selectedOrder.order_id}</strong>.
              This will calculate the logistics carbon footprint based on
              distance.
            </p>

            <div style={{ marginTop: "24px" }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                Transport Distance (km)
              </label>
              <input
                type="number"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                placeholder="Enter kilometers traveled..."
                style={{
                  width: "90%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  fontSize: "1rem",
                }}
                autoFocus
              />

              <label
                style={{
                  display: "block",
                  marginBottom: "8px",
                  fontWeight: 600,
                }}
              >
                Product Name
              </label>
              <input
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Enter Product Name..."
                style={{
                  width: "90%",
                  padding: "12px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  fontSize: "1rem",
                }}
                autoFocus
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "12px",
                marginTop: "32px",
              }}
            >
              <button
                onClick={() => setSelectedOrder(null)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  backgroundColor: "#fff",
                  cursor: "pointer",
                }}
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!distance || isSubmitting}
                style={{
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "none",
                  backgroundColor: "#059669",
                  color: "#fff",
                  cursor: !distance || isSubmitting ? "not-allowed" : "pointer",
                  opacity: !distance || isSubmitting ? 0.6 : 1,
                  fontWeight: "bold",
                }}
              >
                {isSubmitting ? "Processing..." : "Confirm & Finalize"}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
