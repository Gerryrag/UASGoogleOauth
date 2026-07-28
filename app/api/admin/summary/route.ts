import { getAdminSummary } from "@/src/lib/summary";
import { requireAdmin } from "@/src/lib/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const check = await requireAdmin(request);
  if (check.status !== 200) {
    return Response.json(check.body, { status: check.status });
  }

  try {
    const data = await getAdminSummary();
    return Response.json(data);
  } catch (error) {
    console.error("Failed to fetch admin summary:", error);
    return Response.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
