# NexFix homepage source and substitutions

The linked Figma node (`3:2`) contains one flattened 1024 × 1536 reference. It does not expose individual original image files, vectors, fonts, destinations, or Arabic text. The reference is not shipped as the page.

| Reference element | Local substitute |
| --- | --- |
| Riyadh construction panorama | Matched photographic artwork, `public/nexfix/hero.webp` |
| Eleven business division photos | Subject-matched photographic artwork, `tile-00.webp`–`tile-10.webp` |
| Five portfolio photos | Subject-matched photographic artwork, `tile-11.webp`–`tile-15.webp`; these are illustrative, not verified NexFix project photos |
| Construction engineer and closing cityscape | Matched photographic artwork, `about.webp` and `cta.webp` |
| NexFix wordmark, partner marks, skyline silhouettes, background map and symbols | JSX vector and text approximations |
| Reference type and Arabic locale | Inter, Roboto, and Noto Sans Arabic; Arabic translations are local to the homepage |

No previous localization or destination configuration was present in this workspace. The contact CTA falls back to the existing footer anchor. The story, WhatsApp, and social labels remain non-interactive until their original HTTPS destinations are provided as public build-time variables:

- `VITE_NEXFIX_CONTACT_URL`
- `VITE_NEXFIX_WHATSAPP_URL`
- `VITE_NEXFIX_STORY_URL` (direct, browser-playable video)
- `VITE_NEXFIX_LINKEDIN_URL`, `VITE_NEXFIX_YOUTUBE_URL`, `VITE_NEXFIX_X_URL`, `VITE_NEXFIX_INSTAGRAM_URL`
