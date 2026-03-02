import { NextResponse } from "next/server";
import dashboardData from "@/data/dashboardData.json";

/**
 * GET /api/dashboard
 * Returns all dashboard data from the mock JSON file.
 * In production, this would connect to a real database.
 */
export async function GET() {
  // simulate a small network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return NextResponse.json(dashboardData);
}
