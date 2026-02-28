import type { ValidationResult } from "@/types";

//validates the incoming sort req body and check that the data exists and also is a non-empty string

export function validateSortInput(body: unknown): ValidationResult {
  if (typeof body !== "object" || body === null) {
    return { valid: false, error: "Request body must be a JSON object." };
  }

  const { data } = body as Record<string, unknown>;

  if (data === undefined || data === null) {
    return { valid: false, error: "Missing required field: 'data'." };
  }

  if (typeof data !== "string") {
    return { valid: false, error: "Field 'data' must be a string." };
  }

  if (data.length === 0) {
    return { valid: false, error: "Field 'data' must not be an empty string." };
  }

  return { valid: true };
}
