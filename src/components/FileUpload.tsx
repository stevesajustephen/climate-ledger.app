// components/FileUpload.tsx
import { useState, useMemo } from "react";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { useAuth } from "react-oidc-context";
import { useAWSCredentials } from "../hooks/useAWSCredentials";
import { AWS_CONFIG } from "../config/constants";

type FileUploadProps = {
  folder?: string;
  onUploadComplete?: (s3Url: string) => void;
  onUploadingChange?: (uploading: boolean) => void;
};

export default function FileUpload({
  folder = "uploads",
  onUploadComplete,
  onUploadingChange,
}: FileUploadProps) {
  const auth = useAuth();
  const credentials = useAWSCredentials(auth.user?.id_token);

  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const s3Client = useMemo(() => {
    if (!credentials) return null;
    return new S3Client({
      region: AWS_CONFIG.REGION,
      credentials,
    });
  }, [credentials]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || !s3Client) return;

    setUploading(true);
    onUploadingChange?.(true);

    try {
      const key = `${folder}/${Date.now()}-${file.name}`;
      const arrayBuffer = await file.arrayBuffer();

      const command = new PutObjectCommand({
        Bucket: AWS_CONFIG.BUCKET_NAME,
        Key: key,
        Body: new Uint8Array(arrayBuffer),
        ContentType: file.type,
        ACL: "private",
      });

      await s3Client.send(command);

      const s3Url = `https://${AWS_CONFIG.BUCKET_NAME}.s3.${AWS_CONFIG.REGION}.amazonaws.com/${key}`;

      onUploadComplete?.(s3Url);
      setFile(null);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      onUploadingChange?.(false);
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />

      <button
        type="button"
        onClick={handleUpload}
        disabled={!file || !s3Client || uploading}
      >
        {uploading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
}
