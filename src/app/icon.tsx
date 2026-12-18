import { colors } from "@/core/styles/tokens";

export const contentType = "image/svg+xml";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${colors.primary}"/>
      <stop offset="1" stop-color="${colors.secondary}"/>
    </linearGradient>
  </defs>
  <rect width="32" height="32" rx="9" fill="url(#g)"/>
  <text x="16" y="23" text-anchor="middle" font-family="system-ui, sans-serif" font-size="20" font-weight="600" fill="${colors.onPrimary}">¶</text>
</svg>`;

export default function Icon() {
  return new Response(svg, { headers: { "Content-Type": contentType } });
}
