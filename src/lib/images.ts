// All placeholder photos live here so they're easy to swap later.
// To use your own: drop files in /public/images and change `src`
// to e.g. "/images/hero.jpg".

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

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
  services: {
    permanent: {
      src: unsplash("photo-1673542004108-7ed4128d4b66", 1000),
      alt: "House at night with its roofline lit up",
    },
    string: {
      src: unsplash("photo-1544397838-37a35169ebf0", 1000),
      alt: "Tree wrapped in string lights beside a house",
    },
    pathway: {
      src: unsplash("photo-1706164971309-fb4785fe6ceb", 1000),
      alt: "Modern home with a lit walkway leading to the front door",
    },
    wall: {
      src: unsplash("photo-1616756405607-590773a1fbf4", 1000),
      alt: "Home exterior lit with wall and flood lights at night",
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
