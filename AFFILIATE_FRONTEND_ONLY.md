# Frontend-only Amazon Affiliate Cards

This project has been adapted to **pure frontend**:
- No backend required.
- Cards are built from Amazon URLs:
  1) Extract ASIN
  2) Build affiliate link with `VITE_AMZ_PARTNER_TAG`
  3) Try OpenGraph via a CORS-friendly gateway (optional)
  4) Fallback to ASIN image pattern

## Configure
Create `.env`:
```
VITE_AMZ_MARKETPLACE=www.amazon.co.jp
VITE_AMZ_PARTNER_TAG=yourtag-22
VITE_OG_GATEWAY=jina   # or allorigins or empty to disable
```

## Files added
- `src/services/amazonClient.ts`
- `src/components/AmazonAffiliateGrid.vue`
- `src/views/Result.vue` updated with a demo section

## Notes
- OG gateways are best-effort; some products may not expose OG tags.
- Image fallback uses `https://images-na.ssl-images-amazon.com/images/P/<ASIN>.01._SL600_.jpg`.
- For guaranteed titles/prices, consider moving later to a serverless function with PA-API.
