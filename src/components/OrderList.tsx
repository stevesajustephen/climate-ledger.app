import { useMemo, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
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
  const [selectedQR, setSelectedQR] = useState<string | undefined>(undefined);
  const [distance, setDistance] = useState<string>("");
  const [productName, setProductName] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sortedOrders = useMemo(() => {
    if (!orders) return [];

    return [...orders].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateB - dateA;
    });
  }, [orders]);

  const handleSubmit = async () => {
    if (!selectedOrder || !distance || !productName) return;

    setIsSubmitting(true);
    try {
      const cleanBatchId = selectedOrder.batchId.replace("BATCH#", "");
      await onConfirm(
        cleanBatchId,
        selectedOrder.orderId,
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
          {sortedOrders.map((order) => (
            <tr key={`${order.batchId}-${order.sk}`}>
              <td style={{ fontWeight: "bold" }}>{order.orderId}</td>
              <td>{order.batchId.replace("BATCH#", "")}</td>
              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              <td>{order.orderQuantity}</td>
              <td style={{ color: "#059669", fontWeight: "bold" }}>
                {order.productionCo2Kg.toFixed(2)}
              </td>

              <td style={{ color: "#059669", fontWeight: "bold" }}>
                {order.transportCo2Kg && order.transportCo2Kg.toFixed(2)}
              </td>

              <td style={{ color: "#b91b1bff", fontWeight: "bold" }}>
                {order.totalOrderCo2Kg && order.totalOrderCo2Kg.toFixed(2)}
              </td>
              <td>{order.destination}</td>
              <td>{order.partnerId}</td>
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
                    onClick={() => setSelectedQR(order.publicSlug)}
                    style={{
                      border: "none",
                      borderRadius: "4px",
                      padding: "6px 12px",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                    }}
                  >
                    {`QR Code ${order.publicSlug ? order.publicSlug : ""}`}
                  </button>
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Confirm Modal */}
      {selectedOrder && (
        <Modal onClose={() => setSelectedOrder(null)}>
          <div style={{ textAlign: "left" }}>
            <h2 style={{ marginTop: 0, color: "#111827" }}>
              Finalize Order Receipt
            </h2>
            <p style={{ color: "#4b5563", fontSize: "0.9rem" }}>
              Confirming receipt for <strong>{selectedOrder.orderId}</strong>.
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

      {/* QR Modal */}
      {selectedQR && (
        <Modal onClose={() => setSelectedQR(undefined)}>
          <div
            style={{
              textAlign: "center",
              fontFamily: "sans-serif",
              padding: "10px",
            }}
          >
            {/* 1. Header */}
            <h2
              style={{
                marginTop: 0,
                color: "#111827",
                fontSize: "1.5rem",
                marginBottom: "8px",
              }}
            >
              Public QR Link
            </h2>
            <p
              style={{
                color: "#6b7280",
                fontSize: "0.9rem",
                marginBottom: "24px",
              }}
            >
              Share this link or scan the code to view the sustainability
              passport.
            </p>

            <div
              style={{
                padding: "20px",
                backgroundColor: "#fff",
                border: "1px solid #eee",
                borderRadius: "12px",
                display: "inline-block",
                boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
                marginBottom: "20px",
              }}
            >
              <QRCodeSVG
                value={`${window.location.origin}/verify/${selectedQR}`}
                size={180}
                level="H" // High error correction (makes it easier to scan)
                includeMargin={true}
              />
            </div>

            {/* 2. Link Preview Box */}
            <div
              style={{
                backgroundColor: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
                padding: "12px",
                marginBottom: "24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "#9ca3af",
                  fontWeight: "bold",
                  textTransform: "uppercase",
                }}
              >
                Passport URL
              </span>
              <a
                href={`${window.location.origin}/verify/${selectedQR}`}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#2563eb",
                  textDecoration: "none",
                  fontSize: "0.95rem",
                  fontWeight: "500",
                  wordBreak: "break-all",
                }}
              >
                {window.location.origin}/verify/{selectedQR}
              </a>
            </div>

            {/* 3. Footer Actions */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "12px",
                marginTop: "20px",
                borderTop: "1px solid #f3f4f6",
                paddingTop: "20px",
              }}
            >
              <button
                onClick={() => {
                  navigator.clipboard.writeText(
                    `${window.location.origin}/verify/${selectedQR}`,
                  );
                  alert("Link copied to clipboard!");
                }}
                style={{
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "none",
                  backgroundColor: "#2d6a4f", // Same green as your passport
                  color: "#fff",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Copy Link
              </button>

              <button
                onClick={() => setSelectedQR(undefined)}
                style={{
                  padding: "10px 20px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  backgroundColor: "#fff",
                  color: "#374151",
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
