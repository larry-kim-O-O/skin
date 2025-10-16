/**
 * Frontend-only Amazon helper (v2)
 * - Stronger OG parser (handles single quotes & any attribute order)
 * - Fallback to Amazon AdSystem GetImage endpoint
 * - Keeps multi-host ASIN image attempts
 */
export type AmazonInput = string | { url: string; title?: string };
export type AmazonCard = {
  ok: boolean;
  asin?: string;
  title?: string;
  image?: string;
  link?: string;
  source_url?: string;
  triedImages?: string[];
  error?: string;
};

const MARKETPLACE = import.meta.env.VITE_AMZ_MARKETPLACE || "www.amazon.co.jp";
const PARTNER_TAG = import.meta.env.VITE_AMZ_PARTNER_TAG || "";
const OG_GATEWAY = (import.meta.env.VITE_OG_GATEWAY || "jina") as
  | "jina"
  | "allorigins"
  | "";
const DEBUG = (import.meta.env.VITE_AFFILIATE_DEBUG || "0") === "1";
const USE_ADSYSTEM =
  (import.meta.env.VITE_IMG_ADSYSTEM_FALLBACK || "1") === "1";

function log(...args: any[]) {
  if (DEBUG) console.log("[affiliate v2]", ...args);
}

function extractAsin(url: string): string | undefined {
  const clean = url.replace(/[\?#].*$/, "");
  const patterns = [
    /\/(?:dp|gp\/product|dp\/product|product)\/([A-Z0-9]{10})(?:[\/]|$)/i,
    /\/([A-Z0-9]{10})(?:[\/]|$)/i,
  ];
  for (const re of patterns) {
    const m = clean.match(re);
    if (m) return m[1].toUpperCase();
  }
  return undefined;
}

function buildAffiliateLink(asin?: string, raw?: string): string | undefined {
  if (asin) {
    return `https://${MARKETPLACE}/dp/${asin}${PARTNER_TAG ? `?tag=${PARTNER_TAG}` : ""}`;
  }
  return raw;
}

function candidateImages(asin: string, size = 600): string[] {
  const s = Math.min(Math.max(size, 200), 1200);
  const urls = [
    `https://images-na.ssl-images-amazon.com/images/P/${asin}.01._SL${s}_.jpg`,
    `https://images-fe.ssl-images-amazon.com/images/P/${asin}.01._SL${s}_.jpg`,
    `https://images-na.ssl-images-amazon.com/images/P/${asin}.01.jpg`,
    `https://images-fe.ssl-images-amazon.com/images/P/${asin}.01.jpg`,
  ];
  if (USE_ADSYSTEM) {
    const mpCode = MARKETPLACE.includes("co.jp")
      ? "JP"
      : MARKETPLACE.includes("com")
        ? "US"
        : "US";
    urls.push(
      `https://ws-fe.amazon-adsystem.com/widgets/q?ServiceVersion=20070822&MarketPlace=${mpCode}&ID=ASIN/${asin}&Operation=GetImage&WS=1&Format=_SL${s}_.jpg`
    );
    urls.push(
      `https://ws-na.amazon-adsystem.com/widgets/q?ServiceVersion=20070822&MarketPlace=${mpCode}&ID=ASIN/${asin}&Operation=GetImage&WS=1&Format=_SL${s}_.jpg`
    );
  }
  return urls;
}

async function pickWorkingImage(
  urls: string[],
  timeoutMs = 5000
): Promise<{ ok: boolean; url?: string }> {
  for (const url of urls) {
    const ok = await new Promise<boolean>((resolve) => {
      const img = new Image();
      const t = setTimeout(() => {
        img.src = "";
        resolve(false);
      }, timeoutMs);
      img.onload = () => {
        clearTimeout(t);
        resolve(true);
      };
      img.onerror = () => {
        clearTimeout(t);
        resolve(false);
      };
      img.src = url;
    });
    if (ok) return { ok: true, url };
  }
  return { ok: false };
}

function findMeta(html: string, key: string): string | undefined {
  const re = new RegExp(
    `<meta[^>]+(?:property|name)\\s*=\\s*["']${key}["'][^>]+content\\s*=\\s*["']([^"']+)["'][^>]*>`,
    "i"
  );
  const m = html.match(re);
  if (m && m[1]) {
    const txt = m[1]
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'");
    return txt;
  }
  return undefined;
}

async function fetchOG(
  url: string
): Promise<{ title?: string; image?: string; description?: string } | null> {
  try {
    if (!OG_GATEWAY) return null;

    if (OG_GATEWAY === "jina") {
      const res = await fetch(
        `https://r.jina.ai/http://${url.replace(/^https?:\/\//, "")}`
      );
      if (!res.ok) return null;
      const html = await res.text();
      const title = findMeta(html, "og:title") || findMeta(html, "title");
      const image = findMeta(html, "og:image");
      const description =
        findMeta(html, "og:description") || findMeta(html, "description");
      return { title, image, description };
    }

    if (OG_GATEWAY === "allorigins") {
      const res = await fetch(
        `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`
      );
      if (!res.ok) return null;
      const data = await res.json();
      const html: string = data.contents;
      const title = findMeta(html, "og:title") || findMeta(html, "title");
      const image = findMeta(html, "og:image");
      const description =
        findMeta(html, "og:description") || findMeta(html, "description");
      return { title, image, description };
    }

    return null;
  } catch (e) {
    log("OG fetch failed", e);
    return null;
  }
}

export async function buildAmazonCards(
  items: AmazonInput[]
): Promise<AmazonCard[]> {
  const results: AmazonCard[] = [];

  for (const it of items) {
    const url = typeof it === "string" ? it : it.url;
    const userTitle = typeof it === "string" ? undefined : it.title;
    const asin = extractAsin(url);
    const link = buildAffiliateLink(asin, url);
    let title = userTitle;
    let image: string | undefined;
    let tried: string[] = [];

    if (asin) {
      const candidates = candidateImages(asin, 600);
      tried = candidates.slice();
      const pick = await pickWorkingImage(candidates, 4500);
      if (pick.ok && pick.url) image = pick.url;
      log("ASIN candidates", asin, candidates, "picked", pick);
    }

    const needOG = !title || !image;
    if (needOG) {
      const og = await fetchOG(url);
      if (og?.title && !title) title = og.title;
      if (og?.image && !image) image = og.image;
      log("OG result", og);
    }

    results.push({
      ok: true,
      asin,
      title,
      image,
      link,
      source_url: url,
      triedImages: tried,
    });
  }

  return results;
}
