import React, { useState } from "react";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { AWS_CONFIG } from "../config/constants";
import type { AWSCredentials } from "../types/aws";

interface Props {
  credentials: AWSCredentials;
}

export const FileUpload: React.FC<Props> = ({ credentials }) => {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;
    setUploading(true);
    console.log(file);

    try {
      const s3 = new S3Client({ region: AWS_CONFIG.REGION, credentials });

      const arrayBuffer = await file.arrayBuffer();
      const command = new PutObjectCommand({
        Bucket: AWS_CONFIG.BUCKET_NAME,
        Key: `evidence/${Date.now()}-${file.name}`,
        Body: new Uint8Array(arrayBuffer),
        ContentType: file.type,
      });
      console.log(command, "bucket isss ", AWS_CONFIG.BUCKET_NAME);

      await s3.send(command);

      alert("Success! Evidence uploaded.");
    } catch (err) {
      console.error("S3 Error:", err);
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Upload Supply Chain Evidence</h2>
      <input
        type="file"
        onChange={(e) => setFile(e.target.files?.[0] || null)}
        className="mb-4 block w-full"
      />
      <button
        onClick={handleUpload}
        disabled={uploading || !file}
        className="bg-green-600 text-white px-4 py-2 rounded disabled:bg-gray-400"
      >
        {uploading ? "Uploading..." : "Submit to Ledger"}
      </button>
    </div>
  );
};
