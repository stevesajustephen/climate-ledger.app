import { useEffect, useState } from "react";
import { getBatches } from "../api/reports.api";
import type { Batch } from "../types/report";

type Props = {
  idToken?: string;
  refreshKey?: number;
  onAddBatch?: () => void;
  handleSummary: (total: number) => void;
};

export default function BatchList({
  idToken,
  refreshKey,
  onAddBatch,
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
          return total + record.total_carbon_kg;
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
              colSpan={6}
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
            <th>Total Carbon (KG)</th>
            <th>Factory</th>
            <th>Total kWh</th>
            <th>Total Units</th>
            <th>Grid Factor</th>
          </tr>
        </thead>

        <tbody>
          {batches.map((b) => (
            <tr key={b.pk}>
              <td>{b.pk}</td>
              <td>{b.total_carbon_kg}</td>
              <td>{b.factory_id}</td>
              <td>{b.total_kwh}</td>
              <td>{b.total_units}</td>
              <td>{b.grid_factor}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
