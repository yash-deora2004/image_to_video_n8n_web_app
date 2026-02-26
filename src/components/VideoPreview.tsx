"use client";

interface VideoPreviewProps {
  videoUrl: string;
  onReset: () => void;
}

export default function VideoPreview({ videoUrl, onReset }: VideoPreviewProps) {
  return (
    <div className="w-full max-w-md mx-auto mt-6 space-y-4">
      <video
        src={videoUrl}
        controls
        autoPlay
        loop
        className="w-full rounded-xl shadow-lg"
      />

      <div className="flex gap-3">
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-lg bg-green-600 px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-green-700"
        >
          Download Video
        </a>
        <button
          type="button"
          onClick={onReset}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
        >
          Create Another
        </button>
      </div>
    </div>
  );
}
