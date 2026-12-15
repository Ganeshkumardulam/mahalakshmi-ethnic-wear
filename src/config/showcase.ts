/**
 * Content for the 3D showcase sections (edits, looks, colour cards, reels, film wall).
 * All imagery is taken from Mahalakshmi's own videos and enhanced for the web.
 * Swap any `img` for a real product photo later — keep the same 9:16 portrait shape.
 *
 * Every image has a full-size file (`name.webp`, 1080×1920) and a small one
 * (`name-sm.webp`, 540×960). Components pick the right one for the screen.
 */

const L = "/assets/images/looks/";
export const look = (name: string) => ({
  src: `${L}${name}.webp`,
  sm: `${L}${name}-sm.webp`,
});

export const ticker = [
  { title: "SAREES", note: "Drapes made for your moment" },
  { title: "MAGGAM WORK", note: "Handwork that catches the light" },
  { title: "KURTA SETS", note: "Everyday, elevated" },
  { title: "KIDSWEAR", note: "Little looks, big celebrations" },
  { title: "CUSTOM STITCHING", note: "Your idea, your fit" },
  { title: "BULK ORDERS", note: "Matching looks for the whole family" },
];

/** Section: temple-arch windows — "Six edits" */
export const edits = {
  eyebrow: "THE MAHALAKSHMI EDIT",
  title: "Six edits.",
  accent: "One boutique.",
  aside: "Made by hand, worn for every celebration. Tap an edit to tell Akka what you have in mind.",
  items: [
    { label: "Saree Edit", interest: "Custom saree", ...look("saree-violet-full"), pos: "center 30%" },
    { label: "Maggam & Embroidery", interest: "Maggam / embroidery work", ...look("kurta-pink-embroidery"), pos: "center 45%" },
    { label: "Kurta Sets", interest: "Kurta set", ...look("kurta-pink-walk"), pos: "center 35%" },
    { label: "Dress Materials", interest: "Dress materials", ...look("boutique-bandhani"), pos: "center 50%" },
    { label: "Little Celebrations", interest: "Kidswear", ...look("kids-green-pose"), pos: "center 35%" },
    { label: "Festive Twirl", interest: "Custom stitching", ...look("saree-violet-twirl"), pos: "center 40%" },
  ],
};

/** Section: 3D cover-flow — "Try the look" */
export const looks = {
  eyebrow: "STYLED HEAD TO TOE",
  title: "Try the",
  accent: "look.",
  copy: "Swipe through looks from our boutique. Every piece can be made in your colour, size and design.",
  items: [
    {
      name: "Violet Zari Saree",
      interest: "Custom saree",
      ...look("saree-violet-drape"),
      pos: "center 35%",
      pieces: [
        { kind: "SAREE", name: "Violet drape with woven gold border", thumb: look("saree-violet-pallu").sm },
        { kind: "PALLU", name: "Rich woven pallu, made to flow", thumb: look("saree-violet-twirl").sm },
        { kind: "BLOUSE", name: "Matching blouse, stitched to your measurements", thumb: look("saree-violet-smile").sm },
      ],
    },
    {
      name: "Rani Pink Kurta Set",
      interest: "Kurta set",
      ...look("kurta-pink-dupatta"),
      pos: "center 30%",
      pieces: [
        { kind: "KURTA", name: "Pink kurta with silver embroidered yoke", thumb: look("kurta-pink-embroidery").sm },
        { kind: "DUPATTA", name: "Sheer dupatta with embroidered border", thumb: look("kurta-pink-twirl").sm },
        { kind: "BOTTOM", name: "Matching pants with scalloped hem", thumb: look("kurta-pink-walk").sm },
      ],
    },
    {
      name: "Emerald Twirl Set (Kids)",
      interest: "Kidswear",
      ...look("kids-green-dance"),
      pos: "center 30%",
      pieces: [
        { kind: "TOP", name: "Green stripe top with lace edging", thumb: look("kids-green-detail").sm },
        { kind: "SKIRT", name: "Ivory flared skirt made for twirling", thumb: look("kids-green-skirt").sm },
        { kind: "SIZES", name: "Any size — made to order for your little one", thumb: look("kids-green-pose").sm },
      ],
    },
    {
      name: "Violet Garden Drape",
      interest: "Custom saree",
      ...look("saree-violet-garden"),
      pos: "center 40%",
      pieces: [
        { kind: "SAREE", name: "Violet saree with gold zari border", thumb: look("saree-violet-full").sm },
        { kind: "STYLING", name: "Pleats and pallu styled by Akka", thumb: look("saree-violet-pose").sm },
        { kind: "CUSTOM", name: "Choose your own colour and border", thumb: look("saree-violet-drape").sm },
      ],
    },
    {
      name: "Purple & Silver Kids Set",
      interest: "Kidswear",
      ...look("kids-purple-portrait"),
      pos: "center 25%",
      pieces: [
        { kind: "BLOUSE", name: "Purple blouse with sparkle detail", thumb: look("kids-purple-portrait").sm },
        { kind: "SKIRT", name: "Silver flared skirt", thumb: look("kids-purple-portrait").sm },
        { kind: "SIZES", name: "Made to measure for every age", thumb: look("kids-green-twirl").sm },
      ],
    },
    {
      name: "Pink Festive Kurta",
      interest: "Kurta set",
      ...look("kurta-pink-pose"),
      pos: "center 30%",
      pieces: [
        { kind: "KURTA", name: "Pink kurta with silver embroidery", thumb: look("kurta-pink-smile").sm },
        { kind: "DUPATTA", name: "Light dupatta with border work", thumb: look("kurta-pink-flower").sm },
        { kind: "CUSTOM", name: "Same design in your favourite colour", thumb: look("kurta-pink-embroidery").sm },
      ],
    },
  ],
};

/** Section: fanned 3D colour cards — "Pick your colour" */
export const colours = {
  eyebrow: "WOMEN’S WEAR",
  title: "Pick your",
  accent: "colour.",
  hint: "Tilt a card, tap it, and tell Akka which shade you love.",
  items: [
    { title: "VIOLET\nZARI", bg: "#6B2FB3", ink: "#F6E7FF", interest: "Custom saree", ...look("saree-violet-pose"), pos: "center 30%" },
    { title: "RANI\nPINK", bg: "#C2185B", ink: "#FFE3EF", interest: "Kurta set", ...look("kurta-pink-smile"), pos: "center 30%" },
    { title: "EMERALD\nTWIRL", bg: "#1E6B4A", ink: "#DDF5E8", interest: "Kidswear", ...look("kids-green-twirl"), pos: "center 35%" },
    { title: "BANDHANI\nBRIGHTS", bg: "#E0662A", ink: "#FFF0E2", interest: "Dress materials", ...look("boutique-fabrics"), pos: "center 50%" },
    { title: "GARDEN\nVIOLET", bg: "#4A1028", ink: "#F3DFB8", interest: "Custom saree", ...look("saree-violet-smile"), pos: "center 25%" },
    { title: "PINK\nBLOOM", bg: "#B8860B", ink: "#FFF6DC", interest: "Kurta set", ...look("kurta-pink-flower"), pos: "center 30%" },
  ],
};

/** Photo columns around the brand film */
export const filmWall = {
  left: ["saree-violet-full", "kurta-pink-walk", "kids-green-full", "boutique-dupattas", "saree-violet-twirl"].map(look),
  right: ["kurta-pink-twirl", "saree-violet-smile", "kids-green-dance", "boutique-akka", "kurta-pink-flower"].map(look),
};
