"use client";

import { AppStatus } from "@/types";

interface StatusIndicatorProps {
  status: AppStatus;
  error?: string;
}

export default function StatusIndicator({
  status,
  error,
}: StatusIndicatorProps) {
  if (status === "idle") return null;

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      {status === "uploading" && (
        <div className="flex items-center gap-3 rounded-lg bg-blue-50 p-4 text-blue-700">
          <Spinner />
          <span>Uploading image...</span>
        </div>
      )}

      {status === "processing" && (
        <div className="flex flex-col gap-2 rounded-lg bg-amber-50 p-4 text-amber-700">
          <div className="flex items-center gap-3">
            <Spinner />
            <span className="font-medium">Generating video...</span>
          </div>
          <p className="text-sm text-amber-600">
            This may take up to 2 minutes. Please don&apos;t close the page.
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-lg bg-red-50 p-4 text-red-700">
          <p className="font-medium">Something went wrong</p>
          {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
        </div>
      )}

      {status === "success" && (
        <div className="rounded-lg bg-green-50 p-4 text-green-700">
          <p className="font-medium">Video generated successfully!</p>
        </div>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <svg
      className="h-5 w-5 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
