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
