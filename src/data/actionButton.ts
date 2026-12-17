import type { ResponsiveSrc } from "@/types/media";

export type ActionButtonItem = {
  name: string;
  text: string;
  imagePath: ResponsiveSrc;
};

export const ACTION_BUTTON_ITEMS: ActionButtonItem[] = [
  {
    name: "ring_silent",
    text: "Silent mode",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_ring_silent_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_ring_silent_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_ring_silent_large.jpg",
    },
  },
  {
    name: "focus",
    text: "Focus",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_focus_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_focus_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_focus_large.jpg",
    },
  },
  {
    name: "camera",
    text: "Camera",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_camera_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_camera_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_camera_large.jpg",
    },
  },
  {
    name: "flashlight",
    text: "Flashlight",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_flashlight_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_flashlight_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_flashlight_large.jpg",
    },
  },
  {
    name: "voice_memos",
    text: "Voice Memo",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_voice_memos_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_voice_memos_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_voice_memos_large.jpg",
    },
  },
  {
    name: "translate",
    text: "Translate",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_translate_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_translate_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_translate_large.jpg",
    },
  },
  {
    name: "magnifier",
    text: "Magnifier",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_magnifier_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_magnifier_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_magnifier_large.jpg",
    },
  },
  {
    name: "shortcuts",
    text: "Shortcut",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_shortcuts_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_shortcuts_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_shortcuts_large.jpg",
    },
  },
  {
    name: "accessibility",
    text: "Accessibility",
    imagePath: {
      mo: "/assets/imgs/action-button/action_screen_accessibility_small.jpg",
      tb: "/assets/imgs/action-button/action_screen_accessibility_medium.jpg",
      pc: "/assets/imgs/action-button/action_screen_accessibility_large.jpg",
    },
  },
];
