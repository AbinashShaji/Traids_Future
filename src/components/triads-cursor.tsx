/**
 * FILE: src/components/triads-cursor.tsx
 *
 * Unique Triads Future kinetic cursor — zero classic mouse-arrow shape.
 *
 * Design & interactions:
 * - Default: Instant 1:1 white/blue micro-orb core + damped trailing equilateral
 *   Triads triangle frame reacting subtly to movement tilt.
 * - Hover (links/buttons/tabs): Delta locks upright, expands, tints electric blue.
 * - View (project/media links): Clean circular `VIEW` lens.
 * - Drag (testimonial slider): Clean circular `DRAG` lens.
 * - Auto-scroll gesture ("double-click & pull"):
 *   - Double-click and HOLD the second press on empty space (ignores links,
 *     buttons, inputs, dialogs, iframes).
 *   - Cursor arms (`↕`) cleanly while held.
 *   - Pull DOWN (> 14px) -> starts brisk auto-scroll DOWN (`↓`, 420px/s).
 *   - Pull UP (< -14px) -> starts brisk auto-scroll UP (`↑`, 420px/s).
 *   - Once released, auto-scroll keeps cruising smoothly (synced with Lenis).
 *   - Moving the mouse (> 8px after release), wheel, keydown, click, or leaving
 *     the window stops auto-scroll immediately.
 * - Text inputs & iframes (e.g. Google Maps): Restores native cursor cleanly.
 *
 * Performance:
 * - Zero React re-renders on pointer move (100% imperative `translate3d`).
 * - On-demand `requestAnimationFrame` (stops completely at idle = 0% CPU/GPU).
 * - Automatically disabled on touch devices, `prefers-reduced-motion: reduce`, and CMS.
 */
"use client";

import * as React from "react";
import { useLenis } from "../providers/lenis-provider";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [role="tab"], [role="dialog"], summary, label[for], input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"]';
const MEDIA_LINK_SELECTOR = 'a:has(img), a:has(video), [data-cursor="view"]';
const DRAG_SELECTOR = '[data-cursor="drag"], [data-tf-voices-stage]';
const TEXT_INPUT_SELECTOR =
  'input:not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, [contenteditable="true"]';

const LERP_BASE = 0.16;
const SETTLE_EPS = 0.12;
const DOUBLE_TAP_WINDOW_MS = 360;
const PULL_ACTIVATE_PX = 14;
const AUTO_SCROLL_SPEED_PX_PER_SEC = 420;
const AUTO_SCROLL_STOP_MOVE_PX = 8;

type CursorMode = "idle" | "hover" | "view" | "drag" | "armed" | "auto";

