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
};

export default function DataForm({ onSubmit }: DataFormProps) {
  const [formData, setFormData] = useState<FormData>({
    batchId: "",
    factoryId: "",
    totalKwh: 0,
    totalUnits: 0,
    gridFactor: 0,
    evidenceS3Url: undefined,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!formData.evidenceS3Url) {
          alert("Please upload the evidence file first.");
          return;
        }
        onSubmit(formData);
      }}
    >
      <div>
        <label>Batch ID:</label>
        <input
          type="text"
          value={formData.batchId}
          onChange={(e) =>
            setFormData({ ...formData, batchId: e.target.value })
          }
          required
        />
      </div>

      <div>
        <label>Factory ID:</label>
        <input
          type="text"
          value={formData.factoryId}
          onChange={(e) =>
            setFormData({ ...formData, factoryId: e.target.value })
          }
          required
        />
      </div>

      <div>
        <label>Total kWh:</label>
        <input
          type="number"
          value={formData.totalKwh}
          onChange={(e) =>
            setFormData({ ...formData, totalKwh: Number(e.target.value) })
          }
          required
        />
      </div>

      <div>
        <label>Total Units:</label>
        <input
          type="number"
          value={formData.totalUnits}
          onChange={(e) =>
            setFormData({ ...formData, totalUnits: Number(e.target.value) })
          }
          required
        />
      </div>

      <div>
        <label>Grid Factor:</label>
        <input
          type="number"
          step="0.01"
          value={formData.gridFactor}
          onChange={(e) =>
            setFormData({ ...formData, gridFactor: Number(e.target.value) })
          }
          required
        />
      </div>

      <div>
        <label>Evidence File:</label>
        <FileUpload
          folder="reports"
          onUploadComplete={(url) => {
            setFormData({ ...formData, evidenceS3Url: url });
          }}
        />
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}
