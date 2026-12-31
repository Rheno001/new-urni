import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
    BrowserRouter,
    Link,
    Route,
    Routes,
    useLocation,
    useParams,
} from "react-router-dom";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";
import { AboutPage } from "./AboutPage";
import { PatronPage } from "./PatronPage";
import { MembershipPage } from "./MembershipPage";
import { ContactPage } from "./ContactPage";
import { GalleryPage } from "./GalleryPage";
import { VolunteerPage } from "./VolunteerPage";
import { DonatePage } from "./DonatePage";
import { NewsPage } from "./NewsPage";
import { NewsArticlePage } from "./NewsArticlePage";
import {
    ProgrammeDetailPage,
    ProgrammesPage,
    RiseUpPatriotsSeriesPage,
} from "./ProgrammesPage";
import { SponsorCarousel } from "./components/animations/SponsorCarousel";
import { Reveal, Parallax } from "./components/animations/ScrollReveal";
import { SearchModal } from "./components/SearchModal";
import { MembershipSection } from "./components/MembershipSection";
import { registerForEvent } from "./services/api";
import mapImage from "./assets/map2.webp";
import storyImage from "./assets/Visit to WASSSA camp.png";
import volunteerImage from "./assets/volunteer-hero.webp";
import blogImage from "./assets/blog.webp";
import aboutHero1 from "./assets/About-hero-1.webp";
import aboutHero2 from "./assets/About-hero-2.webp";
import aboutHero3 from "./assets/About-hero-3.webp";
import heartDecoration from "./assets/heart-decoration.svg";
import brushStrokeGreen from "./assets/brush-stroke-green.svg";
import yellowRings from "./assets/yellow-rings.svg";
import dclpImage from "./assets/dclp-project.jpg";
import pressConferenceImage from "./assets/news3.png";
import { listPublishedArticles, listUpcomingEvents, type CmsArticle, type CmsEvent } from "./services/cms";

const navItems = [
    "Home",
    "About Us",
    "What We Do",
    "Article",
    "Gallery",
    "Contact Us",
];

const facts = [
    { value: "250+", label: "ethnic groups" },
    { value: "230 Million", label: "people in Nigeria" },
    { value: "1st Oct, 1960", label: "independence day" },
    { value: "923,768 Km²", label: "land mass" },
];

const volunteers = [
    {
        name: "URNI Volunteer Network",
        role: "Community & Advocacy",
        image: volunteerImage,
    },
    {
        name: "Field Outreach Teams",
        role: "IDP & Relief Support",
        image: storyImage,
    },
    {
        name: "URNI Media Team",
        role: "Campaigns & Storytelling",
        image: blogImage,
    },
];

