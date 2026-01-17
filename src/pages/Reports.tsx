// pages/Reports.tsx
import DataForm from "../components/DataForm";
import { useAuth } from "react-oidc-context";

export default function Reports() {
  const auth = useAuth();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (data: any) => {
    console.log("Submit dataaaa is ", data);
    // Call your API Gateway here
    try {
      const res = await fetch("https://your-api-gateway-endpoint", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${auth.user?.id_token}`,
        },
        body: JSON.stringify(data),
      });
      if (res.ok) alert("Data submitted successfully!");
      else alert("Submission failed");
    } catch (err) {
      console.error(err);
      alert("Submission error, check console");
    }
  };

  if (!auth.isAuthenticated) {
    return <h2>Please log in to view reports</h2>;
  }

  return (
    <div>
      <h2>Reports</h2>
      <DataForm onSubmit={handleSubmit} />
    </div>
  );
}
