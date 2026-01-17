// types/report.ts
export type Batch = {
  pk: string;
  total_carbon_kg: number;
  factory_id: string;
  total_kwh: number;
  total_units: number;
  grid_factor: number;
  evidenceS3url?: string;
};
