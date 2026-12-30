"use client";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [visible, setVisible] = useState(true);

  const headerRef = useRef<HTMLElement>(null);
  const visibleRef = useRef(true);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55%" },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    let previousY = window.scrollY;
    let accumulatedMovement = 0;
    let direction = 0;

    function updateVisibility() {
      frame = 0;
      const currentY = window.scrollY;
      const movement = currentY - previousY;
      const currentDirection = Math.sign(movement);
      const focusIsInNav = headerRef.current?.contains(document.activeElement) ?? false;

      if (currentDirection !== 0) {
        if (currentDirection !== direction) accumulatedMovement = 0;
        accumulatedMovement += movement;
        direction = currentDirection;
      }

      if (open || currentY <= 80 || focusIsInNav) {
        accumulatedMovement = 0;
        direction = 0;
        visibleRef.current = true;
        setVisible(true);
      } else if (visibleRef.current && accumulatedMovement >= 18) {
        accumulatedMovement = 0;
        visibleRef.current = false;
        setVisible(false);
      } else if (!visibleRef.current && accumulatedMovement <= -18) {
        accumulatedMovement = 0;
        visibleRef.current = true;
        setVisible(true);
      }

      previousY = currentY;
    }

    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateVisibility);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-4 z-30 mx-auto w-full max-w-6xl px-3 will-change-transform transition-[transform,opacity] duration-300 sm:px-5 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-24 opacity-0"
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div
        className="rounded-2xl border border-white/70 bg-background/85 px-4 shadow-[0_12px_36px_rgb(54_72_27/9%)] backdrop-blur-xl backdrop-saturate-150 sm:px-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-x-3">
          <a
            href="#home"
            className="group inline-flex min-h-[4.25rem] items-center gap-3 font-display text-base font-semibold text-foreground sm:text-lg"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-ink font-display text-sm font-bold tracking-tight text-white shadow-sm transition-colors group-hover:bg-accent group-hover:text-foreground"
            >
              SV
            </span>
            <span>Sathiya Vasudevan</span>
          </a>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-line bg-white/70 text-foreground transition duration-200 hover:border-accent/60 hover:bg-white hover:text-accent-ink focus-visible:outline-offset-2 lg:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>

          <nav
            id="primary-navigation"
            aria-label="Main navigation"
            className={`${open ? "nav-links-open flex" : "hidden"} order-3 w-full flex-col gap-1 border-t border-line/80 py-3 lg:order-none lg:ml-auto lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-1 lg:border-0 lg:py-0`}
          >
            {nav.map((n) => {
              const id = n.toLowerCase();
              const isActive = active === id;
              return (
                <a
                  key={n}
                  href={`#${id}`}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors duration-200 hover:bg-white/60 hover:text-accent-ink ${
                    isActive ? "bg-white/70 text-accent-ink" : "text-muted"
                  }`}
                >
                  {n}
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
