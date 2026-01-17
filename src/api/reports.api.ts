import { AWS_CONFIG } from "../config/constants";

export type ReportPayload = {
  batchId: string;
  factoryId: string;
  totalKwh: number;
  totalUnits: number;
  gridFactor: number;
  evidenceS3Url: string;
};

export async function createReport(payload: ReportPayload, idToken = "") {
  const response = await fetch(
    `${AWS_CONFIG.API_BASE_URL}/${AWS_CONFIG.STAGE}/climate-ledger`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        authorization: idToken,
      },
      body: JSON.stringify(payload),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to create report: ${errorText}`);
  }

  return response.json();
}

export async function getBatches(idToken: string) {
  const res = await fetch(
    `${AWS_CONFIG.API_BASE_URL}/${AWS_CONFIG.STAGE}/climate-ledger`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        authorization: idToken,
      },
    },
  );

  if (!res.ok) {
    throw new Error("Failed to fetch batches");
  }

  return res.json();
}
