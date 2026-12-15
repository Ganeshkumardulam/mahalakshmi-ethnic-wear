# Asset inventory

All media comes from Mahalakshmi Ethnic Wear's own videos and photos. Optimized copies live in `public/assets`; large originals stay in `raw-media/` (git-ignored).

## Videos — `public/assets/videos/`

Each reel has four web versions:

| File | Used for | Notes |
| --- | --- | --- |
| `<name>-loop.mp4` | Hero + reel previews | 7-second muted loop, 720p, ~1.5 MB |
| `<name>-720.mp4` | Full-screen player on phones | 720p with sound |
| `<name>-1080.mp4` | Full-screen player on desktop | 1080p with sound |
| `<name>-poster.webp/.jpg` | Instant first frame | |

| Reel | Source |
| --- | --- |
| `botiqakka-blue-saree` | `raw-media/BOTIQAKKABLUESAREE.mp4` (original 1080p) |
| `boutique-akka-style` | `raw-media/botiqakka 2ndvdo.mp4` (original 1080p) |
| `dilrudha-edit` | `raw-media/DILRUDHA SONG.mp4` (original 1080p) |
| `boutique-akka-moment` | Instagram copy — no original yet. Replace when one is available. |

## Images — `public/assets/images/looks/`

Still frames picked from the reels (sharpest frame in each moment), cleaned and sharpened. Each has `name.webp` (1080×1920) and `name-sm.webp` (540×960, used on phones). `kids-purple-portrait` is the supplied kidswear photo.

To swap in a real product photo, keep the same file name (or edit `src/config/showcase.ts`).

## Logo

`public/assets/logo.webp/.png` (same logo, lightly sharpened), `icon-192.png`, `icon-512.png`, `apple-icon.png`, `og-image.jpg` (link preview for WhatsApp/Instagram shares).
