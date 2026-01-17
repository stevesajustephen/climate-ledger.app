import { useState } from "react";
import { useAuth } from "react-oidc-context";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { useAWSCredentials } from "../hooks/useAWSCredentials";
import { AWS_CONFIG } from "../config/constants";

export default function Reports() {
  const auth = useAuth();
  const credentials = useAWSCredentials(auth.user?.id_token);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Wait until credentials are ready to create S3 client
  const s3Client = credentials
    ? new S3Client({ region: AWS_CONFIG.REGION, credentials })
    : null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file || !s3Client) return;

    setUploading(true);
    try {
      await s3Client.send(
        new PutObjectCommand({
          Bucket: AWS_CONFIG.BUCKET_NAME,
          Key: `reports/${file.name}`,
          Body: file,
        }),
      );
      alert("File uploaded successfully!");
      setFile(null);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed, check console.");
    } finally {
      setUploading(false);
    }
  };

  if (!auth.isAuthenticated) {
    return <h2>Please log in to view reports</h2>;
  }

  return (
    <div>
      <h2>Reports</h2>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={!file || !s3Client || uploading}>
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}
