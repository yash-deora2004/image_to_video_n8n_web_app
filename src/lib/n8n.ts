import { ConvertRequest, ConvertResponse } from "@/types";

const N8N_WEBHOOK_URL = process.env.N8N_WEBHOOK_URL;
const N8N_WEBHOOK_SECRET = process.env.N8N_WEBHOOK_SECRET;

export async function sendToN8n(
  request: ConvertRequest
): Promise<ConvertResponse> {
  if (!N8N_WEBHOOK_URL) {
    throw new Error("N8N_WEBHOOK_URL is not configured");
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (N8N_WEBHOOK_SECRET) {
    headers["Authorization"] = `Bearer ${N8N_WEBHOOK_SECRET}`;
  }

  const response = await fetch(N8N_WEBHOOK_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(180_000),
  });

  if (!response.ok) {
    return {
      success: false,
      status: "FAILED",
      error: `n8n returned ${response.status}: ${response.statusText}`,
    };
  }

  return response.json() as Promise<ConvertResponse>;
}
