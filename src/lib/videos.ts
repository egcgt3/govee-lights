// Short, muted clips of real installs. Files live in /public/videos.
// Each has an .mp4 (H.264, no audio) and a .jpg poster frame.

export type InstallVideo = { slug: string; title: string; caption: string };

export const videos: InstallVideo[] = [
  {
    slug: "install-backyard",
    title: "Rainbow roofline",
    caption: "Multicolor permanent lights washing the walls in color",
  },
  {
    slug: "install-garage",
    title: "Garage glow",
    caption: "Bright color bands across the garage and front eaves",
  },
  {
    slug: "install-red-green",
    title: "Holiday red & green",
    caption: "A two-story home switching between Christmas colors",
  },
  {
    slug: "install-roofline-white",
    title: "Classic warm white",
    caption: "Clean warm-white outline along every roof peak",
  },
];
