export type ViewerItem = {
  name: string;
  title: string;
  color: string;
  texturePath: string;
};

export const VIEWER_ITEMS: ViewerItem[] = [
  {
    name: "natural",
    title: "iPhone 15 Pro in Natural Titanium",
    color: "#8F8A81",
    texturePath: "/assets/imgs/viewer/viewer_texture_natural.png",
  },
  {
    name: "blue",
    title: "iPhone 15 Pro in Blue Titanium",
    color: "#414550",
    texturePath: "/assets/imgs/viewer/viewer_texture_blue.png",
  },
  {
    name: "white",
    title: "iPhone 15 Pro in White Titanium",
    color: "#DEDDD7",
    texturePath: "/assets/imgs/viewer/viewer_texture_white.png",
  },
  {
    name: "black",
    title: "iPhone 15 Pro in Black Titanium",
    color: "#424242",
    texturePath: "/assets/imgs/viewer/viewer_texture_black.png",
  },
];
