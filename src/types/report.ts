// types/report.ts
export type Batch = {
  id: string;
  totalCarbonKg: number;
  factoryId: string;
  totalKwh: number;
  totalUnits: number;
  remainingUnits: number;
  gridFactor: number;
  evidenceS3Url?: string;
  createdAt: string;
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

export type Order = {
  batchId: string;
  sk: string;
  orderQuantity: number;
  orderId: string;
  createdAt: string;
  productionCo2Kg: number;
  transportCo2Kg?: number;
  totalOrderCo2Kg?: number;
  destination?: string;
  partnerId: string;
  status: string;
  publicSlug?: string;
};
