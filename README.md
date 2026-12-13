# Mahalakshmi Ethnic Wear

A responsive, editorial storefront for Mahalakshmi Ethnic Wear, built as a dependency-free static site. The experience introduces the brand as “Your Boutique Akka,” showcases custom ethnic wear and the supplied videos, and directs enquiries to WhatsApp.

## Run locally

Open `index.html` in a browser or serve this folder with any static web server. For example:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Architecture

- `index.html` contains the page sections and accessible media markup.
- `styles.css`, `contrast.css`, `motion.css`, `brand-art.css` and `premium.css` provide the design system, responsive layout and motion details.
- `script.js` handles the mobile navigation, WhatsApp enquiry form, scroll reveals, reduced-motion behavior, the muted hero video and subtle collection-card tilt.
- The site has no framework, build step, checkout or invented product prices. The collection cards lead to the custom enquiry form.

## Brand and contact

- Brand name: Mahalakshmi Ethnic Wear
- Tagline: Your Boutique Akka
- WhatsApp: [+91 70755 35652](https://wa.me/917075535652)
- Instagram: [@mahalakshmi_ethnicwear](https://www.instagram.com/mahalakshmi_ethnicwear/)
- Location: [Google Maps](https://goo.gl/maps/Hz5cuHv8JSH5ia1t9?g_st=ac)

The enquiry form keeps all fields optional. It opens a prefilled message in WhatsApp for the visitor to review and send; the website does not store form submissions.

## Media inventory

See [ASSET-INVENTORY.md](ASSET-INVENTORY.md) for the preserved logo, kidswear photograph, supplied video files and their generated poster frames.
