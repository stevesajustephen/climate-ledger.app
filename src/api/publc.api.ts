import { AWS_CONFIG } from "../config/constants";

export async function fetchPublicDisclosure(slug = "") {
  const res = await fetch(
    `${AWS_CONFIG.API_BASE_URL}/${AWS_CONFIG.STAGE}/disclosures/${slug}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
  if (!res.ok) {
    throw new Error("Failed to fetch batches");
  }
  return res.json();
}
