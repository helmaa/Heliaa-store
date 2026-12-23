export async function onRequestGet({ env }) {
  const apiKey = env.OMNISAKU_API_KEY;

  if (!apiKey) {
    return Response.json(
      { success: false, message: "." },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://omnisaku.com/api/v1/products",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${apiKeyosk_test_neW8t0gVKBRYCKueiiQIXHi7YTDiiKjoAVBdBwDjhOzzf79s}`,
          Accept: "application/json"
        }
      }
    );

    const data = await response.text();

    return new Response(data, {
      status: response.status,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    return Response.json(
      { success: false, message: "Gagal menghubungi server katalog." },
      { status: 502 }
    );
  }
}
