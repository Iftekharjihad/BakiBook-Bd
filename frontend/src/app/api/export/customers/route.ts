import { API_URL } from "@/lib/api";
import { getToken } from "@/lib/auth";

export async function GET() {
  const token = await getToken();
  if (!token) {
    return new Response("Login korun age.", { status: 401 });
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}/api/export/customers.csv`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
  } catch {
    return new Response("Backend-e connect kora jacche na.", { status: 502 });
  }

  if (!response.ok) {
    return new Response("CSV download kora gelo na.", {
      status: response.status,
    });
  }

  return new Response(response.body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition":
        response.headers.get("content-disposition") ??
        'attachment; filename="customers.csv"',
    },
  });
}
