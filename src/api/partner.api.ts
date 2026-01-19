import { AWS_CONFIG } from "../config/constants";
import type { AllocOrderPayload, ReportPayload } from "../types/report";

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

export async function allocateOrder(
  payload: AllocOrderPayload,
  idToken = "",
  batchId = "",
) {
  const id = batchId.split("#")[1];
  console.log("payload is ", payload, "id is ", id, batchId);
  const response = await fetch(
    `${AWS_CONFIG.API_BASE_URL}/${AWS_CONFIG.STAGE}/climate-ledger/${id}/allocations`,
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
