import type { ResponsiveSrc } from "@/types/media";

export type HighlightItem = {
  tag: string;
  textLists: string[];
  videoPath: ResponsiveSrc;
  imagePath: ResponsiveSrc;
};

export const HIGHLIGHT_ITEMS: HighlightItem[] = [
  {
    tag: "chip",
    textLists: ["Enter A17 Pro.", "Game‑changing chip.", "Groundbreaking performance."],
    videoPath: {
      mo: "/assets/imgs/highlights/highlights-chip-small.mp4",
      tb: "/assets/imgs/highlights/highlights-chip-medium.mp4",
      pc: "/assets/imgs/highlights/highlights-chip-large.mp4",
    },
    imagePath: {
      mo: "/assets/imgs/highlights/highlights_chip_endframe_small.jpg",
      tb: "/assets/imgs/highlights/highlights_chip_endframe_medium.jpg",
      pc: "/assets/imgs/highlights/highlights_chip_endframe_large.jpg",
    },
  },
  {
    tag: "titanium",
    textLists: ["Titanium.", "So strong. So light. So Pro."],
    videoPath: {
      mo: "/assets/imgs/highlights/highlights-titanium-small.mp4",
      tb: "/assets/imgs/highlights/highlights-titanium-medium.mp4",
      pc: "/assets/imgs/highlights/highlights-titanium-large.mp4",
    },
    imagePath: {
      mo: "/assets/imgs/highlights/highlights_titanium_endframe_small.jpg",
      tb: "/assets/imgs/highlights/highlights_titanium_endframe_medium.jpg",
      pc: "/assets/imgs/highlights/highlights_titanium_endframe_large.jpg",
    },
  },
  {
    tag: "zoom",
    textLists: ["iPhone 15 Pro Max has the", "longest optical zoom in", "iPhone ever. Far out."],
    videoPath: {
      mo: "/assets/imgs/highlights/highlights-zoom-small.mp4",
      tb: "/assets/imgs/highlights/highlights-zoom-medium.mp4",
      pc: "/assets/imgs/highlights/highlights-zoom-large.mp4",
    },
    imagePath: {
      mo: "/assets/imgs/highlights/highlights_zoom_endframe_small.jpg",
      tb: "/assets/imgs/highlights/highlights_zoom_endframe_medium.jpg",
      pc: "/assets/imgs/highlights/highlights_zoom_endframe_large.jpg",
    },
  },
  {
    tag: "actionButton",
    textLists: ["All-new Action button.", "What will yours do?"],
    videoPath: {
      mo: "/assets/imgs/highlights/highlights-actionButton-small.mp4",
      tb: "/assets/imgs/highlights/highlights-actionButton-medium.mp4",
      pc: "/assets/imgs/highlights/highlights-actionButton-large.mp4",
    },
    imagePath: {
      mo: "/assets/imgs/highlights/highlights_actionButton_endframe_small.jpg",
      tb: "/assets/imgs/highlights/highlights_actionButton_endframe_medium.jpg",
      pc: "/assets/imgs/highlights/highlights_actionButton_endframe_large.jpg",
    },
  },
];
