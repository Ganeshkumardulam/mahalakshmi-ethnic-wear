# Asset inventory

The site is a static HTML/CSS/JavaScript application with no package manifest or framework. Existing assets are kept at their current paths; the redesign reuses them rather than replacing the brand or product media.

| Asset | Use | Notes |
| --- | --- | --- |
| `assets/mahalakshmi-mark.png` | Header, footer and favicon | User-provided round brand mark. |
| `assets/mahalakshmi-brand-emblem.png` | Preserved original crest | Kept in the repository as the full brand emblem. |
| `assets/kidswear-portrait-enhanced.png` | Kidswear collection card and editorial feature | The supplied kidswear photo; reused unchanged. |
| `assets/videos/botiqakka-blue-saree.mp4` | Hero and video showcase | Supplied saree video, web-optimized copy. |
| `assets/videos/boutique-akka-style.mp4` | Video showcase and collection imagery | Supplied boutique video, web-optimized copy. |
| `assets/videos/dilrudha-edit.mp4` | Video showcase | Supplied kidswear video, web-optimized copy. |
| `assets/videos/boutique-akka-moment.mp4` | Hero and video showcase | Supplied festive-wear video. |
| `assets/videos/*-poster.jpg` | Video and collection previews | Still frames derived from the corresponding supplied videos. |

The video gallery uses native MP4 playback controls. The hero uses a muted, inline video when motion is permitted, and falls back to its poster image when motion is reduced or video playback is unavailable.
