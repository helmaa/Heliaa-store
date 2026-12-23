export async function onRequestGet({ env }) {
  const apiKey = env.OMNISAKU_API_KEY;

  if (!apiKey) {
    return Response.json(
      { success: false, message: "API key belum dikonfigurasi" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://omnisaku.com/api/v1/products",
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/json"
        }
      }
    );

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
      headers: {
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    return Response.json(
      { success: false, message: "Gagal mengambil produk supplier" },
      { status: 502 }
    );
  }
}
