import { NextRequest, NextResponse } from "next/server";
import { sortService } from "@/services/sort.service";
import { validateSortInput } from "@/lib/validator";
import { successResponse, errorResponse } from "@/utils/response.utils";
import type { SortResponse, ApiErrorResponse } from "@/types";

//handle post request to sort characters in a string
export class SortController {
  public async handle(
    request: NextRequest,
  ): Promise<NextResponse<SortResponse | ApiErrorResponse>> {
    let body: unknown;

    try {
      body = await request.json();
    } catch {
      return errorResponse("Invalid Json in request body.", 400);
    }

    const validation = validateSortInput(body);

    if (!validation.valid) {
      return errorResponse(validation.error ?? "Invalid request.", 400);
    }

    const { data } = body as { data: string };
    const result = sortService.sort(data);

    return successResponse({ word: result.word });
  }
}

export const sortController = new SortController();
