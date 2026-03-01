const complex5to1 = "/img/complex5to1.png";
const complex5to1from3to1 = "/img/complex5to1from3to1.png";
const countingTension3to1 = "/img/countingTension3to1.png";
const countingTension3to1piggyback = "/img/countingTension3to1piggy-back.png";
const countingTension5to1 = "/img/countingTension5to1.png";
const countingTension7to1 = "/img/countingTension7to1.png";
const frictionefficiency = "/img/friction-efficiency.png";
const frictionefficiency5n3to1 = "/img/friction-efficiency5n3to1.png";
const frictionefficiency5to1differences =
  "/img/friction-efficiency5to1differences.png";
const frictionefficiency5to1pullyPlacement =
  "/img/friction-efficiency5to1pullyPlacement.png";
const friction7p5mmrope = "/img/friction7p5mmrope.png";
const mechanicalAdvantageSystems = "/img/mechanicalAdvantageSystems.png";
const simple5to1 = "/img/simple5to1.png";
const simple5to1from3to1 = "/img/simple5to1from3to1.png";

export type ImageT = {
  src: string;
  alt: string;
};
export type ImagesT = Array<ImageT>;
export type ImagesAT = Array<ImagesT>;

export const images: ImagesT = [
  { src: countingTension3to1, alt: "Tension 3-1" },
  { src: countingTension5to1, alt: "Tension 5-1" },
  { src: friction7p5mmrope, alt: "Friction 7.5mm" },
  { src: frictionefficiency, alt: "Friction" },
  { src: frictionefficiency5n3to1, alt: "Friction 5n3-1" },
  { src: countingTension7to1, alt: "Tension 7-1" },
];

export const images2: ImagesT = [
  {
    src: frictionefficiency5to1differences,
    alt: "Friction 5-1",
  },
  {
    src: frictionefficiency5to1pullyPlacement,
    alt: "Friction 5-1",
  },
];

export const images3: ImagesT = [
  { src: complex5to1from3to1, alt: "Complex 5-1 = 3-1" },
  { src: complex5to1, alt: "Complex 5-1" },
  { src: simple5to1from3to1, alt: "5-1 = 3-1" },
  { src: simple5to1, alt: "Simple 5-1" },
  { src: mechanicalAdvantageSystems, alt: "MA Systems" },
  {
    src: countingTension3to1piggyback,
    alt: "Tension 3-1 Piggyback",
  },
];

export const imgsA: ImagesAT = [images, images2, images3];
