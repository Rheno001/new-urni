import { useEffect, useMemo, useRef, useState } from "react";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";
import { Reveal } from "./components/animations/ScrollReveal";
import {
  defaultGalleryMoments,
  type CommunityGalleryMoment,
} from "./components/landing/communityGalleryMoments";
import launchEvent from "./assets/URNI Launch event.png";
import pressConference from "./assets/URNI-press-conference.png";
import noveltyMatch from "./assets/URNI-Noveltymatch.png";
import kujeOutreach from "./assets/Kuje-Correctional-Centre.png";
import aboutHero1 from "./assets/About-hero-1.webp";
import aboutHero2 from "./assets/About-hero-2.webp";
import aboutHero3 from "./assets/About-hero-3.webp";
import aboutStory from "./assets/About-us-2.jpg";
import wasSsaVisit from "./assets/Visit to WASSSA camp.png";

type GalleryCategory =
  | "Rise Up Patriots"
  | "Community Outreach"
  | "Education & Culture"
  | "Sports & Unity";

type GalleryPhoto = CommunityGalleryMoment & {
  category: GalleryCategory;
};

const localPhotos: GalleryPhoto[] = [
  {
    src: launchEvent,
    fullSrc: launchEvent,
    alt: "Leaders and guests gather at a Rise Up Patriots launch event",
    caption: "The conference launch",
    category: "Rise Up Patriots",
  },
  {
    src: pressConference,
    fullSrc: pressConference,
    alt: "URNI representatives speak at a press conference",
    caption: "Ideas in conversation",
    category: "Rise Up Patriots",
  },
  {
    src: aboutHero3,
    fullSrc: aboutHero3,
    alt: "Nigerian leaders and community representatives at an event",
    caption: "A conversation with leaders",
    category: "Community Outreach",
  },
  {
    src: aboutHero1,
    fullSrc: aboutHero1,
    alt: "URNI volunteers greeting one another at a community event",
    caption: "A moment of connection",
    category: "Community Outreach",
  },
  {
    src: wasSsaVisit,
    fullSrc: wasSsaVisit,
    alt: "URNI team visiting the WASSSA camp",
    caption: "WASSSA camp visit",
    category: "Community Outreach",
  },
  {
    src: kujeOutreach,
    fullSrc: kujeOutreach,
    alt: "URNI representatives during a visit to Kuje Correctional Centre",
    caption: "Kuje community visit",
    category: "Community Outreach",
  },
  {
    src: aboutHero2,
    fullSrc: aboutHero2,
    alt: "Young Nigerians holding flags at a URNI event",
    caption: "Young Nigerians, proud of their heritage",
    category: "Education & Culture",
  },
  {
    src: noveltyMatch,
    fullSrc: noveltyMatch,
    alt: "Players gather for a URNI novelty football match",
    caption: "A football match bringing people together",
    category: "Sports & Unity",
  },
];

const conferencePhotos: GalleryPhoto[] = defaultGalleryMoments.map((moment) => ({
  ...moment,
  category: "Rise Up Patriots",
}));

const galleryPhotos = [...localPhotos, ...conferencePhotos];
const heroSlides: GalleryPhoto[] = [
  {
    src: aboutStory,
    fullSrc: aboutStory,
    alt: "Schoolchildren holding books during an education outreach",
    caption: "Learning opens new possibilities",
    category: "Community Outreach",
  },
  localPhotos[0],
  localPhotos[6],
  localPhotos[7],
];
const filters = [
  "All moments",
  "Rise Up Patriots",
  "Community Outreach",
  "Education & Culture",
  "Sports & Unity",
] as const;

type GalleryFilter = (typeof filters)[number];
const INITIAL_PHOTO_COUNT = 12;

