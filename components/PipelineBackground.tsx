"use client";

import { useEffect, useRef } from "react";

const route =
  "M 150 468 C 252 348 343 352 430 492 S 600 620 695 426 S 858 354 940 501 S 1100 586 1190 426 S 1364 360 1480 456";

const stagePoints = [
  [170, 470],
  [430, 492],
  [695, 426],
  [940, 501],
  [1190, 426],
  [1480, 456],
];

export default function PipelineBackground() {
  const routeRef = useRef<SVGPathElement>(null);
  const activeRouteRef = useRef<SVGPathElement>(null);
  const travelerRef = useRef<SVGGElement>(null);
  const particleRefs = useRef<Array<SVGGElement | null>>([]);
  const stageRefs = useRef<Array<SVGGElement | null>>([]);

  useEffect(() => {
    let frame = 0;
    let pathLength = 0;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const draw = () => {
      frame = 0;
      const path = routeRef.current;
      const traveler = travelerRef.current;
      if (!path || !traveler) return;

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (pathLength === 0) pathLength = path.getTotalLength();
      const progress = reducedMotion.matches || maxScroll <= 0
        ? reducedMotion.matches ? 1 : 0
        : Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const length = pathLength;
      const distance = length * progress;
      const position = path.getPointAtLength(distance);
      const before = path.getPointAtLength(Math.max(0, distance - 1));
      const after = path.getPointAtLength(Math.min(length, distance + 1));
      const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;

      activeRouteRef.current?.setAttribute("stroke-dasharray", `${length}`);
      activeRouteRef.current?.setAttribute("stroke-dashoffset", `${length - distance}`);
      traveler.setAttribute(
        "transform",
        `translate(${position.x} ${position.y}) rotate(${angle})`,
      );

      const stageProgress = progress * (stagePoints.length - 1);
      stageRefs.current.forEach((stage, index) => {
        if (stage) {
          const distanceFromProgress = Math.abs(index - stageProgress);
          stage.style.opacity = String(Math.max(0.24, 0.76 - distanceFromProgress * 0.25));
        }
      });

      particleRefs.current.forEach((particle, index) => {
        if (!particle) return;
        const particleProgress = progress + (index + 1) * 0.12;
        if (reducedMotion.matches || particleProgress > 1) {
          particle.style.opacity = "0";
          return;
        }
        const particlePosition = path.getPointAtLength(length * particleProgress);
        particle.setAttribute(
          "transform",
          `translate(${particlePosition.x} ${particlePosition.y})`,
        );
        particle.style.opacity = "0.5";
      });
    };

    const scheduleDraw = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    scheduleDraw();
    window.addEventListener("scroll", scheduleDraw, { passive: true });
    window.addEventListener("resize", scheduleDraw);
    reducedMotion.addEventListener("change", scheduleDraw);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleDraw);
      window.removeEventListener("resize", scheduleDraw);
      reducedMotion.removeEventListener("change", scheduleDraw);
    };
  }, []);

  return (
    <svg
      className="pipeline-art"
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path
        className="pipeline-art__rail"
        d="M 115 412 C 250 286 346 292 435 437 S 610 568 704 371 S 865 293 947 446 S 1110 530 1198 371 S 1378 298 1510 403"
      />
      <path
        className="pipeline-art__rail"
        d="M 119 526 C 254 402 350 411 435 547 S 606 672 697 481 S 859 406 934 558 S 1098 643 1183 480 S 1366 407 1507 510"
      />
      <path ref={routeRef} className="pipeline-art__route" d={route} />
      <path ref={activeRouteRef} className="pipeline-art__route pipeline-art__route--active" d={route} />

      <g
        ref={(node) => {
          particleRefs.current[0] = node;
        }}
        className="pipeline-art__particle"
        transform="translate(330 388)"
      >
        <circle r="5" />
      </g>
      <g
        ref={(node) => {
          particleRefs.current[1] = node;
        }}
        className="pipeline-art__particle"
        transform="translate(545 500)"
      >
        <circle r="3.5" />
      </g>
      <g
        ref={travelerRef}
        className="pipeline-art__traveler"
        transform="translate(170 470)"
      >
        <rect x="-20" y="-25" width="40" height="50" rx="4" />
        <path d="M-11 -12h22M-11 -4h22M-11 4h16M-11 12h19" />
      </g>

      <g
        ref={(node) => {
          stageRefs.current[0] = node;
        }}
        className="pipeline-art__stage"
        transform="translate(170 470)"
      >
        <circle className="pipeline-art__node" r="68" />
        <rect className="pipeline-art__icon" x="-26" y="-34" width="52" height="68" rx="5" />
        <path className="pipeline-art__detail" d="M-15 -18h29M-15 -7h29M-15 4h29M-15 15h22" />
      </g>
      <g
        ref={(node) => {
          stageRefs.current[1] = node;
        }}
        className="pipeline-art__stage"
        transform="translate(430 492)"
      >
        <circle className="pipeline-art__node" r="66" />
        <rect className="pipeline-art__icon" x="-30" y="-23" width="54" height="42" rx="4" />
        <rect className="pipeline-art__icon" x="-23" y="-15" width="54" height="42" rx="4" />
        <path className="pipeline-art__detail" d="M-12 -4h32M-12 5h32" />
      </g>
      <g
        ref={(node) => {
          stageRefs.current[2] = node;
        }}
        className="pipeline-art__stage"
        transform="translate(695 426)"
      >
        <circle className="pipeline-art__node" r="66" />
        <path className="pipeline-art__icon" d="M-32 -27h64L9 0v28h-18V0z" />
        <path className="pipeline-art__detail" d="M-18 -14h36M-11 -3h22" />
      </g>
      <g
        ref={(node) => {
          stageRefs.current[3] = node;
        }}
        className="pipeline-art__stage"
        transform="translate(940 501)"
      >
        <circle className="pipeline-art__node" r="66" />
        <rect className="pipeline-art__icon" x="-30" y="-26" width="25" height="25" rx="3" />
        <rect className="pipeline-art__icon" x="7" y="6" width="25" height="25" rx="3" />
        <path className="pipeline-art__detail" d="M-5 -14h23M-18 -1v22h25" />
        <circle className="pipeline-art__detail-fill" cx="19" cy="-14" r="4" />
      </g>
      <g
        ref={(node) => {
          stageRefs.current[4] = node;
        }}
        className="pipeline-art__stage"
        transform="translate(1190 426)"
      >
        <circle className="pipeline-art__node" r="66" />
        <path className="pipeline-art__detail" d="M-34 31h68" />
        <path className="pipeline-art__chart" d="M-23 27V5m15 22v-40M8 27V-8m15 35v-53" />
        <path className="pipeline-art__detail" d="m-27 -12 17 -13 16 8 21 -24" />
      </g>
      <g
        ref={(node) => {
          stageRefs.current[5] = node;
        }}
        className="pipeline-art__stage"
        transform="translate(1480 456)"
      >
        <circle className="pipeline-art__node" r="70" />
        <rect className="pipeline-art__icon" x="-39" y="-28" width="78" height="56" rx="6" />
        <path className="pipeline-art__detail" d="M-27 -15h31M16 -15h9M-27 -5h54M-26 15V4m15 11V-3m15 18V2m15 13V-9" />
        <path className="pipeline-art__detail" d="m-25 2 14 -9 14 5 17 -14" />
      </g>
    </svg>
  );
}
