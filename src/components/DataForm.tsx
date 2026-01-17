// components/DataForm.tsx
import { useState } from "react";
import FileUpload from "./FileUpload";

type FormData = {
  batchId: string;
  factoryId: string;
  totalKwh: number;
  totalUnits: number;
  gridFactor: number;
  evidenceS3Url?: string;
};

type DataFormProps = {
  onSubmit: (data: FormData) => void;
  onCancel?: () => void;
};

export default function DataForm({ onSubmit, onCancel }: DataFormProps) {
  const [formData, setFormData] = useState<FormData>({
    batchId: "",
    factoryId: "",
    totalKwh: 0,
    totalUnits: 0,
    gridFactor: 0,
    evidenceS3Url: undefined,
  });

  const [uploading, setUploading] = useState(false);

  const resetForm = () => {
    setFormData({
      batchId: "",
      factoryId: "",
      totalKwh: 0,
      totalUnits: 0,
      gridFactor: 0,
      evidenceS3Url: undefined,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.evidenceS3Url) {
      alert("Please upload the evidence file first.");
      return;
    }
    onSubmit(formData);
    resetForm();
  };

  return (
    <div>
      <h3 style={{ marginBottom: "16px", textAlign: "center" }}>
        Create New Batch
      </h3>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <input
          type="text"
          placeholder="Batch ID"
          value={formData.batchId}
          onChange={(e) =>
            setFormData({ ...formData, batchId: e.target.value })
          }
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="text"
          placeholder="Factory ID"
          value={formData.factoryId}
          onChange={(e) =>
            setFormData({ ...formData, factoryId: e.target.value })
          }
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="number"
          placeholder="Total kWh"
          min="0"
          value={formData.totalKwh}
          onChange={(e) =>
            setFormData({
              ...formData,
              totalKwh: e.target.value === "" ? 0 : Number(e.target.value),
            })
          }
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="number"
          placeholder="Total Units"
          min="0"
          value={formData.totalUnits}
          onChange={(e) =>
            setFormData({
              ...formData,
              totalUnits: e.target.value === "" ? 0 : Number(e.target.value),
            })
          }
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <input
          type="number"
          placeholder="Grid Factor"
          step="0.01"
          min="0"
          value={formData.gridFactor}
          onChange={(e) =>
            setFormData({
              ...formData,
              gridFactor: e.target.value === "" ? 0 : Number(e.target.value),
            })
          }
          required
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <FileUpload
          folder="evidence"
          onUploadingChange={setUploading}
          onUploadComplete={(url) =>
            setFormData({ ...formData, evidenceS3Url: url })
          }
        />

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "8px",
            marginTop: "12px",
          }}
        >
          <button
            type="submit"
            disabled={uploading}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              backgroundColor: "#1e9420",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {uploading ? "Uploading..." : "Submit"}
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
