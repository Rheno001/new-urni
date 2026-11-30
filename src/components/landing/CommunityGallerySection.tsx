import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import {
  defaultGalleryMoments,
  type CommunityGalleryMoment,
} from "./communityGalleryMoments";

type FlightCard = {
  element: HTMLButtonElement;
  image: HTMLImageElement;
  haze: HTMLSpanElement;
  index: number;
  phase: number;
  cycle: number;
  angle: number;
  radius: number;
  endScale: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  visibility: number;
  targetVisibility: number;
  lift: number;
  bobPhase: number;
  bobSpeed: number;
};

type GalleryFlight = {
  activeCount: number;
  offset: number;
  velocity: number;
  impulse: number;
  elapsed: number;
  angle: number;
  photoCursor: number;
  cards: FlightCard[];
  pointerX: number;
  pointerY: number;
  targetPointerX: number;
  targetPointerY: number;
};

type GalleryDrag = {
  pointerId: number;
  startX: number;
  startY: number;
  lastX: number;
  history: Array<{ x: number; time: number }>;
  active: boolean;
};

const INITIAL_GALLERY_CARDS = 20;
const GALLERY_LIFETIME = 16;
const GALLERY_PERSPECTIVE = 1000;
const GALLERY_GOLDEN_ANGLE = 2.399963;

const approach = (value: number, target: number, rate: number, delta: number) =>
  value + (target - value) * (1 - Math.exp(-rate * delta));

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const createGalleryFlight = (): GalleryFlight => ({
  activeCount: 0,
  offset: 0,
  velocity: 1 / GALLERY_LIFETIME,
  impulse: 0,
  elapsed: 0,
  angle: Math.random() * Math.PI * 2,
  photoCursor: INITIAL_GALLERY_CARDS,
  cards: [],
  pointerX: 0,
  pointerY: 0,
  targetPointerX: 0,
  targetPointerY: 0,
});

interface CommunityGallerySectionProps {
  moments?: CommunityGalleryMoment[];
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  asHero?: boolean;
  exploreHref?: string;
}

