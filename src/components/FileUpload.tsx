// components/FileUpload.tsx
import { useState } from "react";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { useAWSCredentials } from "../hooks/useAWSCredentials";
import { useAuth } from "react-oidc-context";
import { AWS_CONFIG } from "../config/constants";

type FileUploadProps = {
  folder?: string;
  onUploadComplete?: (s3Url: string) => void; // new callback
};

export default function FileUpload({ onUploadComplete }: FileUploadProps) {
  const auth = useAuth();
  const credentials = useAWSCredentials(auth.user?.id_token);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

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
      const key = `evidence/${Date.now()}-${file.name}`;
      const arrayBuffer = await file.arrayBuffer();
      const command = new PutObjectCommand({
        Bucket: AWS_CONFIG.BUCKET_NAME,
        Key: key,
        Body: new Uint8Array(arrayBuffer),
        ContentType: file.type,
      });

      await s3Client.send(command);

      const s3Url = `https://${AWS_CONFIG.BUCKET_NAME}.s3.${AWS_CONFIG.REGION}.amazonaws.com/${key}`;
      alert("File uploaded successfully!");

      if (onUploadComplete) onUploadComplete(s3Url);

      setFile(null);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed, check console.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      <button onClick={handleUpload} disabled={!file || !s3Client || uploading}>
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}
