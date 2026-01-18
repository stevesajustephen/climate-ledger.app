// components/DataForm.tsx
import { useState } from "react";

type AllocateOrderData = {
  batchId: string;
  orderId: string;
  retailerId: string;
  orderQuantity: number;
  unitWeight: number;
  destination: string;
};

type AllocateOrderFormProps = {
  onSubmit: (data: AllocateOrderData) => void;
  onCancel?: () => void;
  batchId: string;
};

export default function AllocateOrderForm({
  onSubmit,
  onCancel,
  batchId,
}: AllocateOrderFormProps) {
  console.log(batchId);
  const [formData, setFormData] = useState<AllocateOrderData>({
    batchId,
    orderId: "",
    retailerId: "",
    orderQuantity: 0,
    unitWeight: 0,
    destination: "",
  });

  const resetForm = () => {
    setFormData({
      batchId,
      orderId: "",
      retailerId: "",
      orderQuantity: 0,
      unitWeight: 0,
      destination: "",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    resetForm();
  };

  const inputStyle = {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "100%",
  };

  return (
    <div>
      <h3 style={{ marginBottom: "16px", textAlign: "center" }}>
        Create New Allocation
      </h3>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
        }}
      >
        {/* Two-column layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "30% 60%",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <label htmlFor="batchId">Batch ID:</label>
          <input
            id="batchId"
            type="text"
            value={formData.batchId}
            onChange={(e) =>
              setFormData({ ...formData, batchId: e.target.value })
            }
            required
            style={inputStyle}
            disabled
          />

          <label htmlFor="orderId">Order ID:</label>
          <input
            id="orderId"
            type="text"
            value={formData.orderId}
            onChange={(e) =>
              setFormData({ ...formData, orderId: e.target.value })
            }
            required
            style={inputStyle}
          />

          <label htmlFor="retailerId">Retailer ID:</label>
          <input
            id="retailerId"
            type="text"
            value={formData.retailerId}
            onChange={(e) =>
              setFormData({
                ...formData,
                retailerId: e.target.value,
              })
            }
            required
            style={inputStyle}
          />

          <label htmlFor="orderQuantity">Order Qty:</label>
          <input
            id="orderQuantity"
            type="number"
            min={1}
            value={formData.orderQuantity}
            onChange={(e) =>
              setFormData({
                ...formData,
                orderQuantity:
                  e.target.value === "" ? 0 : Number(e.target.value),
              })
            }
            required
            style={inputStyle}
          />

          <label htmlFor="unitWeight">Unit Weight:</label>
          <input
            id="unitWeight"
            type="number"
            step="0.01"
            min={0.1}
            value={formData.unitWeight}
            onChange={(e) =>
              setFormData({
                ...formData,
                unitWeight: e.target.value === "" ? 0 : Number(e.target.value),
              })
            }
            required
            style={inputStyle}
          />

          <label htmlFor="destination">Destination:</label>
          <input
            id="destination"
            type="text"
            value={formData.destination}
            onChange={(e) =>
              setFormData({
                ...formData,
                destination: e.target.value,
              })
            }
            required
            style={inputStyle}
          />
        </div>

        {/* Buttons */}
        <div
          style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}
        >
          <button
            type="submit"
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#1e9420",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Submit
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              style={{
                padding: "8px 16px",
                borderRadius: "6px",
                border: "1px solid #ccc",
                backgroundColor: "#fff",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