export function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("All moments");
  const [visibleCount, setVisibleCount] = useState(INITIAL_PHOTO_COUNT);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [activeHeroSlide, setActiveHeroSlide] = useState(0);
  const [isHeroPlaying, setIsHeroPlaying] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const dialogRef = useRef<HTMLDialogElement>(null);
  const heroSlide = heroSlides[activeHeroSlide];

  const filteredPhotos = useMemo(
    () =>
      activeFilter === "All moments"
        ? galleryPhotos
        : galleryPhotos.filter((photo) => photo.category === activeFilter),
    [activeFilter],
  );
  const selectedPhotoIndex = selectedPhoto
    ? filteredPhotos.findIndex((photo) => photo === selectedPhoto)
    : -1;

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updatePreference = () =>
      setPrefersReducedMotion(motionPreference.matches);

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    return () =>
      motionPreference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (!isHeroPlaying || prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      setActiveHeroSlide((index) => (index + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(intervalId);
  }, [isHeroPlaying, prefersReducedMotion]);

  useEffect(() => {
    if (!selectedPhoto) return;

    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();

    return () => {
      if (dialog.open) dialog.close();
    };
  }, [selectedPhoto]);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      if (selectedPhotoIndex < 0) return;

      const direction = event.key === "ArrowRight" ? 1 : -1;
      const nextIndex =
        (selectedPhotoIndex + direction + filteredPhotos.length) %
        filteredPhotos.length;
      setSelectedPhoto(filteredPhotos[nextIndex]);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filteredPhotos, selectedPhoto, selectedPhotoIndex]);

  const changeFilter = (filter: GalleryFilter) => {
    setActiveFilter(filter);
    setVisibleCount(INITIAL_PHOTO_COUNT);
  };

  const moveSelectedPhoto = (direction: -1 | 1) => {
    if (selectedPhotoIndex < 0) return;
    const nextIndex =
      (selectedPhotoIndex + direction + filteredPhotos.length) %
      filteredPhotos.length;
    setSelectedPhoto(filteredPhotos[nextIndex]);
  };

  return (
    <div className="urni-brand-cursor w-full overflow-x-clip bg-white text-[#333]">
      <Navbar overlapsHero />

      <main>
        <section
          aria-labelledby="gallery-hero-heading"
          className="relative isolate min-h-[100svh] overflow-hidden bg-[#102e25] text-white"
        >
          <div
            className="absolute inset-0"
            role="group"
            aria-roledescription="carousel"
            aria-label="URNI gallery highlights"
          >
            {heroSlides.map((slide, index) => (
              <img
                key={slide.src}
                src={slide.src}
                alt={index === activeHeroSlide ? slide.alt : ""}
                aria-hidden={index !== activeHeroSlide}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`absolute inset-0 h-full w-full object-cover ${
                  index === activeHeroSlide
                    ? "scale-100 opacity-100"
                    : "scale-[1.04] opacity-0"
                }`}
                style={{
                  transition: prefersReducedMotion
                    ? "none"
                    : "opacity 1000ms ease-in-out, transform 7000ms ease-out",
                }}
              />
            ))}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#081d16]/90 via-[#081d16]/55 to-[#081d16]/10"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#081d16]/90 via-transparent to-[#081d16]/20"
          />
          <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-10 pt-36 sm:px-8 sm:pb-12 lg:px-12 lg:pb-14">
            <Reveal direction="up" duration={800} className="max-w-3xl">
              <p
                className="text-xs font-black uppercase tracking-[0.2em] text-[#f3ca69] sm:text-sm"
              >
                {heroSlide.category} · URNI photo journal
              </p>
              <h1
                id="gallery-hero-heading"
                className="mt-4 text-[clamp(3rem,7vw,6.5rem)] font-black leading-[0.92] tracking-[-0.075em] text-white"
              >
                Our story,
                <span className="block text-[#f3ca69]">in every frame.</span>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-white/85 sm:text-lg sm:leading-8">
                From community visits to moments of shared pride, see the
                people and purpose behind URNI&apos;s work.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <a
                  href="#gallery-photos"
                  className="inline-flex items-center gap-3 rounded-full bg-[#f3ca69] px-6 py-3.5 text-sm font-black text-[#102e25] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  Explore the gallery
                  <span aria-hidden="true">↓</span>
                </a>
                <p className="text-sm font-bold text-white/75">
                  <span className="text-white">{galleryPhotos.length}</span>{" "}
                  photographs
                </p>
              </div>
            </Reveal>

            <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-white/25 pt-5">
              <p className="text-sm font-bold text-white">
                {heroSlide.caption}
                <span className="ml-3 text-white/65">
                  {String(activeHeroSlide + 1).padStart(2, "0")} /{" "}
                  {String(heroSlides.length).padStart(2, "0")}
                </span>
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous slide"
                  onClick={() =>
                    setActiveHeroSlide(
                      (index) =>
                        (index - 1 + heroSlides.length) % heroSlides.length,
                    )
                  }
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/35 text-xl text-white transition hover:border-[#f3ca69] hover:bg-[#f3ca69] hover:text-[#102e25]"
                >
                  ‹
                </button>
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`Show slide ${index + 1}: ${slide.caption}`}
                    aria-current={index === activeHeroSlide ? "true" : undefined}
                    onClick={() => setActiveHeroSlide(index)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      index === activeHeroSlide
                        ? "w-8 bg-[#f3ca69]"
                        : "w-2.5 bg-white/55 hover:bg-white"
                    }`}
                  />
                ))}
                <button
                  type="button"
                  aria-label="Next slide"
                  onClick={() =>
                    setActiveHeroSlide((index) => (index + 1) % heroSlides.length)
                  }
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/35 text-xl text-white transition hover:border-[#f3ca69] hover:bg-[#f3ca69] hover:text-[#102e25]"
                >
                  ›
                </button>
                {!prefersReducedMotion && (
                  <button
                    type="button"
                    aria-label={
                      isHeroPlaying
                        ? "Pause photo slideshow"
                        : "Play photo slideshow"
                    }
                    aria-pressed={!isHeroPlaying}
                    onClick={() => setIsHeroPlaying((playing) => !playing)}
                    className="ml-2 grid h-10 w-10 place-items-center rounded-full border border-white/35 text-sm text-white transition hover:border-[#f3ca69] hover:bg-[#f3ca69] hover:text-[#102e25]"
                  >
                    {isHeroPlaying ? "Ⅱ" : "▶"}
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="gallery-heading"
          className="bg-[#f7f8f3] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-[1360px]">
            <Reveal
              direction="up"
              once={false}
              className="mx-auto max-w-3xl text-center"
            >
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0b755b]">
                Browse the collection
              </p>
              <h2
                id="gallery-heading"
                className="mt-3 text-[clamp(2.4rem,5vw,4.2rem)] font-black leading-[0.98] tracking-[-0.07em] text-[#17211d]"
              >
                A closer look at our work.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-[#52615b] sm:text-lg">
                Explore moments from our events and community programmes,
                captured across the people and places that make Nigeria.
              </p>
            </Reveal>

            <Reveal
              direction="up"
              delay={80}
              once={false}
              className="mt-8 w-full"
            >
              <div
                className="flex flex-wrap justify-center gap-2"
                role="group"
                aria-label="Filter gallery by collection"
              >
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={activeFilter === filter}
                    onClick={() => changeFilter(filter)}
                    className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-extrabold transition ${
                      activeFilter === filter
                        ? "border-[#075b49] bg-[#075b49] text-white"
                        : "border-[#dfe8e1] bg-white text-[#52615b] hover:border-[#075b49]/50 hover:text-[#075b49]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </Reveal>

            <p className="mt-5 text-center text-sm font-bold text-[#68766d]">
              Showing {Math.min(visibleCount, filteredPhotos.length)} of{" "}
              {filteredPhotos.length}{" "}
              {filteredPhotos.length === 1 ? "photo" : "photos"}
            </p>

            <div
              id="gallery-photos"
              className="mt-8 grid grid-cols-1 gap-x-6 gap-y-9 min-[560px]:grid-cols-2 xl:grid-cols-3"
            >
              {filteredPhotos.slice(0, visibleCount).map((photo, index) => (
                <Reveal
                  key={`${photo.category}-${photo.src}`}
                  direction="up"
                  delay={(index % 3) * 70}
                  duration={600}
                  threshold={0.2}
                  once={false}
                >
                  <button
                    type="button"
                    aria-label={`View photo: ${photo.alt}`}
                    onClick={() => setSelectedPhoto(photo)}
                    className="group block w-full text-left transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075b49]"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[24px] bg-[#102e25] shadow-[0_12px_30px_rgba(16,46,37,0.12)]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading={index < 6 ? "eager" : "lazy"}
                        decoding="async"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#081d16]/90 via-[#081d16]/5 to-[#081d16]/10"
                      />
                      <span className="absolute left-4 top-4 max-w-[75%] rounded-full border border-white/30 bg-[#102e25]/65 px-3 py-1.5 text-[0.6rem] font-black uppercase tracking-[0.12em] text-white backdrop-blur-md sm:text-[0.65rem]">
                        {photo.category}
                      </span>
                      <span className="absolute right-4 top-4 text-xs font-black tracking-[0.12em] text-white/80">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white sm:inset-x-5 sm:bottom-5">
                        <span className="block text-left text-base font-black leading-snug sm:text-lg">
                          {photo.caption}
                        </span>
                        <span
                          aria-hidden="true"
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/50 bg-white/10 text-lg backdrop-blur-sm transition group-hover:border-[#f3ca69] group-hover:bg-[#f3ca69] group-hover:text-[#102e25]"
                        >
                          ↗
                        </span>
                      </span>
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>

            {visibleCount < filteredPhotos.length && (
              <div className="mt-12 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((count) => count + INITIAL_PHOTO_COUNT)}
                  className="rounded-full border border-[#075b49]/30 bg-white px-6 py-3 text-sm font-extrabold text-[#075b49] transition hover:-translate-y-0.5 hover:border-[#075b49] hover:bg-[#f4faf6]"
                >
                  Show more moments
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

      {selectedPhoto && (
        <dialog
          ref={dialogRef}
          aria-label={selectedPhoto.alt}
          className="fixed inset-0 m-0 h-dvh w-full max-h-none max-w-none overflow-y-auto border-0 bg-[radial-gradient(ellipse_at_center,_#164c36_0%,_#071b14_76%)] p-4 text-white backdrop:backdrop-blur-md sm:p-8"
          onCancel={(event) => {
            event.preventDefault();
            setSelectedPhoto(null);
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedPhoto(null);
          }}
        >
          <div className="relative mx-auto flex min-h-full w-full max-w-[1440px] flex-col items-center justify-center gap-4 py-8">
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => setSelectedPhoto(null)}
              className="fixed right-4 top-4 z-10 grid h-12 w-12 place-items-center rounded-full border border-white/25 bg-[#123b2b] text-2xl font-bold text-white shadow-xl transition hover:rotate-90 hover:bg-white hover:text-[#123b2b] sm:right-6 sm:top-6"
            >
              ×
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => moveSelectedPhoto(-1)}
              className="fixed left-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/25 text-2xl text-white backdrop-blur transition hover:bg-white hover:text-[#123b2b] sm:left-6 sm:h-12 sm:w-12"
            >
              ‹
            </button>
            <figure className="m-0 flex w-full max-h-full max-w-full flex-col items-center gap-4">
              <img
                src={selectedPhoto.fullSrc}
                alt={selectedPhoto.alt}
                decoding="async"
                className="max-h-[74vh] w-full max-w-[min(94vw,1400px)] rounded-xl object-contain shadow-[0_30px_90px_rgba(0,0,0,0.5)]"
              />
              <figcaption className="rounded-full border border-white/15 bg-white/10 px-5 py-2 text-center text-sm font-bold text-white/90 backdrop-blur-sm">
                {selectedPhoto.caption}
              </figcaption>
            </figure>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => moveSelectedPhoto(1)}
              className="fixed right-3 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/25 text-2xl text-white backdrop-blur transition hover:bg-white hover:text-[#123b2b] sm:right-6 sm:h-12 sm:w-12"
            >
              ›
            </button>
            <p className="text-xs font-bold tracking-wide text-white/65">
              {selectedPhotoIndex + 1} / {filteredPhotos.length}
            </p>
          </div>
        </dialog>
      )}
    </div>
  );
}
