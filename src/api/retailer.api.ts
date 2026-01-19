import { AWS_CONFIG } from "../config/constants";

export async function fetchRetailerOrders(idToken: string, retailerId = "") {
  const res = await fetch(
    `${AWS_CONFIG.API_BASE_URL}/${AWS_CONFIG.STAGE}/retailer/${retailerId}/orders`,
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

export async function confirmOrderReceipt(
  idToken: string,
  retailerId: string,
  payload: {
    batchId: string;
    orderId: string;
    distanceKm: number;
    productName: string;
  },
) {
  const res = await fetch(
    `${AWS_CONFIG.API_BASE_URL}/${AWS_CONFIG.STAGE}/retailer/${retailerId}/orders`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        authorization: idToken,
      },
      body: JSON.stringify(payload),
    },
  );

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to confirm order receipt");
  }

  return res.json();
}
