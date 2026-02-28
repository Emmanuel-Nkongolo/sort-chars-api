import type { SortResult } from "@/types";

export class SortService {
  public sort(input: string): SortResult {
    const word = input.split("").sort();
    return { word };
  }
}

export const sortService = new SortService();