function EventDetailPage() {
    const { eventId } = useParams();
    const [event, setEvent] = useState<CmsEvent | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [regForm, setRegForm] = useState({
        name: "",
        email: "",
        phone: "",
        birthMonth: 5,
        birthDay: 14,
        messageOptIn: true,
        dietaryRequirements: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [regStatus, setRegStatus] = useState<{
        type: "success" | "error";
        message: string;
    } | null>(null);

    const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!event) return;
        setIsSubmitting(true);
        setRegStatus(null);
        try {
            const idempotencyKey =
                typeof crypto !== "undefined" && crypto.randomUUID
                    ? crypto.randomUUID()
                    : `evt-reg-${Date.now()}`;
            await registerForEvent(event.id, {
                name: regForm.name,
                email: regForm.email,
                phone: regForm.phone,
                idempotencyKey,
                birthMonth: Number(regForm.birthMonth),
                birthDay: Number(regForm.birthDay),
                messageOptIn: regForm.messageOptIn,
                answers: regForm.dietaryRequirements
                    ? { dietary_requirements: regForm.dietaryRequirements }
                    : undefined,
            });
            setRegStatus({
                type: "success",
                message: "You are registered for this event!",
            });
        } catch (err) {
            setRegStatus({
                type: "error",
                message:
                    err instanceof Error
                        ? err.message
                        : "Registration failed. Please try again.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        let active = true;
        listUpcomingEvents()
            .then((response) => {
                if (active) {
                    const match = (response.data ?? []).find((item) => item.slug === eventId || item.id === eventId);
                    setEvent(match ?? null);
                }
            })
            .catch(() => {
                if (active) setEvent(null);
            })
            .finally(() => {
                if (active) setIsLoading(false);
            });
        return () => { active = false; };
    }, [eventId]);

    if (isLoading) {
        return <div className="flex min-h-screen items-center justify-center bg-white"><Navbar /><main className="flex-1 text-center"><div className="mx-auto h-16 w-16 animate-pulse rounded-full border-8 border-[#dfe9e1] border-t-[#025836]" /></main><Footer /></div>;
    }

    if (!event) {
        return (
            <div className="flex min-h-screen flex-col bg-white text-[#333]">
                <Navbar />
                <main className="flex flex-1 items-start justify-center px-4 py-10">
                    <div className="mx-auto max-w-3xl rounded-4xl bg-white/80 p-8 shadow-[0_18px_45px_rgba(1,68,33,0.12)]">
                        <h1 className="text-3xl font-black text-[#025836]">Event not found</h1>
                        <Link to="/" className="mt-6 inline-flex text-[#025836] underline underline-offset-4">← Back to home</Link>
                    </div>
                </main>
                <Footer />
            </div>
        );
    }

    const formattedDate = new Intl.DateTimeFormat("en-NG", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(event.startsAt));
    return (
        <div className="flex min-h-screen flex-col bg-white text-[#333]">
            <Navbar />
            <main className="flex-1 px-4 py-8">
                <div className="mx-auto max-w-5xl rounded-4xl bg-white/80 p-4 shadow-[0_18px_45px_rgba(1,68,33,0.12)] md:p-8">
                    <Link to="/" className="mb-6 inline-flex text-base font-bold text-[#025836]">← Back to events</Link>
                    <div className="h-85 rounded-3xl bg-gradient-to-br from-[#025836] via-[#0a7a5d] to-[#013c2d] md:h-105" />
                    <div className="mt-8 space-y-6">
                        <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-[#025836]">Event &amp; Program</p>
                        <h1 className="text-4xl font-black text-[#0b1511] md:text-5xl">{event.title}</h1>
                        <div className="flex flex-wrap gap-3 text-sm font-bold text-[#2d4d43]">
                            <span className="rounded-full bg-[#e8f6ec] px-3 py-2">{formattedDate}</span>
                            {event.venue && <span className="rounded-full bg-[#edf7ff] px-3 py-2">{event.venue}</span>}
                        </div>

                        <form
                            onSubmit={handleRegister}
                            className="mt-8 grid gap-4 rounded-3xl border border-[#dfe9e1] bg-[#f8fdf9] p-6 md:grid-cols-2"
                        >
                            <div className="md:col-span-2">
                                <h2 className="text-2xl font-black text-[#0b1511]">
                                    Register for this Event
                                </h2>
                                <p className="mt-1 text-sm text-[#4b5d58]">
                                    Reserve your spot by completing the registration form below.
                                </p>
                            </div>
                            <input
                                type="text"
                                required
                                placeholder="Full Name *"
                                value={regForm.name}
                                onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                                className="rounded-2xl border border-[#dfe9e1] bg-white px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
                            />
                            <input
                                type="email"
                                required
                                placeholder="Email Address *"
                                value={regForm.email}
                                onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                                className="rounded-2xl border border-[#dfe9e1] bg-white px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
                            />
                            <input
                                type="tel"
                                required
                                placeholder="Phone (+2348012345678) *"
                                value={regForm.phone}
                                onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                                className="rounded-2xl border border-[#dfe9e1] bg-white px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
                            />
                            <input
                                type="text"
                                placeholder="Dietary Requirements (optional)"
                                value={regForm.dietaryRequirements}
                                onChange={(e) =>
                                    setRegForm({ ...regForm, dietaryRequirements: e.target.value })
                                }
                                className="rounded-2xl border border-[#dfe9e1] bg-white px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
                            />
                            <div className="flex gap-3">
                                <input
                                    type="number"
                                    min={1}
                                    max={12}
                                    required
                                    placeholder="Birth Month"
                                    value={regForm.birthMonth}
                                    onChange={(e) =>
                                        setRegForm({ ...regForm, birthMonth: Number(e.target.value) })
                                    }
                                    className="w-1/2 rounded-2xl border border-[#dfe9e1] bg-white px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
                                />
                                <input
                                    type="number"
                                    min={1}
                                    max={31}
                                    required
                                    placeholder="Birth Day"
                                    value={regForm.birthDay}
                                    onChange={(e) =>
                                        setRegForm({ ...regForm, birthDay: Number(e.target.value) })
                                    }
                                    className="w-1/2 rounded-2xl border border-[#dfe9e1] bg-white px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
                                />
                            </div>
                            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#2d4d43]">
                                <input
                                    type="checkbox"
                                    checked={regForm.messageOptIn}
                                    onChange={(e) =>
                                        setRegForm({ ...regForm, messageOptIn: e.target.checked })
                                    }
                                    className="h-4 w-4 accent-[#025836]"
                                />
                                Opt-in to event updates
                            </label>
                            {regStatus && (
                                <div
                                    className={`rounded-2xl p-4 text-sm font-bold md:col-span-2 ${regStatus.type === "success"
                                        ? "bg-[#e8f6ec] text-[#014421]"
                                        : "bg-[#fff5f5] text-[#9b2c2c]"
                                        }`}
                                >
                                    {regStatus.message}
                                </div>
                            )}
                            <div className="md:col-span-2">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="btn-bounce inline-flex items-center rounded-full bg-[#025836] px-7 py-3.5 text-base font-black text-white shadow-[0_12px_24px_rgba(2,88,54,0.2)] disabled:opacity-60"
                                >
                                    {isSubmitting ? "Registering..." : "Complete Registration →"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}

function HomePage() {
    const [cmsArticles, setCmsArticles] = useState<CmsArticle[]>([]);
    const [cmsEvents, setCmsEvents] = useState<CmsEvent[]>([]);
    const [articlesLoading, setArticlesLoading] = useState(true);
    const [eventsLoading, setEventsLoading] = useState(true);
    const [cmsError, setCmsError] = useState(false);
    const eventTrackRef = useRef<HTMLDivElement | null>(null);
    const [isPaused, setIsPaused] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const eventScrollSpeed = 100;

    useEffect(() => {
        let active = true;
        listPublishedArticles()
            .then((response) => { if (active) setCmsArticles(response.data ?? []); })
            .catch(() => { if (active) setCmsError(true); })
            .finally(() => { if (active) setArticlesLoading(false); });
        listUpcomingEvents()
            .then((response) => {
                if (!active) return;
                const now = Date.now();
                const upcoming = (response.data ?? []).filter((event) => {
                    const endTime = Date.parse(event.endsAt ?? event.startsAt);
                    return !Number.isNaN(endTime) && endTime >= now;
                });
                setCmsEvents(upcoming);
            })
            .catch(() => { if (active) setCmsError(true); })
            .finally(() => { if (active) setEventsLoading(false); });
        return () => { active = false; };
    }, []);

    const scrollEvents = (direction: "left" | "right") => {
        if (!eventTrackRef.current) return;
        const scrollAmount = 340;
        eventTrackRef.current.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
        });
    };

    useEffect(() => {
        const updateParallax = () => {
            document.documentElement.style.setProperty(
                "--scroll-y",
                `${window.scrollY}px`,
            );
        };

        updateParallax();
        window.addEventListener("scroll", updateParallax, { passive: true });
        return () => window.removeEventListener("scroll", updateParallax);
    }, []);

    useEffect(() => {
        const track = eventTrackRef.current;
        if (!track || isPaused) return;

        let frameId = 0;
        let lastFrame = 0;

        const animate = (timestamp: number) => {
            const delta = lastFrame
                ? Math.min(0.05, (timestamp - lastFrame) / 1000)
                : 0;
            lastFrame = timestamp;

            const firstRepeatedEvent = track.children[cmsEvents.length] as
                | HTMLElement
                | undefined;
            const loopDistance = firstRepeatedEvent
                ? firstRepeatedEvent.offsetLeft
                : 0;

            if (loopDistance > 0) {
                const nextPosition = track.scrollLeft + eventScrollSpeed * delta;
                track.scrollLeft =
                    nextPosition >= loopDistance ? nextPosition - loopDistance : nextPosition;
            }

            frameId = window.requestAnimationFrame(animate);
        };

        frameId = window.requestAnimationFrame(animate);
        return () => window.cancelAnimationFrame(frameId);
    }, [eventScrollSpeed, isPaused, cmsEvents.length]);

    return (
        <div className="w-full bg-white text-[#333]">
            <Navbar
                items={navItems}
                ctaLabel="Donate"
                ctaHref="/donate"
                onSearchClick={() => setIsSearchOpen(true)}
            />
            <SearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />

            <main className="mx-auto w-[min(100%,1360px)]">
                <section className="relative mx-auto max-w-[1400px] overflow-hidden bg-white px-5 pb-6 pt-6 sm:px-6 md:px-8">
                    <div className="relative z-10 mx-auto grid max-w-[1250px] items-center gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                        <Reveal direction="left" duration={900} className="max-w-[620px] justify-self-center lg:justify-self-start lg:pl-4">
                            <p className="mb-4 inline-flex items-center gap-4 text-[clamp(1.4rem,2vw,2.25rem)] font-bold italic tracking-[-0.04em] text-[#025836]">
                                <span
                                    className="inline-block h-[2px] w-16 rounded-full bg-[#025836]/70"
                                    aria-hidden="true"
                                />
                                Rediscovering Nigeria, By Nigerians
                            </p>

                            <h1 className="text-[clamp(3.1rem,6vw,7rem)] font-black leading-[1] tracking-[-0.08em] text-[#0b1511]">
                                Rise Up <span className="text-[#f0b620] drop-">Patriots</span>
                            </h1>


                            <p className="mt-6 max-w-[520px] text-base leading-8 text-[#3d514c] md:text-lg">
                                Together we are shaping Nigeria&apos;s narrative, celebrating its rich heritage, and empowering its people to thrive. Join us in unveiling the true potential of our nation.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-4">
                                <Link
                                    className="btn-bounce inline-flex items-center gap-3 rounded-full bg-[#025836] px-6 py-3.5 text-base font-black text-white shadow-[0_12px_28px_rgba(2,88,54,0.28)] transition-all"
                                    to="/about-us"
                                >
                                    Discover Now
                                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#ffd700] text-[#014421] transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>
                                </Link>
                            </div>
                        </Reveal>

                        <Reveal direction="right" duration={900} delay={150} className="relative z-10 flex items-center justify-center">
                            <div className="relative w-full animate-float-slow">
                                <img
                                    src={mapImage}
                                    alt="Nigeria map illustration"
                                    className="w-full object-cover drop-shadow-[0_24px_45px_rgba(2,88,54,0.18)]"
                                    decoding="async"
                                    fetchPriority="high"
                                />
                            </div>
                        </Reveal>
                    </div>

                    {/* Scroll Down Hint with Bounce */}
                    <div className="relative z-10 mt-6 flex flex-col items-center justify-center pb-2">
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-[#025836]/60">
                            Scroll To Explore
                        </span>
                        <div className="mt-1 text-sm font-bold text-[#025836] animate-bounce">
                            ↓
                        </div>
                    </div>
                </section>

                <section className="relative isolate overflow-hidden bg-none px-5 py-14 sm:px-6 md:px-8">
                    <Parallax speed={-0.12} className="pointer-events-none absolute left-[-70px] top-12 h-56 w-56 opacity-90">
                        <div
                            aria-hidden="true"
                            className="h-full w-full"
                            style={{ backgroundImage: `url(${brushStrokeGreen})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
                        />
                    </Parallax>
                    <Parallax speed={0.16} className="pointer-events-none absolute right-[-10px] top-10 h-36 w-36 opacity-70">
                        <div
                            aria-hidden="true"
                            className="h-full w-full"
                            style={{ backgroundImage: `url(${yellowRings})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
                        />
                    </Parallax>
                    <Parallax speed={-0.1} className="pointer-events-none absolute bottom-8 left-10 h-20 w-20 opacity-80">
                        <div
                            aria-hidden="true"
                            className="h-full w-full animate-bounce-gentle"
                            style={{ backgroundImage: `url(${heartDecoration})`, backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }}
                        />
                    </Parallax>

                    <div className="relative z-10 mx-auto grid max-w-[1280px] items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                        <Reveal direction="left" duration={850} className="relative mx-auto w-full max-w-[560px]">
                            <div className="relative overflow-hidden rounded-[42px] bg-none p-4">
                                <div className="grid gap-4">
                                    <div className="grid gap-4 sm:grid-cols-[1.15fr_0.85fr]">
                                        <div className="group overflow-hidden rounded-[32px] bg-[#dfe9e1] shadow-[0_12px_30px_rgba(1,68,33,0.08)]">
                                            <img src={aboutHero1} alt="Children looking through a window" loading="lazy" decoding="async" className="h-72 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                                        </div>
                                        <div className="group overflow-hidden rounded-[32px] bg-[#dfe9e1] shadow-[0_12px_30px_rgba(1,68,33,0.08)]">
                                            <img src={aboutHero2} alt="A child smiling" loading="lazy" decoding="async" className="h-72 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                                        </div>
                                    </div>

                                    <div className="group overflow-hidden rounded-[32px] bg-[#dfe9e1] shadow-[0_12px_30px_rgba(1,68,33,0.08)]">
                                        <img src={aboutHero3} alt="Children in a boat" loading="lazy" decoding="async" className="h-60 w-full object-cover grayscale transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0" />
                                    </div>
                                </div>
                            </div>
                        </Reveal>

                        <Reveal direction="right" duration={850} delay={150} className="max-w-[620px] lg:justify-self-end">
                            <h2 className="text-[clamp(2.1rem,3vw,3.5rem)] font-black leading-[0.95] tracking-[-0.07em] text-[#0c1413]">
                                Rediscovering Nigeria
                                <br />
                                <span className="text-[#025836]">By Nigerians</span>
                            </h2>

                            <p className="mt-6 text-lg leading-8 text-[#425952]">
                                Unveiling and Rebranding Nigeria Initiative is a non-governmental organization committed to showcasing Nigeria’s true potential; its people, heritage, and promise. Using technology and media, we present a vibrant and dynamic Nigeria to the world.
                            </p>

                            <div className="mt-4 space-y-6">
                                <div className="group flex items-start gap-4">
                                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#e8f6ec] text-sm font-black text-[#025836] transition-transform duration-300 group-hover:scale-110">
                                        ✓
                                    </span>
                                    <div>
                                        <h3 className="text-[1.5rem] font-black leading-none tracking-[-0.05em] text-[#0c1413]">Community Engagement</h3>
                                        <p className="mt-2 max-w-[430px] text-lg leading-7 text-[#4d685f]">
                                            Bringing life-saving community support, education, and hope to vulnerable families and youths across the country.
                                        </p>
                                    </div>
                                </div>

                                <div className="group flex items-start gap-4">
                                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#fff4ce] text-sm font-black text-[#856500] transition-transform duration-300 group-hover:scale-110">
                                        ♥
                                    </span>
                                    <div>
                                        <h3 className="text-[1.5rem] font-black leading-none tracking-[-0.05em] text-[#0c1413]">Technological Advancement</h3>
                                        <p className="mt-2 max-w-[430px] text-lg leading-7 text-[#4d685f]">
                                            Our success stories highlight the real-life impact of your donations and the resilience of those we help.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to="/about-us"
                                className="btn-bounce mt-6 inline-flex items-center gap-3 rounded-full bg-[#0a7a5d] px-6 py-4 text-lg font-black text-white shadow-[0_12px_24px_rgba(10,122,93,0.22)] transition-all"
                            >
                                About More
                                <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                            </Link>
                        </Reveal>
                    </div>

                    <div className="relative z-10 mx-auto mt-12 grid max-w-[1200px] grid-cols-2 gap-8 border-t border-[#d5d9d3] pt-8 md:grid-cols-4">
                        {facts.map((fact, index) => (
                            <Reveal key={fact.label} direction="up" delay={index * 100}>
                                <div className="group text-center transition-transform duration-300 hover:-translate-y-1 md:text-left">
                                    <strong className="block text-[clamp(2rem,3vw,3.5rem)] font-black tracking-[-0.08em] text-[#0a7a5d] transition-transform duration-300 group-hover:scale-105">
                                        {fact.value}
                                    </strong>
                                    <span className="mt-2 block text-sm font-medium text-[#425952] md:text-base">
                                        {fact.label}
                                    </span>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </section>

                <section className="grid gap-8 px-5 pb-16 sm:px-6 md:grid-cols-2 md:px-8">
                    <Reveal direction="left" duration={850} className="overflow-hidden rounded-[28px] border border-[#dfe9e1] bg-[#eef7f0]">
                        <img
                            src={dclpImage}
                            alt="URNI Digital Literacy (DCLP) training session"
                            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                            loading="lazy"
                            decoding="async"
                        />
                    </Reveal>

                    <Reveal direction="right" duration={850} delay={150} className="flex flex-col justify-center rounded-[28px] bg-white p-8 shadow-[0_18px_45px_rgba(1,68,33,0.06)]">
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#025836]">
                            Our impact stories
                        </p>
                        <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] text-[#0b1511]">
                            Digital Literacy (DCLP) Project
                        </h2>
                        <p className="mt-4 text-lg leading-8 text-[#4b5d58]">
                            Through the Digital &amp; Civic Literacy Programme (DCLP), URNI equips
                            young Nigerians with practical digital skills, online safety
                            awareness, and civic tools to thrive in a modern economy and
                            participate meaningfully in nation-building.
                        </p>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl bg-[#f4fbf5] p-4 transition-all duration-300 hover:-translate-y-1 ">
                                <strong className="block text-lg font-black text-[#014421]">
                                    Digital Skills
                                </strong>
                                <span className="mt-1 block text-sm text-[#4b5d58]">
                                    Practical training for youth
                                </span>
                            </div>
                            <div className="rounded-2xl bg-[#fff8e7] p-4 transition-all duration-300 hover:-translate-y-1 ">
                                <strong className="block text-lg font-black text-[#014421]">
                                    Empowerment
                                </strong>
                                <span className="mt-1 block text-sm text-[#4b5d58]">
                                    Civic &amp; career readiness
                                </span>
                            </div>
                        </div>
                        <Link
                            className="btn-bounce mt-6 inline-flex w-fit rounded-full border border-[#dfe9e1] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-[#025836] transition hover:border-[#025836] hover:bg-[#f1ffef]"
                            to="/programmes"
                        >
                            See more
                        </Link>
                    </Reveal>
                </section>

                <section className="scroll-mt-28 px-5 pb-16 sm:px-6 md:px-8">
                    <Reveal direction="up" className="mb-8 text-center">
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#025836]">
                            Volunteer with us
                        </p>
                        <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] text-[#0b1511]">
                            Join Our Volunteer Network
                        </h2>
                    </Reveal>

                    <Reveal direction="up" delay={100}>
                        <p className="mx-auto mb-8 max-w-3xl text-center text-lg leading-8 text-[#4b5d58]">
                            Our passionate volunteers use their skills to drive meaningful
                            change and create lasting impact across Nigeria. Join us to give
                            back to the society, grow, and connect with like-minded individuals.
                        </p>
                    </Reveal>

                    <div className="grid gap-6 md:grid-cols-3">
                        {volunteers.map((person, index) => (
                            <Reveal key={person.name} direction="up" delay={index * 150}>
                                <article
                                    className="card-bounce-hover group overflow-hidden rounded-[26px] border border-[#dfe9e1] bg-white shadow-[0_16px_35px_rgba(1,68,33,0.06)] hover:border-[#025836]/40"
                                >
                                    <div className="overflow-hidden">
                                        <img
                                            src={person.image}
                                            alt={person.name}
                                            className="h-90 w-full object-cover transition duration-700 group-hover:scale-108"
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-xl font-black text-[#0b1511] transition-colors duration-300 group-hover:text-[#025836]">
                                            {person.name}
                                        </h3>
                                        <span className="mt-2 block text-sm font-bold text-[#025836]">
                                            {person.role}
                                        </span>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </section>

                <section className="relative overflow-hidden bg-[#013c2d] px-5 py-12 text-white sm:px-6 md:px-8">
                    <Parallax speed={0.14} className="pointer-events-none absolute -right-16 top-0 h-52 w-72 rotate-20 rounded-full bg-[#f0b620] opacity-95 blur-[1px]">
                        <div className="h-full w-full" />
                    </Parallax>
                    <div
                        className="absolute inset-0 opacity-80"
                        aria-hidden="true"
                        style={{
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                            backgroundSize: "32px 32px",
                        }}
                    />

                    <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-end md:justify-between">
                        <Reveal direction="left">
                            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#f0b620]">
                                Event &amp; Program
                            </p>
                            <h2 className="mt-2 text-4xl font-black tracking-[-0.06em] text-white md:text-6xl">
                                Our Upcoming Events
                            </h2>
                        </Reveal>

                        <Reveal direction="right">
                            <div className="flex items-center gap-3">
                                {/* Desktop Navigation Arrows to move left or right */}
                                <div className="hidden items-center gap-2 md:flex">
                                    <button
                                        type="button"
                                        onClick={() => scrollEvents("left")}
                                        aria-label="Previous events"
                                        className="btn-bounce flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-black text-white backdrop-blur-sm transition hover:bg-white hover:text-[#013c2d]"
                                    >
                                        ←
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => scrollEvents("right")}
                                        aria-label="Next events"
                                        className="btn-bounce flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg font-black text-white backdrop-blur-sm transition hover:bg-white hover:text-[#013c2d]"
                                    >
                                        →
                                    </button>
                                </div>

                                <Link
                                    className="btn-bounce inline-flex items-center rounded-full bg-[#d3f0e4] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.08em] text-[#013c2d] transition hover:bg-white"
                                    to="/contact"
                                >
                                    Contact Us Now{" "}
                                    <span aria-hidden="true" className="ml-2">
                                        →
                                    </span>
                                </Link>
                            </div>
                        </Reveal>
                    </div>

                    <div
                        ref={eventTrackRef}
                        className="relative z-10 mx-auto mt-8 flex max-w-7xl gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        onPointerEnter={() => setIsPaused(true)}
                        onPointerLeave={() => setIsPaused(false)}
                        onPointerDown={(event) => {
                            if (event.pointerType === "touch") setIsPaused(true);
                        }}
                        onPointerUp={(event) => {
                            if (event.pointerType === "touch") setIsPaused(false);
                        }}
                        onPointerCancel={(event) => {
                            if (event.pointerType === "touch") setIsPaused(false);
                        }}
                    >
                        {eventsLoading ? (
                            <div className="flex gap-5">
                                {[0, 1, 2].map((item) => (
                                    <div key={item} className="h-90 w-70 shrink-0 animate-pulse rounded-[28px] bg-white/10 md:w-75" />
                                ))}
                            </div>
                        ) : cmsEvents.length === 0 ? (
                            <div className="flex min-h-40 w-full items-center justify-center rounded-[28px] border border-dashed border-white/25 bg-white/5 px-6 text-center">
                                <p className="text-sm font-bold text-white/70">
                                    {cmsError ? "Upcoming events are temporarily unavailable." : "No upcoming events at this time."}
                                </p>
                            </div>
                        ) : (
                            cmsEvents.map((event) => (
                                <Link
                                    key={event.id}
                                    to={`/events/${event.slug}`}
                                    className="group relative block h-90 w-70 shrink-0 overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#025836] via-[#0a7a5d] to-[#013c2d] shadow-[0_18px_40px_rgba(0,0,0,0.16)] transition-all duration-300 hover:-translate-y-2 hover:border-[#f0b620]/60 md:-skew-x-6 md:w-75"
                                    aria-label={`View ${event.title}`}
                                >
                                    <div className="absolute inset-0 bg-linear-to-t from-[#011d12]/85 via-[#011d12]/20 to-transparent" />
                                    <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 md:skew-x-6">
                                        <span className="inline-flex rounded-full bg-white/10 px-2.5 py-1 text-[0.7rem] font-black uppercase tracking-[0.12em] text-white/90">
                                            {new Intl.DateTimeFormat("en-NG", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(event.startsAt))}
                                        </span>
                                        <h3 className="mt-3 text-xl font-black tracking-tighter text-white transition-colors duration-300 group-hover:text-[#f0b620] md:text-2xl">{event.title}</h3>
                                        {event.venue && <p className="mt-1 text-sm text-white/75">{event.venue}</p>}
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </section>

                <Reveal direction="zoom">
                    <section className="mx-3 my-8 flex flex-col items-center justify-between gap-6 rounded-[30px] bg-[#0b1511] px-5 py-8 text-white shadow-[0_20px_50px_rgba(0,0,0,0.2)] sm:mx-6 md:mx-8 md:flex-row md:px-10">
                        <div>
                            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#ffd700]">
                                Support Nigeria&apos;s future
                            </p>
                            <h2 className="mt-2 text-3xl font-black tracking-tighter text-white md:text-4xl">
                                Are you passionate about Nigeria&apos;s progress?
                            </h2>
                        </div>
                        <Link
                            className="btn-bounce inline-flex items-center rounded-full bg-[#025836] px-7 py-3.5 text-base font-black text-white shadow-[0_12px_24px_rgba(2,88,54,0.35)] transition-all hover:bg-[#037246]"
                            to="/donate"
                        >
                            Make a Donation
                        </Link>
                    </section>
                </Reveal>

                <section className="px-5 pb-16 sm:px-6 md:px-8">
                    <Reveal direction="up" className="mb-8 text-center">
                        <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#025836]">
                            Latest stories
                        </p>
                        <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] text-[#0b1511]">
                            Featured News &amp; Blogs
                        </h2>
                    </Reveal>

                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {articlesLoading ? (
                            <div className="grid w-full gap-6 md:grid-cols-2 xl:grid-cols-3">
                                {[0, 1, 2].map((item) => (
                                    <div key={item} className="h-[31rem] animate-pulse rounded-[28px] border border-[#dfe9e1] bg-[#eef3ef]" />
                                ))}
                            </div>
                        ) : cmsArticles.length === 0 ? (
                            <div className="flex min-h-52 w-full items-center justify-center rounded-[28px] border border-dashed border-[#dfe9e1] bg-[#f8fbf8] px-6 text-center">
                                <p className="text-sm font-bold text-[#607069]">
                                    {cmsError ? "News and articles are temporarily unavailable." : "No published articles available yet."}
                                </p>
                            </div>
                        ) : (
                            cmsArticles.map((article, index) => (
                                <Reveal key={article.id} direction="up" delay={index * 100} className="h-full">
                                    <article className="card-bounce-hover group flex h-full flex-col overflow-hidden rounded-[28px] border border-[#dfe9e1] bg-white shadow-[0_16px_35px_rgba(1,68,33,0.06)] hover:border-[#025836]/40">
                                        <div className="h-44 w-full overflow-hidden bg-[#dfe9e1]">
                                            <img
                                                src={article.cover?.url || article.cover?.thumbnailUrl || pressConferenceImage}
                                                alt={article.title}
                                                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                                loading="lazy"
                                                decoding="async"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col p-5">
                                            <span className="inline-flex rounded-full bg-[#f1ffef] px-2.5 py-1 text-xs font-black uppercase tracking-[0.12em] text-[#025836]">
                                                {article.publishedAt
                                                    ? new Intl.DateTimeFormat("en-NG", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(article.publishedAt))
                                                    : "Recently published"}
                                            </span>
                                            <h3 className="mt-3 line-clamp-3 text-xl font-black leading-7 tracking-[-0.04em] text-[#0b1511]">{article.title}</h3>
                                            {(article.summary || article.excerpt) && <p className="mt-2 line-clamp-4 text-sm leading-6 text-[#666]">{article.summary || article.excerpt}</p>}
                                            <Link to={`/news/${article.slug}`} className="btn-bounce mt-4 inline-flex w-fit rounded-full border border-[#dfe9e1] px-4 py-2 text-sm font-extrabold uppercase tracking-[0.08em] text-[#025836] transition hover:border-[#025836] hover:bg-[#f1ffef]">
                                                Read more
                                            </Link>
                                        </div>
                                    </article>
                                </Reveal>
                            ))
                        )}
                    </div>
                </section>
            </main>

            <Reveal direction="up" duration={800}>
                <MembershipSection />
            </Reveal>

            {/* ========================================================
 SPONSORS CAROUSEL: directly before the footer
 ======================================================== */}
            <Reveal direction="up" duration={800}>
                <SponsorCarousel />
            </Reveal>

            <Footer />
        </div>
    );
}

function ScrollToTop() {
    const { hash, pathname } = useLocation();

    useLayoutEffect(() => {
        if (!hash) {
            window.scrollTo({ top: 0, behavior: "instant" });
            return;
        }

        const frame = window.requestAnimationFrame(() => {
            document
                .getElementById(hash.slice(1))
                ?.scrollIntoView({ behavior: "instant", block: "start" });
        });

        return () => window.cancelAnimationFrame(frame);
    }, [hash, pathname]);

    return null;
}

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about-us" element={<AboutPage />} />
                <Route path="/our-patron" element={<PatronPage />} />
                <Route path="/membership" element={<MembershipPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/volunteer" element={<VolunteerPage />} />
                <Route path="/donate" element={<DonatePage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/news/:slug" element={<NewsArticlePage />} />
                <Route path="/articles/:slug" element={<NewsArticlePage />} />
                <Route path="/programmes" element={<ProgrammesPage />} />
                <Route
                    path="/programmes/rise-up-patriots"
                    element={<RiseUpPatriotsSeriesPage />}
                />
                <Route
                    path="/programmes/:slug"
                    element={<ProgrammeDetailPage />}
                />
                <Route path="/events/:eventId" element={<EventDetailPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
