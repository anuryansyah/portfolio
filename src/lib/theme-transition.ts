import { flushSync } from "react-dom";
import { MOTION_CONFIG } from "@/lib/motion-config";

interface ViewTransition {
  ready: Promise<void>;
  finished: Promise<void>;
  updateCallbackDone: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => ViewTransition;
};

let isTransitioning = false;
let releaseTimer: number | null = null;

/**
 * Bidirectional Outward Square Wipe:
 * Baik Light -> Dark, Dark -> Light, maupun ganti preset warna,
 * animasi selalu menyebar keluar berbentuk persegi dari koordinat tombol pemicu.
 * Dilengkapi lock `isTransitioning` agar spam tombol D/T tidak menumpuk GPU ViewTransition.
 */
export function runSquareThemeWipe(
  updateState: () => void,
  triggerEl?: HTMLElement | null
) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    updateState();
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const doc = document as DocumentWithViewTransition;

  // Jika transisi sebelumnya masih berjalan, langsung update state tanpa menumpuk ViewTransition baru
  if (
    isTransitioning ||
    !MOTION_CONFIG.squareThemeWipe ||
    prefersReducedMotion ||
    typeof doc.startViewTransition !== "function"
  ) {
    updateState();
    return;
  }

  isTransitioning = true;
  if (releaseTimer !== null) {
    window.clearTimeout(releaseTimer);
  }
  // Failsafe agar lock tidak pernah tersangkut
  releaseTimer = window.setTimeout(() => {
    isTransitioning = false;
    releaseTimer = null;
  }, 520);

  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let top = Math.round(vh / 2 - 20);
  let left = Math.round(vw / 2 - 20);
  let right = Math.round(vw / 2 - 20);
  let bottom = Math.round(vh / 2 - 20);

  if (triggerEl) {
    const rect = triggerEl.getBoundingClientRect();
    top = Math.max(0, Math.round(rect.top));
    left = Math.max(0, Math.round(rect.left));
    right = Math.max(0, Math.round(vw - rect.right));
    bottom = Math.max(0, Math.round(vh - rect.bottom));
  }

  try {
    const transition = doc.startViewTransition(() => {
      flushSync(() => {
        updateState();
      });
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `inset(${top}px ${right}px ${bottom}px ${left}px)`,
              "inset(0px 0px 0px 0px)",
            ],
          },
          {
            duration: 420,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      .catch(() => {
        // Ignore aborted transitions
      });

    transition.finished
      .catch(() => {
        // Ignore aborted transitions
      })
      .finally(() => {
        isTransitioning = false;
        if (releaseTimer !== null) {
          window.clearTimeout(releaseTimer);
          releaseTimer = null;
        }
      });
  } catch {
    isTransitioning = false;
    updateState();
  }
}
