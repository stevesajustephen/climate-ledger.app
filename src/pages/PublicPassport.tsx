import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchPublicDisclosure } from "../api/publc.api";

interface DisclosureData {
  product_name: string;
  total_co2_kg: string;
  transport_co2_kg: string;
  verified_at: string;
  origin: string;
  slug: string;
}

export default function PublicPassport() {
  const { slug } = useParams<{ slug: string }>();
  const [data, setData] = useState<DisclosureData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDisclosure = async () => {
      try {
        const result = await fetchPublicDisclosure(slug!);
        setData(result);
      } catch (err) {
        console.error("Error loading passport:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDisclosure();
  }, [slug]);

  if (loading)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "50px",
          fontFamily: "sans-serif",
        }}
      >
        Loading Passport...
      </div>
    );
  if (!data)
    return (
      <div
        style={{
          textAlign: "center",
          padding: "50px",
          fontFamily: "sans-serif",
        }}
      >
        Passport not found.
      </div>
    );

  return (
    <div
      style={{
        backgroundColor: "#f4f7f6",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          width: "100%",
          maxWidth: "500px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            backgroundColor: "#2d6a4f",
            color: "white",
            padding: "30px",
            textAlign: "center",
          }}
        >
          <h2 style={{ margin: 0 }}>Sustainability Passport</h2>
          <p style={{ fontSize: "0.9rem", opacity: 0.9, margin: "5px 0 0" }}>
            Climate Ledger Verified
          </p>
        </div>

        {/* Data Table */}
        <div style={{ padding: "30px" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <tbody>
              <tr>
                <td
                  style={{
                    padding: "12px 0",
                    color: "#666",
                    fontSize: "0.9rem",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  Product Name
                </td>
                <td
                  style={{
                    padding: "12px 0",
                    textAlign: "right",
                    color: "#333",
                    borderBottom: "1px solid #eee",
                    fontWeight: "bold",
                  }}
                >
                  {data.product_name}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    padding: "12px 0",
                    color: "#666",
                    fontSize: "0.9rem",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  Origin Partner
                </td>
                <td
                  style={{
                    padding: "12px 0",
                    textAlign: "right",
                    color: "#333",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {data.origin}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    padding: "12px 0",
                    color: "#666",
                    fontSize: "0.9rem",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  Tracking ID
                </td>
                <td
                  style={{
                    padding: "12px 0",
                    textAlign: "right",
                    color: "#333",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  <code>{data.slug}</code>
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    padding: "12px 0",
                    color: "#666",
                    fontSize: "0.9rem",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  Verified Date
                </td>
                <td
                  style={{
                    padding: "12px 0",
                    textAlign: "right",
                    color: "#333",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {new Date(data.verified_at).toLocaleDateString()}
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    padding: "12px 0",
                    color: "#666",
                    fontSize: "0.9rem",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  Transport Impact
                </td>
                <td
                  style={{
                    padding: "12px 0",
                    textAlign: "right",
                    color: "#333",
                    borderBottom: "1px solid #eee",
                  }}
                >
                  {data.transport_co2_kg} kg CO2e
                </td>
              </tr>
              <tr>
                <td
                  style={{
                    padding: "20px 0 10px",
                    color: "#2d6a4f",
                    fontSize: "1.1rem",
                    fontWeight: "bold",
                  }}
                >
                  Total Carbon Impact
                </td>
                <td
                  style={{
                    padding: "20px 0 10px",
                    textAlign: "right",
                    color: "#2d6a4f",
                    fontSize: "1.4rem",
                    fontWeight: "black",
                  }}
                >
                  {data.total_co2_kg} kg
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "20px",
            backgroundColor: "#fafafa",
            color: "#999",
            fontSize: "0.75rem",
            textAlign: "center",
            lineHeight: "1.4",
            borderTop: "1px solid #eee",
          }}
        >
          This data is immutable and stored on the Climate Ledger.
          <br /> Scan the original QR code to re-verify.
        </div>
      </div>
    </div>
  );
}
