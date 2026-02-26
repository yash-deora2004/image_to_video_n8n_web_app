"use client";

import { useState } from "react";
import UploadForm from "@/components/UploadForm";
import StatusIndicator from "@/components/StatusIndicator";
import VideoPreview from "@/components/VideoPreview";
import { AppStatus, ConvertResponse } from "@/types";

export default function Home() {
  const [status, setStatus] = useState<AppStatus>("idle");
  const [error, setError] = useState<string | undefined>();
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setStatus("uploading");
    setError(undefined);
    setVideoUrl(null);

    try {
      setStatus("processing");

      const response = await fetch("/api/convert", {
        method: "POST",
        body: formData,
      });

      const result: ConvertResponse = await response.json();

      if (result.success) {
        setVideoUrl(result.videoUrl);
        setStatus("success");
      } else {
        setError(result.error);
        setStatus("error");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setStatus("idle");
    setError(undefined);
    setVideoUrl(null);
  };

  const isProcessing = status === "uploading" || status === "processing";

  return (
    <main className="flex min-h-screen flex-col items-center px-4 py-12">
      <div className="w-full max-w-md text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Image to Video</h1>
        <p className="mt-2 text-gray-600">
          Upload an image and let AI turn it into a video
        </p>
      </div>

      <UploadForm onSubmit={handleSubmit} disabled={isProcessing} />
      <StatusIndicator status={status} error={error} />
      {videoUrl && status === "success" && (
        <VideoPreview videoUrl={videoUrl} onReset={handleReset} />
      )}
    </main>
  );
}
