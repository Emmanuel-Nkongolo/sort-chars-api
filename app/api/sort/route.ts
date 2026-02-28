import { NextRequest } from "next/server";
import { sortController } from "@/controllers/sort.controller";

//create the route for the external callers

export async function POST(request: NextRequest) {
  return sortController.handle(request);
}
