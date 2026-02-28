"use server";

import { sortService } from "@/services/sort.service";
import { validateSortInput } from "../validator";
import type { SortResponse, ApiErrorResponse } from "@/types";

export async function sortAction(
  data: string,
): Promise<SortResponse | ApiErrorResponse> {
  const validation = validateSortInput({ data });
  if (!validation.valid) {
    return { error: validation.error ?? "Invalid input.", statusCode: 400 };
  }

  const result = sortService.sort(data);

  return { word: result.word };
}
