// types/report.ts
export type Batch = {
  pk: string;
  total_carbon_kg: number;
  factory_id: string;
  total_kwh: number;
  total_units: number;
  grid_factor: number;
  evidence_s3_url?: string;
  created_at: string;
};

export type ReportPayload = {
  batchId: string;
  factoryId: string;
  totalKwh: number;
  totalUnits: number;
  gridFactor: number;
  evidenceS3Url: string;
};

export type AllocOrderPayload = {
  orderId: string;
  retailerId: string;
  orderQuantity: number;
  unitWeight: number;
  destination: string;
};
