export interface SortRequest {
  data: string;
}

export interface SortResponse {
  word: string[];
}

export interface ApiErrorResponse {
  error: string;
  statusCode: number;
}

export interface SortResult {
  word: string[];
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export interface ExternalValidationResponse {
  success?: boolean;
  message?: string;
  [key: string]: unknown;
}

export type ActionState =
  | { status: "idle" }
  | { status: "success"; word: string[] }
  | { status: "error"; error: string };

export interface HomePageProps {
  apiEndpoint: string;
  validationEndpoint: string;
}