export const TriadsCursor: React.FC = () => {
  const { getLenis } = useLenis();
  const coreRef = React.useRef<HTMLDivElement>(null);
  const frameRef = React.useRef<HTMLDivElement>(null);
  const labelRef = React.useRef<HTMLSpanElement>(null);

  React.useEffect(() => {
    const coreEl = coreRef.current;
    const frameEl = frameRef.current;
    const labelEl = labelRef.current;
    if (!coreEl || !frameEl || !labelEl) return;

    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let rafId = 0;
    let enabled = false;
    let visible = false;
    let suppressed = false;
    let pressed = false;
    let mode: CursorMode = "idle";

    // Double-click-hold-and-pull auto-scroll state
    let lastDownTime = 0;
    let lastDownX = 0;
    let lastDownY = 0;
    let arming = false;
    let armOriginY = 0;
    let autoScrolling = false;
    let autoDir: 1 | -1 = 1;
    let autoStopArmed = false;
    let autoOriginX = 0;
    let autoOriginY = 0;
    let autoLastTs = 0;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let tiltDeg = 0;
    let lastTs = 0;

    const applyState = () => {
      const show = visible && !suppressed;
      coreEl.style.opacity = show ? "1" : "0";
      frameEl.style.opacity = show ? "1" : "0";

      const effectiveMode: CursorMode | "press" = autoScrolling
        ? "auto"
        : arming
          ? "armed"
          : pressed
            ? "press"
            : mode;
      coreEl.setAttribute(
        "data-mode",
        autoScrolling ? "auto" : arming ? "armed" : mode
      );
      coreEl.setAttribute("data-press", pressed ? "1" : "0");
      frameEl.setAttribute("data-mode", effectiveMode);

      if (autoScrolling) {
        labelEl.textContent = autoDir === 1 ? "↓" : "↑";
      } else if (arming) {
        labelEl.textContent = "↕";
      } else if (mode === "view") {
        labelEl.textContent = "VIEW";
      } else if (mode === "drag") {
        labelEl.textContent = "DRAG";
      } else {
        labelEl.textContent = "";
      }

      document.documentElement.classList.toggle(
        "tf-cursor-suppressed",
        suppressed
      );
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
      autoLastTs = 0;
    };

    const getScrollPosition = () => {
      const lenis = getLenis();
      return lenis ? lenis.scroll : window.scrollY;
    };

    const getMaxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const stopAutoScroll = () => {
      if (!autoScrolling && !arming) return;
      autoScrolling = false;
      arming = false;
      autoStopArmed = false;
      autoLastTs = 0;
      applyState();
    };

    const tick = (ts: number) => {
      const dt = lastTs ? Math.min((ts - lastTs) / 16.6667, 2.5) : 1;
      lastTs = ts;

      // Brisk continuous auto-scroll synced with Lenis
      if (autoScrolling) {
        const dtMs = autoLastTs ? Math.min(ts - autoLastTs, 48) : 16.67;
        autoLastTs = ts;

        const maxScroll = getMaxScroll();
        if (maxScroll <= 1) {
          stopAutoScroll();
        } else {
          let nextY =
            getScrollPosition() +
            autoDir * AUTO_SCROLL_SPEED_PX_PER_SEC * (dtMs / 1000);

          if (nextY >= maxScroll) {
            nextY = maxScroll;
            autoScrolling = false;
            autoStopArmed = false;
            autoLastTs = 0;
            applyState();
          } else if (nextY <= 0) {
            nextY = 0;
            autoScrolling = false;
            autoStopArmed = false;
            autoLastTs = 0;
            applyState();
          }

          const lenis = getLenis();
          if (lenis) {
            lenis.scrollTo(nextY, { immediate: true, force: true });
          } else {
            window.scrollTo({ top: nextY, behavior: "instant" });
          }
        }
      }

      const alpha = 1 - Math.pow(1 - LERP_BASE, dt);
      const dx = targetX - currentX;
      const dy = targetY - currentY;

      currentX += dx * alpha;
      currentY += dy * alpha;

      const dist = Math.hypot(dx, dy);

      const desiredTilt =
        mode === "idle" && !autoScrolling && !arming
          ? Math.max(-22, Math.min(22, dx * 0.65))
          : 0;
      tiltDeg += (desiredTilt - tiltDeg) * alpha;

      let scale = 1;
      if (pressed && !autoScrolling && !arming) {
        scale = mode === "view" || mode === "drag" ? 0.9 : 0.78;
      } else if (mode === "hover" && !autoScrolling && !arming) {
        scale = 1.28;
      } else if (dist > 1 && mode === "idle" && !autoScrolling && !arming) {
        scale = 1 + Math.min(dist * 0.004, 0.1);
      }

      frameEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${tiltDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`;

      const needsMoreFrames =
        autoScrolling ||
        dist > SETTLE_EPS ||
        Math.abs(tiltDeg - desiredTilt) > 0.25;

      if (needsMoreFrames) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentX = targetX;
        currentY = targetY;
        tiltDeg = desiredTilt;
        const settledScale =
          pressed && !autoScrolling && !arming
            ? mode === "view" || mode === "drag"
              ? 0.9
              : 0.78
            : mode === "hover" && !autoScrolling && !arming
              ? 1.28
              : 1;
        frameEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%) rotate(${tiltDeg}deg) scale(${settledScale})`;
        stopLoop();
      }
    };

    const startLoop = () => {
      if (!rafId && enabled) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const classify = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        suppressed = false;
        mode = "idle";
        return;
      }
      if (target.closest("iframe") || target.closest(TEXT_INPUT_SELECTOR)) {
        suppressed = true;
        mode = "idle";
        return;
      }
      suppressed = false;
      if (target.closest(MEDIA_LINK_SELECTOR)) {
        mode = "view";
      } else if (
        target.closest(DRAG_SELECTOR) &&
        !target.closest(INTERACTIVE_SELECTOR)
      ) {
        mode = "drag";
      } else if (target.closest(INTERACTIVE_SELECTOR)) {
        mode = "hover";
      } else {
        mode = "idle";
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      // Double-click + hold + pull down/up selects direction & triggers auto-scroll
      if (arming && pressed) {
        const pullY = e.clientY - armOriginY;
        if (Math.abs(pullY) >= PULL_ACTIVATE_PX) {
          arming = false;
          autoScrolling = true;
          autoDir = pullY > 0 ? 1 : -1;
          autoStopArmed = false; // wait until pointerup before mouse-move stops it
          autoLastTs = 0;
          window.getSelection()?.removeAllRanges();
        }
      } else if (autoScrolling && autoStopArmed) {
        // After releasing, moving the mouse (> 8px jitter guard) stops auto-scroll
        const moved = Math.hypot(
          e.clientX - autoOriginX,
          e.clientY - autoOriginY
        );
        if (moved > AUTO_SCROLL_STOP_MOVE_PX) {
          stopAutoScroll();
        }
      }

      targetX = e.clientX;
      targetY = e.clientY;
      coreEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;

      if (!visible) {
        currentX = targetX;
        currentY = targetY;
        frameEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
        visible = true;
      }

      classify(e.target);
      applyState();
      startLoop();
    };

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      classify(e.target);
      applyState();
      startLoop();
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      if (e.button !== 0) return;

      // Clicking while auto-scrolling stops it cleanly
      if (autoScrolling) {
        stopAutoScroll();
        pressed = true;
        applyState();
        startLoop();
        return;
      }

      pressed = true;
      const target = e.target;
      const blocked =
        target instanceof Element &&
        Boolean(
          target.closest(INTERACTIVE_SELECTOR) ||
            target.closest(TEXT_INPUT_SELECTOR) ||
            target.closest("iframe")
        );

      const now = performance.now();
      const closeInTime = now - lastDownTime <= DOUBLE_TAP_WINDOW_MS;
      const closeInSpace =
        Math.hypot(e.clientX - lastDownX, e.clientY - lastDownY) <= 28;

      if (!blocked && closeInTime && closeInSpace && getMaxScroll() > 1) {
        // Double-click held down: arm the pull-up/pull-down gesture!
        arming = true;
        armOriginY = e.clientY;
        lastDownTime = 0;
        window.getSelection()?.removeAllRanges();
      } else {
        arming = false;
        lastDownTime = blocked ? 0 : now;
        lastDownX = e.clientX;
        lastDownY = e.clientY;
      }

      applyState();
      startLoop();
    };

    const onUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      pressed = false;

      if (arming) {
        // Released without pulling up/down -> cancel cleanly
        arming = false;
      } else if (autoScrolling && !autoStopArmed) {
        // Lock origin on release so the next mouse movement stops auto-scroll
        autoStopArmed = true;
        autoOriginX = e.clientX;
        autoOriginY = e.clientY;
      }

      applyState();
      startLoop();
    };

    const onUserInterrupt = () => {
      if (autoScrolling || arming) {
        stopAutoScroll();
      }
    };

    const onLeave = () => {
      visible = false;
      pressed = false;
      stopAutoScroll();
      applyState();
      stopLoop();
    };

    const attach = () => {
      if (enabled) return;
      enabled = true;
      document.documentElement.classList.add("tf-custom-cursor");
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerover", onOver, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      window.addEventListener("wheel", onUserInterrupt, { passive: true });
      window.addEventListener("keydown", onUserInterrupt, { passive: true });
      window.addEventListener("touchstart", onUserInterrupt, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      window.addEventListener("blur", onLeave);
    };

    const detach = () => {
      if (!enabled) return;
      enabled = false;
      visible = false;
      suppressed = false;
      pressed = false;
      stopAutoScroll();
      document.documentElement.classList.remove(
        "tf-custom-cursor",
        "tf-cursor-suppressed"
      );
      applyState();
      stopLoop();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("wheel", onUserInterrupt);
      window.removeEventListener("keydown", onUserInterrupt);
      window.removeEventListener("touchstart", onUserInterrupt);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };

    const sync = () => {
      if (pointerQuery.matches && !motionQuery.matches) attach();
      else detach();
    };

    sync();
    pointerQuery.addEventListener("change", sync);
    motionQuery.addEventListener("change", sync);

    return () => {
      pointerQuery.removeEventListener("change", sync);
      motionQuery.removeEventListener("change", sync);
      detach();
    };
  }, [getLenis]);

  return (
    <>
      {/* Trailing Kinetic Triads Triangle Frame / Contextual VIEW, DRAG & Auto-Scroll Lens */}
      <div
        ref={frameRef}
        aria-hidden="true"
        data-mode="idle"
        className="tf-cursor-frame pointer-events-none fixed top-0 left-0 z-[129] flex items-center justify-center opacity-0"
      >
        <svg
          viewBox="0 0 36 32"
          fill="none"
          className="tf-cursor-delta w-9 h-8"
        >
          <path
            d="M18 2L33.5 29.5H2.5L18 2Z"
            className="tf-cursor-delta-path"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>

        <span
          ref={labelRef}
          className="tf-cursor-label font-mono text-[9.5px] font-semibold tracking-[0.18em] text-white select-none"
        />
      </div>

      {/* 1:1 Precision Micro-Orb Core */}
      <div
        ref={coreRef}
        aria-hidden="true"
        data-mode="idle"
        data-press="0"
        className="tf-cursor-core pointer-events-none fixed top-0 left-0 z-[130] opacity-0"
      />
    </>
  );
};
