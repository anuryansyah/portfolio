export type PreloaderMode = "lift" | "shutter" | "square";
export type MenuTriggerVariant = "tab" | "stamp" | "stack";

export interface MotionConfig {
  preloaderEnabled: boolean;
  preloaderMode: PreloaderMode;
  menuTriggerVariant: MenuTriggerVariant;
  squareThemeWipe: boolean;
  heroDraggableStickers: boolean;
  heroRotatingStamp: boolean;
  heroWatermarkParallax: boolean;
  mechanicalStampReveal: boolean;
  blockWipeHeadings: boolean;
  scrollVelocityMarquee: boolean;
  odometerCounters: boolean;
  craftTypingEffect: boolean;
  sharedLayoutProjectModal: boolean;
  sharedLayoutStackOverlay: boolean;
  techDeckFanIn: boolean;
  emailCopyConfetti: boolean;
  keyboardShortcuts: boolean;
  projectCursorBadge: boolean;
  splitFlapText: boolean;
}

export const MOTION_CONFIG: MotionConfig = {
  preloaderEnabled: true,
  preloaderMode: "square",
  menuTriggerVariant: "tab",
  squareThemeWipe: true,
  heroDraggableStickers: true,
  heroRotatingStamp: true,
  heroWatermarkParallax: true,
  mechanicalStampReveal: false,
  blockWipeHeadings: false,
  scrollVelocityMarquee: true,
  odometerCounters: true,
  craftTypingEffect: true,
  sharedLayoutProjectModal: false,
  sharedLayoutStackOverlay: true,
  techDeckFanIn: true,
  emailCopyConfetti: true,
  keyboardShortcuts: true,
  projectCursorBadge: true,
  splitFlapText: true,
};
