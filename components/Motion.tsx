"use client";

import { useEffect } from "react";

export function Motion() {
  useEffect(() => {
    const sections = [".cover", ".philosophy", ".brew"].map((sel) =>
      document.querySelector<HTMLElement>(sel)!,
    );
    const [hero, story, brew] = sections;
    const motion = matchMedia(
      "(prefers-reduced-motion: no-preference) and (min-height:541px)",
    );
    const desktop = matchMedia("(min-width:900px) and (pointer:fine)");
    let cleanup: (() => void) | undefined;
    let run = 0;
    const setup = async () => {
      const id = ++run;
      cleanup?.();
      if (!motion.matches) return;
      const clamp = (x: number) => Math.min(1, Math.max(0, x));
      const ease = (t: number) => t * t * (3 - 2 * t);
      let zoom = -1;
      let goal = 0;
      let zoomFrame = 0;
      let last = 0;
      const renderZoom = (now: number) => {
        zoomFrame = 0;
        const dt = Math.max(0, Math.min(64, now - last));
        last = now;
        zoom += (goal - zoom) * (1 - Math.exp(-dt / 65));
        if (Math.abs(zoom - goal) < 0.0005) zoom = goal;
        brew.style.setProperty("--zoom", String(zoom));
        brew.classList.toggle("developed", zoom > 0.4);
        if (zoom !== goal) zoomFrame = requestAnimationFrame(renderZoom);
      };
      const update = () => {
        const h = hero.getBoundingClientRect();
        const a = story.getBoundingClientRect();
        const b = brew.getBoundingClientRect();
        const height = brew.firstElementChild!.clientHeight;
        if (h.bottom >= -20)
          hero.style.setProperty("--lift", Math.max(0, -h.top * 0.28) + "px");
        if (a.top <= innerHeight && a.bottom >= -20) {
          const travel = a.height - story.firstElementChild!.clientHeight;
          const lead = innerHeight * 0.23;
          const val = travel > 0 ? clamp((lead - a.top) / (travel + lead)) : 1;
          story.style.setProperty("--show", String(ease(val)));
        }
        if (b.top <= innerHeight && b.bottom >= -20) {
          const phase = clamp((-b.top / (b.height - height) - 0.06) / 0.76);
          goal = ease(phase);
          if (zoom < 0) {
            zoom = goal;
            renderZoom(performance.now());
          } else if (!zoomFrame && goal !== zoom) {
            last = performance.now();
            zoomFrame = requestAnimationFrame(renderZoom);
          }
        }
      };
      let raf = 0;
      const refresh = () => {
        if (!raf)
          raf = requestAnimationFrame(() => {
            raf = 0;
            update();
          });
      };
      window.addEventListener("scroll", refresh, { passive: true });
      window.addEventListener("resize", refresh);
      window.addEventListener("pageshow", refresh);
      update();
      const reset = () => {
        window.removeEventListener("scroll", refresh);
        window.removeEventListener("resize", refresh);
        window.removeEventListener("pageshow", refresh);
        cancelAnimationFrame(raf);
        cancelAnimationFrame(zoomFrame);
        hero.style.removeProperty("--lift");
        story.style.removeProperty("--show");
        brew.style.removeProperty("--zoom");
        brew.classList.remove("developed");
      };
      cleanup = reset;
      if (!desktop.matches) return;
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);
      if (id !== run) return;
      gsap.registerPlugin(ScrollTrigger);
      const smooth = new Lenis({
        autoRaf: true,
        lerp: 0.095,
        anchors: true,
        prevent: (el) => el.tagName === "DIALOG",
      });
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".bag img",
          { yPercent: 5, scale: 1.03 },
          {
            yPercent: -5,
            scale: 1.11,
            ease: "none",
            scrollTrigger: {
              trigger: ".bag",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          },
        );
      });
      const move = (e: PointerEvent) => {
        if (scrollY > hero.clientHeight) return;
        hero.style.setProperty(
          "--x",
          (e.clientX / innerWidth - 0.5) * 26 + "px",
        );
        hero.style.setProperty(
          "--y",
          (e.clientY / innerHeight - 0.5) * 15 + "px",
        );
      };
      window.addEventListener("pointermove", move, { passive: true });
      cleanup = () => {
        reset();
        ctx.revert();
        smooth.destroy();
        window.removeEventListener("pointermove", move);
      };
    };
    setup();
    motion.addEventListener("change", setup);
    desktop.addEventListener("change", setup);
    return () => {
      ++run;
      motion.removeEventListener("change", setup);
      desktop.removeEventListener("change", setup);
      cleanup?.();
    };
  }, []);
  return null;
}
