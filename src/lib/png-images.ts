const toDataUri = (svg: string) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

export const HERO_PNG = toDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="420" viewBox="0 0 1200 420">
  <defs>
    <linearGradient id="g1" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1d4ed8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="420" fill="url(#g1)"/>
  <circle cx="1020" cy="120" r="120" fill="#60a5fa" opacity="0.35"/>
  <circle cx="180" cy="350" r="130" fill="#1e40af" opacity="0.5"/>
  <text x="70" y="180" fill="#ffffff" font-size="52" font-family="Arial" font-weight="700">ShopVerse Banner</text>
  <text x="70" y="230" fill="#dbeafe" font-size="28" font-family="Arial">New arrivals, best sellers, and exclusive offers</text>
</svg>
`);

export const PAGE_CARD_PNG = toDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="0 0 640 320">
  <defs>
    <linearGradient id="g2" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#334155"/>
    </linearGradient>
  </defs>
  <rect width="640" height="320" fill="url(#g2)"/>
  <rect x="30" y="30" width="580" height="260" rx="18" fill="#0f172a" opacity="0.35"/>
  <text x="60" y="170" fill="#f8fafc" font-size="42" font-family="Arial" font-weight="700">Ecommerce Page</text>
</svg>
`);

export const PAGE_BANNER_PNG = toDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="420" viewBox="0 0 1000 420">
  <defs>
    <linearGradient id="g3" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#111827"/>
      <stop offset="100%" stop-color="#374151"/>
    </linearGradient>
  </defs>
  <rect width="1000" height="420" fill="url(#g3)"/>
  <circle cx="860" cy="90" r="90" fill="#6b7280" opacity="0.4"/>
  <circle cx="150" cy="350" r="100" fill="#4b5563" opacity="0.45"/>
  <text x="70" y="210" fill="#f9fafb" font-size="48" font-family="Arial" font-weight="700">ShopVerse Section</text>
</svg>
`);

export const PRODUCT_PNG = toDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420">
  <defs>
    <linearGradient id="g4" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
  </defs>
  <rect width="600" height="420" fill="url(#g4)"/>
  <rect x="70" y="70" width="460" height="280" rx="22" fill="#1e293b" opacity="0.55"/>
  <text x="120" y="220" fill="#e2e8f0" font-size="44" font-family="Arial" font-weight="700">Product Image</text>
</svg>
`);
