import { useEffect, useState } from "react";
import { getBatches } from "../api/partner.api";
import type { Batch } from "../types/report";

type Props = {
  idToken?: string;
  refreshKey?: number;
  onAddBatch?: () => void;
  onAddAllocate: (batchId: string) => void;
  handleSummary: (total: number) => void;
};

export default function BatchList({
  idToken,
  refreshKey,
  onAddBatch,
  onAddAllocate,
  handleSummary,
}: Props) {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!idToken) return;

    const fetchBatches = async () => {
      try {
        const data = await getBatches(idToken);
        setBatches(data);
        const totalEmissions = data.reduce((total: number, record: Batch) => {
          return total + record.totalCarbonKg;
        }, 0);
        handleSummary(totalEmissions);
      } catch (err) {
        console.log(err);
        setError("Failed to load batches");
      } finally {
        setLoading(false);
      }
    };

    fetchBatches();
  }, [idToken, refreshKey]);

  if (loading) return <p>Loading batches...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="batch-table-wrapper">
      <table className="batch-table">
        <thead>
          <tr className="table-header-row">
            <th
              colSpan={10}
              style={{
                textAlign: "center",
                fontSize: "1.2rem",
                padding: "0",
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
                <span>Batch Details</span>
                {onAddBatch && (
                  <button
                    onClick={onAddBatch}
                    style={{
                      backgroundColor: "#1f2937",
                      color: "#fff",
                      border: "none",
                      borderRadius: "4px",
                      padding: "6px 12px",
                      cursor: "pointer",
                    }}
                  >
                    Add Batch
                  </button>
                )}
              </div>
            </th>
          </tr>

          <tr>
            <th>Batch ID</th>
            <th>Created At</th>
            <th>Total Carbon (KG)</th>
            <th>Factory</th>
            <th>Total kWh</th>
            <th>Total Units</th>
            <th>Grid Factor</th>
            <th>Uploaded Doc</th>
            <th>Order Allocations</th>
          </tr>
        </thead>

        <tbody>
          {batches.map((batch) => (
            <tr key={batch.id}>
              <td>{batch.id}</td>
              <td>{batch.createdAt}</td>
              <td>{batch.totalCarbonKg}</td>
              <td>{batch.factoryId}</td>
              <td>{batch.totalKwh}</td>
              <td>{batch.totalUnits}</td>
              <td>{batch.gridFactor}</td>
              <td>
                <a target="_blank" href={batch.evidenceS3Url}>
                  Doc URL
                </a>
              </td>
              <td>
                <span>
                  <button
                    onClick={() => {
                      onAddAllocate(batch.id);
                    }}
                  >
                    +
                  </button>
                </span>
                <span>
                  <button>view</button>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
