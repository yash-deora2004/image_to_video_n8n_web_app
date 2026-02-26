export interface ConvertRequest {
  image: string;
  promptText?: string;
  duration?: number;
  ratio?: string;
}

export interface ConvertSuccessResponse {
  success: true;
  status: "SUCCEEDED";
  videoUrl: string;
  taskId: string;
}

export interface ConvertErrorResponse {
  success: false;
  status: "FAILED";
  error: string;
  taskId?: string;
}

export type ConvertResponse = ConvertSuccessResponse | ConvertErrorResponse;

export type AppStatus = "idle" | "uploading" | "processing" | "success" | "error";
