// All placeholder photos live here so they're easy to swap later.
// To use your own: drop files in /public/images and change `src`
// to e.g. "/images/hero.jpg".

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Placeholder only — see note on `services` below.
const govee = (file: string) =>
  `https://cdn.shopify.com/s/files/1/0512/3489/8105/files/${file}`;

export type SiteImage = { src: string; alt: string };

export const images = {
  hero: {
    src: unsplash("photo-1748063578185-3d68121b11ff", 2000),
    alt: "Modern home exterior glowing with outdoor lights at dusk",
  },
  about: {
    src: unsplash("photo-1572249930263-64fc5bbdb14b", 1200),
    alt: "Colorful LED lights",
  },
  // ⚠️ TEMPORARY PLACEHOLDERS — Govee's own product photos, linked from
  // their store CDN for local preview only. Do NOT launch with these:
  // replace with photos of your own installs (or Govee-approved assets).
  services: {
    permanent: {
      src: govee("govee-permanent-outdoor-christmas-rgbic-light_68decf22-a036-400d-ba76-cb8de3f5c64c.jpg"),
      alt: "Two-story house with colorful permanent outdoor lights along the roofline",
    },
    string: {
      src: govee("Daily-p_2x_6b05fc2c-d1c6-43a3-82fe-ff34c54a4c37.jpg"),
      alt: "Outdoor string lights glowing over a backyard",
    },
    pathway: {
      src: govee("1-pc.jpg"),
      alt: "Color-changing pathway lights along a garden walkway",
    },
    wall: {
      src: govee("1_6545dea7-f302-4145-a928-ae99fabec820.jpg"),
      alt: "Up-and-down wall lights washing a home's exterior in color",
    },
  },
  gallery: [
    { src: unsplash("photo-1576692155415-95f820a2c4c1", 1200), alt: "Well-lit house at night" },
    { src: unsplash("photo-1664289342468-fa99588e60b8", 1200), alt: "House with holiday lights" },
    { src: unsplash("photo-1470938017644-581bd9737a31", 1200), alt: "Lights along a roof edge" },
    { src: unsplash("photo-1766671617424-d77a5c24de2d", 1200), alt: "House illuminated by warm lights at night" },
    { src: unsplash("photo-1642184665676-636ffd0c3afe", 1200), alt: "House covered in festive lights" },
    { src: unsplash("photo-1754522616772-c829b747541c", 1200), alt: "House adorned with lights at dusk" },
    { src: unsplash("photo-1696393800648-662c06289a5e", 1200), alt: "Large white house lit up at night" },
    { src: unsplash("photo-1783490244502-cd5f236e3780", 1200), alt: "Modern house with pool illuminated at night" },
  ] satisfies SiteImage[],
};
