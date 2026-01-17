// components/BatchList.tsx
import { useEffect, useState } from "react";
import { getBatches } from "../api/reports.api";
import type { Batch } from "../types/report";

type Props = {
  idToken?: string;
};

export default function BatchList({ idToken }: Props) {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!idToken) return;

    const fetchBatches = async () => {
      try {
        const data = await getBatches(idToken);
        setBatches(data);
      } catch (err) {
        console.log(err);
        setError("Failed to load batches");
      } finally {
        setLoading(false);
      }
    };

    fetchBatches();
  }, [idToken]);

  if (loading) return <p>Loading batches...</p>;
  if (error) return <p>{error}</p>;

  if (!batches.length) {
    return <p>No batches found</p>;
  }

  return (
    <table>
      <thead>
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
  );
}
