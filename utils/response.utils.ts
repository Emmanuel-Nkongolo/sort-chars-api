import { NextResponse } from "next/server";
import type { SortResponse, ApiErrorResponse } from "@/types";

// return the type 200 Json success
export function successResponse(
  data: SortResponse,
): NextResponse<SortResponse> {
  return NextResponse.json(data, { status: 200 });
}

// Return type Json error response with status
export function errorResponse(
  message: string,
  statusCode: number,
): NextResponse<ApiErrorResponse> {
  return NextResponse.json(
    { error: message, statusCode },
    { status: statusCode },
  );
}
