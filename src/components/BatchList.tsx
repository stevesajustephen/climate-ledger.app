import { useMemo } from "react";
import type { Batch } from "../types/report";

type Props = {
  batches: Batch[];
  loading: boolean;
  error: string | null;
  onAddBatch?: () => void;
  onAddAllocate: (batchId: string) => void;
};

export default function BatchList({
  batches,
  loading,
  error,
  onAddBatch,
  onAddAllocate,
}: Props) {
  const sortedBatches = useMemo(() => {
    if (!batches) return [];

    return [...batches].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      return dateB - dateA;
    });
  }, [batches]);
  if (loading) return <p>Loading batches...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="batch-table-wrapper">
      <table className="batch-table">
        <thead>
          <tr className="table-header-row">
            <th colSpan={10} style={{ textAlign: "center", padding: "0" }}>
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
            <th>Total Units(Remaining / Produced)</th>
            <th>Grid Factor</th>
            <th>Uploaded Doc</th>
            <th>Order Allocations</th>
          </tr>
        </thead>

        <tbody>
          {sortedBatches.map((batch) => (
            <tr key={batch.id}>
              <td>{batch.id}</td>
              <td>{batch.createdAt}</td>
              <td>{batch.totalCarbonKg}</td>
              <td>{batch.factoryId}</td>
              <td>{batch.totalKwh}</td>
              <td>
                {batch.remainingUnits} / {batch.totalUnits}
              </td>
              <td>{batch.gridFactor}</td>
              <td>
                <a target="_blank" href={batch.evidenceS3Url}>
                  Doc URL
                </a>
              </td>
              <td>
                <button onClick={() => onAddAllocate(batch.id)}>+</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