export function CommunityGallerySection({
  moments = defaultGalleryMoments,
  eyebrow = "URNI · IN OUR COMMUNITIES",
  title,
  description,
  asHero = false,
  exploreHref,
}: CommunityGallerySectionProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedMoment, setSelectedMoment] =
    useState<CommunityGalleryMoment | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const fieldRef = useRef<HTMLDivElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const photoDialogRef = useRef<HTMLDialogElement>(null);
  const cardElementsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const preloadedPhotosRef = useRef(new Set<string>());
  const flightRef = useRef<GalleryFlight>(createGalleryFlight());
  const dragRef = useRef<GalleryDrag | null>(null);
  const skipClickRef = useRef(false);
  const HeadingTag = asHero ? "h1" : "h2";

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!selectedMoment) return;

    const dialog = photoDialogRef.current;
    if (!dialog) return;

    if (!dialog.open) dialog.showModal();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [selectedMoment]);

  useEffect(() => {
    if (!selectedMoment) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedMoment(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMoment]);

  useEffect(() => {
    const field = fieldRef.current;
    const center = centerRef.current;
    if (!field || !center) return;

    const flight = flightRef.current;
    let fieldWidth = 0;
    let fieldHeight = 0;
    let textX = 0;
    let textY = 0;
    let frameId = 0;
    let lastFrame = 0;

    const planCard = (card: FlightCard, keepDirection = false) => {
      const calculatePath = (angle: number) => {
        const absCos = Math.abs(Math.cos(angle));
        const absSin = Math.abs(Math.sin(angle));
        const extent =
          (card.width / 2) * absCos + (card.height / 2) * absSin;
        const textDistance = Math.min(
          absCos > 0.001 ? (textX + 26) / absCos : Number.POSITIVE_INFINITY,
          absSin > 0.001 ? (textY + 26) / absSin : Number.POSITIVE_INFINITY,
        );
        const edgeDistance = Math.min(
          absCos > 0.001
            ? (fieldWidth / 2 + card.width / 2 + 12) / absCos
            : Number.POSITIVE_INFINITY,
          absSin > 0.001
            ? (fieldHeight / 2 + card.height / 2 + 12) / absSin
            : Number.POSITIVE_INFINITY,
        );
        const radius = textDistance / 0.5 + extent;

        return {
          radius,
          endScale: (edgeDistance + 12) / (radius - extent),
        };
      };

      for (let attempt = 0; attempt < 24; attempt += 1) {
        if (!keepDirection || attempt > 0) {
          flight.angle += GALLERY_GOLDEN_ANGLE;
          card.angle = flight.angle + (Math.random() - 0.5) * 0.5;
        }

        const path = calculatePath(card.angle);
        if (path.endScale > 0.725) {
          card.radius = path.radius;
          card.endScale = path.endScale;
          return;
        }
        keepDirection = false;
      }

      card.angle = (Math.random() < 0.5 ? -1 : 1) * Math.PI / 2;
      const fallback = calculatePath(card.angle);
      card.radius = fallback.radius;
      card.endScale = fallback.endScale;
    };

    const measure = () => {
      fieldWidth = field.clientWidth;
      fieldHeight = field.clientHeight;
      if (!fieldWidth || !fieldHeight) return;

      const fieldBounds = field.getBoundingClientRect();
      const centerBounds = center.getBoundingClientRect();
      const fieldCenterX = fieldBounds.left + fieldWidth / 2;
      const fieldCenterY = fieldBounds.top + fieldHeight / 2;
      textX = Math.max(
        fieldCenterX - centerBounds.left,
        centerBounds.right - fieldCenterX,
      );
      textY = Math.max(
        fieldCenterY - centerBounds.top,
        centerBounds.bottom - fieldCenterY,
      );

      const count = fieldWidth > 1200 ? 20 : fieldWidth > 760 ? 16 : 12;
      const elements = cardElementsRef.current.filter(
        (element): element is HTMLButtonElement => element !== null,
      );
      const initializeCards = flight.cards.length !== elements.length;
      const countChanged = flight.activeCount !== count;

      if (initializeCards) {
        flight.cards = elements.map((element, index) => {
          const phase = (index + 0.5) / count;
          const card: FlightCard = {
            element,
            image: element.querySelector("img")!,
            haze: element.querySelector(".community-gallery-card-haze")!,
            index,
            phase,
            cycle: Math.floor(phase + flight.offset),
            angle: flight.angle + Math.random() * Math.PI * 2,
            radius: 0,
            endScale: 1,
            width: 0,
            height: 0,
            rotation: Math.random() * 10 - 5,
            opacity: 0,
            visibility: 0.55,
            targetVisibility: 0.55,
            lift: 0,
            bobPhase: Math.random() * Math.PI * 2,
            bobSpeed: 0.5 + Math.random() * 0.3,
          };

          element.hidden = index >= count;
          return card;
        });
      }

      if (countChanged) {
        flight.cards.forEach((card, index) => {
          card.phase = (index + 0.5) / count;
          card.cycle = Math.floor(card.phase + flight.offset);
          card.opacity = 0;
        });
        flight.activeCount = count;
      }

      const baseWidth =
        fieldWidth > 760
          ? clamp(fieldWidth * 0.16, 180, 260)
          : clamp(fieldWidth * 0.4, 125, 170);

      flight.cards.forEach((card, index) => {
        const isActive = index < count;
        card.element.hidden = !isActive;
        if (!isActive) return;

        const portrait = card.index % 4 === 1;
        card.width = Math.round(baseWidth * (portrait ? 0.78 : 1));
        card.height = Math.round(
          portrait ? card.width * 1.25 : card.width / 1.5,
        );
        card.element.style.width = `${card.width}px`;
        card.element.style.height = `${card.height}px`;
        planCard(card, !initializeCards && card.radius > 0);
      });
    };

    const renderCard = (card: FlightCard, progress: number, delta: number) => {
      const scale = 0.18 * Math.pow(card.endScale / 0.18, progress);
      const x = card.radius * Math.cos(card.angle);
      const y = card.radius * Math.sin(card.angle);
      const projectedX = x * scale;
      const projectedY = y * scale;
      const behindText =
        Math.abs(projectedX) - (card.width * scale) / 2 < textX + 6 &&
        Math.abs(projectedY) - (card.height * scale) / 2 < textY + 6;

      card.targetVisibility = behindText ? 0.55 : 1;
      card.visibility = approach(card.visibility, card.targetVisibility, 9, delta);
      card.opacity = approach(card.opacity, 1, 9, delta);
      const fadeInProgress = clamp(progress / 0.08, 0, 1);
      const fadeOutProgress = clamp((1 - progress) / 0.1, 0, 1);
      const fadeIn =
        fadeInProgress * fadeInProgress * (3 - 2 * fadeInProgress);
      const fadeOut =
        fadeOutProgress * fadeOutProgress * (3 - 2 * fadeOutProgress);
      const bob = prefersReducedMotion
        ? 0
        : Math.sin(flight.elapsed * card.bobSpeed + card.bobPhase) * 6;
      const z = GALLERY_PERSPECTIVE * (1 - 1 / scale) + card.lift * 80;

      card.element.style.transform =
        `translate3d(${x - card.width / 2}px,` +
        `${y - card.height / 2 + bob}px,${z}px) ` +
        `rotate(${card.rotation * (1 - card.lift)}deg)`;
      card.element.style.opacity = (
        card.opacity *
        fadeIn *
        fadeOut *
        card.visibility
      ).toString();
      card.haze.style.opacity = (
        clamp((1 - scale) / 0.9, 0, 0.16) *
        (1 - card.lift)
      ).toString();
    };

    const respawn = (card: FlightCard) => {
      const nextPhoto = flight.photoCursor % moments.length;
      flight.photoCursor += 1;
      const moment = moments[nextPhoto];
      card.image.src = moment.src;
      card.image.alt = moment.alt;
      card.element.setAttribute("aria-label", `View photo: ${moment.alt}`);
      card.opacity = 0;
      card.visibility = 0.55;
      planCard(card);
    };

    const draw = (timestamp: number) => {
      frameId = 0;
      const delta = lastFrame
        ? Math.min(0.05, (timestamp - lastFrame) / 1000)
        : 0.016;
      lastFrame = timestamp;

      const hoveredCard = flight.cards.find((card) =>
        card.element.matches(":hover, :focus-visible"),
      );
      const holding = isPaused || hoveredCard !== undefined;

      if (dragRef.current?.active) {
        flight.velocity = 0;
        flight.impulse = 0;
      } else {
        flight.impulse = approach(flight.impulse, 0, 1.8, delta);
        flight.velocity = approach(
          flight.velocity,
          holding ? 0 : 1 / GALLERY_LIFETIME + flight.impulse,
          holding ? 6 : 1.4,
          delta,
        );
        if (holding && Math.abs(flight.velocity) < 0.002) {
          flight.velocity = 0;
          flight.impulse = 0;
        }
        flight.offset += flight.velocity * delta;
      }

      flight.elapsed += delta;
      flight.pointerX = approach(
        flight.pointerX,
        flight.targetPointerX,
        2.5,
        delta,
      );
      flight.pointerY = approach(
        flight.pointerY,
        flight.targetPointerY,
        2.5,
        delta,
      );
      field.style.perspectiveOrigin =
        `${(50 + flight.pointerX * 4).toFixed(2)}% ` +
        `${(50 + flight.pointerY * 4).toFixed(2)}%`;

      flight.cards.forEach((card) => {
        if (card.element.hidden) return;

        const position = card.phase + flight.offset;
        const cycle = Math.floor(position);
        const progress = position - cycle;
        if (progress > 0.75) {
          const nextMoment = moments[flight.photoCursor % moments.length];
          if (!preloadedPhotosRef.current.has(nextMoment.src)) {
            preloadedPhotosRef.current.add(nextMoment.src);
            const image = new Image();
            image.decoding = "async";
            image.src = nextMoment.src;
          }
        }

        if (cycle !== card.cycle) {
          card.cycle = cycle;
          respawn(card);
        }

        card.lift = approach(
          card.lift,
          hoveredCard === card ? 1 : 0,
          12,
          delta,
        );
        renderCard(card, progress, delta);
      });

      const settled =
        Math.abs(flight.velocity) < 0.0005 &&
        Math.abs(flight.impulse) < 0.0005 &&
        Math.abs(flight.pointerX - flight.targetPointerX) < 0.002 &&
        Math.abs(flight.pointerY - flight.targetPointerY) < 0.002 &&
        flight.cards.every(
          (card) =>
            card.element.hidden ||
            (Math.abs(card.opacity - 1) < 0.01 &&
              Math.abs(card.visibility - card.targetVisibility) < 0.01 &&
              Math.abs(card.lift - (hoveredCard === card ? 1 : 0)) < 0.01),
        );

      if (
        !prefersReducedMotion &&
        !selectedMoment &&
        (!isPaused || !settled)
      ) {
        frameId = window.requestAnimationFrame(draw);
      }
    };

    measure();
    window.addEventListener("resize", measure);

    if (prefersReducedMotion) {
      flight.cards.forEach((card) => {
        if (!card.element.hidden) {
          const position = card.phase + flight.offset;
          renderCard(card, position - Math.floor(position), 0.2);
        }
      });
    } else if (!selectedMoment) {
      frameId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", measure);
      lastFrame = 0;
    };
  }, [isPaused, moments, prefersReducedMotion, selectedMoment]);

  const handlePointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (!event.isPrimary || event.button > 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      lastX: event.clientX,
      history: [{ x: event.clientX, time: event.timeStamp }],
      active: false,
    };
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const flight = flightRef.current;
    const drag = dragRef.current;
    if (event.pointerType === "mouse" && !isPaused) {
      flight.targetPointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      flight.targetPointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    }
    if (!drag || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    const deltaY = event.clientY - drag.startY;
    if (!drag.active) {
      if (Math.abs(deltaX) < 7 || Math.abs(deltaX) < Math.abs(deltaY)) return;
      drag.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    }

    const width = event.currentTarget.clientWidth;
    if (width > 0) flight.offset += ((event.clientX - drag.lastX) / width) * 0.8;
    drag.lastX = event.clientX;
    drag.history.push({ x: event.clientX, time: event.timeStamp });
    while (
      drag.history.length > 2 &&
      event.timeStamp - drag.history[0].time > 100
    ) {
      drag.history.shift();
    }
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    if (drag.active) {
      setIsDragging(false);
      const first = drag.history[0];
      const elapsed = (event.timeStamp - first.time) / 1000;
      const width = event.currentTarget.clientWidth;
      const recent =
        event.timeStamp - drag.history[drag.history.length - 1].time < 120;
      flightRef.current.velocity =
        elapsed > 0 && recent
          ? clamp(((event.clientX - first.x) / elapsed / width) * 0.8, -2, 2)
          : 0;
      flightRef.current.impulse = 0;
      skipClickRef.current = true;
      window.setTimeout(() => {
        skipClickRef.current = false;
      }, 0);
    }
  };

  const openMoment = (moment: CommunityGalleryMoment) => {
    if (skipClickRef.current) return;
    setSelectedMoment(moment);
  };

  return (
    <section
      aria-labelledby="community-gallery-title"
      className={`community-gallery-section relative isolate overflow-hidden bg-[#f8f9f8] px-5 text-[#173c2e] sm:px-8 lg:px-12${asHero ? " community-gallery-section--hero" : ""}`}
    >
      <div className="community-gallery-stage relative mx-auto max-w-[1600px]">
        <div
          ref={centerRef}
          className="community-gallery-center relative z-10 mx-auto max-w-[700px] text-center"
        >
          <p className="text-xs font-black uppercase tracking-[0.2em] text-[#987222]">
            {eyebrow}
          </p>
          <HeadingTag
            id="community-gallery-title"
            className={`mt-5 ${asHero ? "text-[clamp(2.8rem,7vw,5.75rem)]" : "text-[clamp(2.35rem,4.2vw,4rem)]"} font-black leading-[0.96] tracking-[-0.065em] text-[#151a18]`}
          >
            {title ?? (
              <>
                Shared moments.
                <br />
                Stronger communities.
              </>
            )}
          </HeadingTag>

          {description && (
            <p className="mt-4 text-sm leading-6 text-[#5f6675]">
              {description}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            {exploreHref && (
              <a
                href={exploreHref}
                className="inline-flex items-center gap-2 rounded-full bg-[#0b6749] px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_8px_24px_rgba(23,60,46,0.12)] transition hover:-translate-y-0.5 hover:bg-[#084f39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b6749]"
              >
                Browse all photos
                <span aria-hidden="true">↓</span>
              </a>
            )}
            <button
              type="button"
              aria-pressed={isPaused}
              onClick={() => setIsPaused((paused) => !paused)}
              className="inline-flex items-center gap-2 rounded-full border border-[#dce6dc] bg-white px-5 py-2.5 text-sm font-extrabold text-[#0b6749] shadow-[0_8px_24px_rgba(23,60,46,0.1)] transition hover:-translate-y-0.5 hover:border-[#0b6749]/45"
            >
              <span aria-hidden="true">{isPaused ? "▶" : "Ⅱ"}</span>
              {isPaused ? "Resume" : "Pause"}
            </button>
            <p className="text-sm font-semibold text-[#5f6675]">
              <span aria-hidden="true" className="mr-2 text-lg">↔</span>
              Drag to fly through · Select a photo to view
            </p>
          </div>
        </div>

        <div
          ref={fieldRef}
          className={`community-gallery-photos absolute inset-0${isDragging ? " community-gallery-dragging" : ""}`}
          role="group"
          aria-label={`Photo gallery for ${eyebrow}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {Array.from({ length: INITIAL_GALLERY_CARDS }, (_, index) => {
            const moment = moments[index % moments.length];

            return (
              <button
                key={index}
                ref={(element) => {
                  cardElementsRef.current[index] = element;
                }}
                type="button"
                aria-label={`View photo: ${moment.alt}`}
                onClick={() => openMoment(moment)}
                className="community-gallery-card"
              >
                <span
                  className="community-gallery-card-haze"
                  aria-hidden="true"
                />
                <span className="community-gallery-card-motion">
                  <img
                    src={moment.src}
                    alt={moment.alt}
                    draggable={false}
                    loading={index < 4 ? "eager" : "lazy"}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {selectedMoment && (
        <dialog
          ref={photoDialogRef}
          aria-label={selectedMoment.alt}
          className="fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none overflow-y-auto border-0 bg-[radial-gradient(ellipse_at_center,_#164c36_0%,_#071b14_76%)] p-4 text-white backdrop:backdrop-blur-md sm:p-8"
          onCancel={(event) => {
            event.preventDefault();
            setSelectedMoment(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedMoment(null);
          }}
        >
          <div className="relative mx-auto flex min-h-full w-full max-w-[1440px] flex-col items-center justify-center gap-4 py-8">
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => setSelectedMoment(null)}
              className="fixed right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-[#123b2b] text-2xl font-bold text-white shadow-xl transition hover:rotate-90 hover:bg-white hover:text-[#123b2b] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:right-6 sm:top-6"
            >
              ×
            </button>
            <figure className="m-0 flex w-full max-h-full max-w-full flex-col items-center gap-4">
              <img
                src={selectedMoment.fullSrc}
                alt={selectedMoment.alt}
                decoding="async"
                className="max-h-[74vh] w-full max-w-[min(94vw,1400px)] rounded-xl object-contain shadow-[0_30px_90px_rgba(0,0,0,0.5)]"
              />
              <figcaption className="rounded-full border border-white/15 bg-white/10 px-5 py-2 text-center text-sm font-bold text-white/90 backdrop-blur-sm">
                {selectedMoment.caption}
              </figcaption>
            </figure>
          </div>
        </dialog>
      )}
    </section>
  );
}