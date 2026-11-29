import { useEffect } from "react";

/**
 * Inline script (runs before React hydrates) – hides `.reveal` / `[data-reveal]`
 * elements until the hook below takes over, so nothing flashes on first paint.
 * Failsafe: if the hook never starts (JS error), everything is shown after 4s.
 */
export const revealInitScript = `(function(){var d=document.documentElement;d.classList.add('reveal-js');setTimeout(function(){if(!window.__revealReady){d.classList.remove('reveal-js');}},4000);})();`;

type Direction = "left" | "right" | "up" | "down" | "zoom" | "pop" | "fade";

const SELECTOR = ".reveal, [data-reveal]";
const DIRECTIONS: Direction[] = ["left", "right", "up", "down", "zoom", "pop", "fade"];

/** Page position that ignores CSS transforms. */
function pageBox(el: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top, width: el.offsetWidth };
}

/** How many `.reveal` siblings come before this element (used to alternate left / right in stacked lists). */
function siblingIndex(el: HTMLElement) {
  const parent = el.parentElement;
  if (!parent) return 0;
  let index = 0;
  for (const child of Array.from(parent.children)) {
    if (child === el) break;
    if (child.matches(SELECTOR)) index += 1;
  }
  return index;
}

/**
 * Decide where an element slides in from:
 *  - data-reveal="left|right|up|down|zoom|pop|fade" always wins
 *  - narrow elements: left side of the screen -> from left, right side -> from right, middle -> from below
 *  - full-width elements (single column / mobile): alternate left, right, left, right…
 */
function pickDirection(el: HTMLElement): Direction {
  const explicit = el.dataset.reveal as Direction | undefined;
  if (explicit && DIRECTIONS.includes(explicit)) return explicit;

  const viewport = document.documentElement.clientWidth || window.innerWidth || 1;
  const { left, width } = pageBox(el);

  if (width / viewport <= 0.6) {
    const centre = (left + width / 2) / viewport;
    if (centre < 0.42) return "left";
    if (centre > 0.58) return "right";
    return "up";
  }
  return Number(el.dataset.revealIndex ?? 0) % 2 === 0 ? "left" : "right";
}

/**
 * Global scroll animation – plays ONE time per element.
 *
 *  - Scrolling DOWN: each element slides in (left / right / up) the first time it reaches the screen.
 *  - Scrolling UP (or anything already shown): no animation, the page just scrolls normally.
 *
 * Call ONCE in the root layout. Works on every element with the `reveal` class or a `data-reveal` attribute.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const root = document.documentElement;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      root.classList.remove("reveal-js");
      return;
    }

    (window as unknown as { __revealReady?: boolean }).__revealReady = true;

    const pending = new Set<HTMLElement>(); // elements that have not been revealed yet
    let lastY = window.scrollY;
    let scrollingUp = false;
    let frame = 0;

    /** Reveal elements. instant = no animation (used when scrolling up). */
    const reveal = (list: HTMLElement[], instant: boolean) => {
      const fresh = list.filter((el) => pending.has(el));

      fresh.forEach((el) => {
        pending.delete(el);
        io.unobserve(el);
      });

      if (instant) {
        fresh.forEach((el) => {
          el.dataset.revealState = "shown";
        });
        return;
      }

      // small, soft stagger: row by row, left to right
      const boxes = fresh
        .map((el) => ({ el, ...pageBox(el) }))
        .sort((a, b) => a.top - b.top || a.left - b.left);

      let row = -1;
      let rowTop = -Infinity;
      let rank = 0;
      for (const item of boxes) {
        if (item.top - rowTop > 48) {
          row += 1;
          rank = 0;
          rowTop = item.top;
        }
        const stagger = Number(item.el.dataset.revealStagger) || 100;
        const auto = Math.min(row, 3) * 60 + Math.min(rank, 7) * stagger;
        const custom = item.el.dataset.revealDelay;
        const delay = custom !== undefined ? Number(custom) || 0 : auto;
        if (custom === undefined) rank += 1;

        item.el.dataset.revealDir = pickDirection(item.el);
        item.el.style.setProperty("--reveal-delay", `${delay}ms`);
        item.el.dataset.revealState = "in";
      }
    };

    const io: IntersectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement);
        if (visible.length) reveal(visible, scrollingUp);
      },
      // element must be a little inside the screen before it animates, so you actually see it slide in
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );

    const register = (el: Element) => {
      const node = el as HTMLElement;
      if (pending.has(node) || node.dataset.revealState === "shown" || node.dataset.revealState === "in") return;
      node.dataset.revealIndex = String(siblingIndex(node));
      if (!node.dataset.revealState) node.dataset.revealState = "idle";
      pending.add(node);
      io.observe(node);
    };

    const registerTree = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches(SELECTOR)) register(node);
      node.querySelectorAll(SELECTOR).forEach(register);
    };

    const unregisterTree = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      const drop = (el: Element) => {
        io.unobserve(el);
        pending.delete(el as HTMLElement);
      };
      if (node.matches(SELECTOR)) drop(node);
      node.querySelectorAll(SELECTOR).forEach(drop);
    };

    // Track scroll direction + make sure elements at the very end of the page are never left hidden
    const onScroll = () => {
      const y = window.scrollY;
      if (y !== lastY) scrollingUp = y < lastY;
      lastY = y;

      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (!atBottom || pending.size === 0) return;
        const stuck = Array.from(pending).filter((el) => {
          const rect = el.getBoundingClientRect();
          return rect.top < window.innerHeight && rect.bottom > 0;
        });
        if (stuck.length) reveal(stuck, false);
      });
    };

    // After the slide finishes, settle into a plain visible state (frees will-change)
    const onAnimationEnd = (event: AnimationEvent) => {
      const el = event.target as HTMLElement;
      if (event.animationName === "reveal-move" && el.dataset?.revealState === "in") {
        el.dataset.revealState = "shown";
      }
    };

    // Pages change client-side, so watch for new elements
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.removedNodes.forEach(unregisterTree);
        record.addedNodes.forEach(registerTree);
      }
    });

    document.addEventListener("animationend", onAnimationEnd);
    window.addEventListener("scroll", onScroll, { passive: true });

    registerTree(document.body);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      io.disconnect();
      mutations.disconnect();
      document.removeEventListener("animationend", onAnimationEnd);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
}