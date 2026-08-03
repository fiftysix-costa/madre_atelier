export interface NuvemshopConfig {
  storeId: string;
  accessToken: string;
  /** Nuvemshop requires an identifying User-Agent with a contact address. */
  userAgent: string;
}

export function readConfig(): NuvemshopConfig {
  const storeId = process.env.NUVEMSHOP_STORE_ID;
  const accessToken = process.env.NUVEMSHOP_ACCESS_TOKEN;
  const userAgent = process.env.NUVEMSHOP_USER_AGENT;

  if (!storeId || !accessToken || !userAgent) {
    throw new Error(
      "Nuvemshop provider selecionado mas faltam variáveis: " +
        "NUVEMSHOP_STORE_ID, NUVEMSHOP_ACCESS_TOKEN, NUVEMSHOP_USER_AGENT.",
    );
  }

  return { storeId, accessToken, userAgent };
}

/** Date-based API version. Bump deliberately — older versions stay reachable. */
const API_VERSION = "2025-03";

export interface NuvemshopResponse<T> {
  data: T;
  totalCount: number;
}

export async function request<T>(
  config: NuvemshopConfig,
  path: string,
  params: Record<string, string | number | undefined> = {},
  revalidateSeconds = 300,
): Promise<NuvemshopResponse<T>> {
  const url = new URL(
    `https://api.tiendanube.com/${API_VERSION}/${config.storeId}${path}`,
  );
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${config.accessToken}`,
      // Nuvemshop answers 400 when the User-Agent is missing.
      "User-Agent": config.userAgent,
      "Content-Type": "application/json",
    },
    next: { revalidate: revalidateSeconds },
  });

  if (response.status === 429) {
    // Leaky bucket: 40 burst, 2 req/s sustained.
    throw new Error(
      `Nuvemshop 429 em ${path}: limite de requisições excedido. ` +
        `Reset em ${response.headers.get("x-rate-limit-reset") ?? "?"}ms.`,
    );
  }

  if (!response.ok) {
    throw new Error(
      `Nuvemshop ${response.status} em ${path}: ${await response.text()}`,
    );
  }

  return {
    data: (await response.json()) as T,
    totalCount: Number(response.headers.get("x-total-count") ?? 0),
  };
}
