import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";
import { Reveal } from "./components/animations/ScrollReveal";
import { CommunityGallerySection } from "./components/landing/CommunityGallerySection";
import cursorIcon from "./assets/URNI LOGO - ICON.svg";
import fopSchoolVisit from "./assets/FOP_school_visit.webp";
import kujeOutreach from "./assets/Kuje-Correctional-Centre.png";
import noveltyMatchPhoto from "./assets/URNI-Noveltymatch.png";
import noveltyMatchPoster from "./assets/NOVELTY MATCH.png";
import ntmlFlyer from "./assets/NTML-FLYER.png";
import ntmlPhoto from "./assets/trupatriot.jpg";
import digitalSkillsImage from "./assets/About-us-2.jpg";
import programmesHero from "./assets/projects-hero.png";
import riseUpOne from "./assets/RISE-UP-1.0.png";
import riseUpTwo from "./assets/Riseuppatriots.png";
import riseUpThree from "./assets/URNI-press-conference.png";
import wasSsaVisit from "./assets/Visit to WASSSA camp.png";

type ProgrammeCategory =
  | "Patriotism & Civic Action"
  | "Sports & National Unity"
  | "Culture & Storytelling"
  | "Education & Skills"
  | "Community Outreach";

type ProgrammePhoto = { src: string; alt: string };

type Programme = {
  slug: string;
  category: ProgrammeCategory;
  eyebrow: string;
  title: string;
  summary: string;
  overview: string;
  image: string;
  imageAlt: string;
  date?: string;
  time?: string;
  venue?: string;
  theme?: string;
  highlights: string[];
  gallery: ProgrammePhoto[];
  videoId?: string;
  sourceUrl?: string;
  publishedDate?: string;
};

const programmes: Programme[] = [
  {
    slug: "rise-up-patriots-1",
    category: "Patriotism & Civic Action",
    eyebrow: "Flagship conference · Edition 1.0",
    title: "Rise Up Patriots Conference 1.0",
    summary:
      "The inaugural gathering that launched URNI’s Rise Up Patriots platform for national pride, civic participation, and a more positive story of Nigeria.",
    overview:
      "Rise Up Patriots began as a platform to bring citizens together around Nigeria’s identity, progress, and future. The first edition established the foundation for the annual conference series. Public material about the inaugural event is limited, so its date and venue are not stated here.",
    image: riseUpOne,
    imageAlt: "Rise Up Patriots Conference 1.0 event artwork",
    highlights: [
      "Inaugural edition of the Rise Up Patriots conference series",
      "A platform for patriotic dialogue and civic participation",
    ],
    gallery: [
      { src: riseUpOne, alt: "Rise Up Patriots Conference 1.0 event artwork" },
      { src: riseUpTwo, alt: "Participants at a Rise Up Patriots conference" },
    ],
    sourceUrl:
      "https://www.unveilingnigeria.ng/news-details/unveiling-and-rebranding-nigeria-initiative-announces-rise-patriot-conference-20",
  },
  {
    slug: "rise-up-patriots-2",
    category: "Patriotism & Civic Action",
    eyebrow: "Flagship conference · Edition 2.0",
    title: "Rise Up Patriots Conference 2.0",
    summary:
      "A gathering focused on projecting Nigeria’s positive image through the creative ecosystem.",
    overview:
      "The second edition continued the Rise Up Patriots conversation, bringing together voices from the creative ecosystem to explore how Nigeria’s stories, talent, and cultural influence can shape the country’s image.",
    image: riseUpTwo,
    imageAlt: "Speakers and guests at a Rise Up Patriots Conference",
    date: "25 October 2025",
    time: "10:00 AM",
    venue: "Shehu Musa Yar’Adua Centre, Abuja",
    theme:
      "Projecting the Positive Image of Nigeria Through the Creative Ecosystem",
    highlights: [
      "Conference programme exploring the creative ecosystem",
      "Continued the legacy of the inaugural edition",
      "Hosted at the Shehu Musa Yar’Adua Centre in Abuja",
    ],
    gallery: [
      { src: riseUpTwo, alt: "Rise Up Patriots Conference 2.0 gathering" },
      { src: programmesHero, alt: "Young people taking part in a URNI programme" },
    ],
    sourceUrl:
      "https://www.unveilingnigeria.ng/news-details/unveiling-and-rebranding-nigeria-initiative-announces-rise-patriot-conference-20",
  },
  {
    slug: "rise-up-patriots-3",
    category: "Patriotism & Civic Action",
    eyebrow: "Flagship conference · Edition 3.0",
    title: "Rise Up Patriots Conference 3.0",
    summary:
      "The third edition called on patriots to help transform the nation through shared responsibility and action.",
    overview:
      "Rise Up Patriots 3.0 brought the conference series together under the theme “When Patriots Rise, Nations Transform.” The event invited people committed to Nigeria’s progress to connect, exchange ideas, and take part in shaping the nation’s future.",
    image: riseUpThree,
    imageAlt: "URNI press conference and Rise Up Patriots event",
    date: "31 October 2026",
    time: "10:00 AM",
    venue: "Shehu Musa Yar’Adua Centre, Abuja",
    theme: "When Patriots Rise, Nations Transform",
    highlights: [
      "Third edition of the Rise Up Patriots conference series",
      "Focused on patriotism, shared responsibility, and national transformation",
      "Held at the Shehu Musa Yar’Adua Centre in Abuja",
    ],
    gallery: [
      { src: riseUpThree, alt: "Rise Up Patriots Conference 3.0 press event" },
      { src: programmesHero, alt: "Young people gathered at a URNI programme" },
    ],
    sourceUrl: "https://riseup.unveilingnigeria.ng/",
  },
  {
    slug: "urni-novelty-match",
    category: "Sports & National Unity",
    eyebrow: "Sports & national unity",
    title: "URNI Novelty Match",
    summary:
      "A football match bringing City Gate Sports Club and All Stars International FC together under the message “One Nigeria. One Goal.”",
    overview:
      "The URNI Novelty Match used sport as a meeting point for unity and national pride. City Gate Sports Club faced All Stars International FC at the FIFA Goal Project Field in Abuja.",
    image: noveltyMatchPhoto,
    imageAlt: "Players gathered at the URNI Novelty Match",
    date: "1 October 2025",
    time: "8:00 AM",
    venue: "FIFA Goal Project Field, Abuja",
    theme: "One Nigeria. One Goal.",
    highlights: [
      "City Gate Sports Club vs All Stars International FC",
      "A football gathering centred on national unity",
      "Held at the FIFA Goal Project Field in Abuja",
    ],
    gallery: [
      { src: noveltyMatchPoster, alt: "URNI Novelty Match event poster" },
      { src: noveltyMatchPhoto, alt: "Players and participants at the URNI Novelty Match" },
    ],
  },
  {
    slug: "nigeria-through-my-lens",
    category: "Culture & Storytelling",
    eyebrow: "Photography competition · 2025",
    title: "Nigeria Through My Lens",
    summary:
      "A nationwide photography competition inviting young Nigerians to capture the beauty of the country, its people, and its culture.",
    overview:
      "Nigeria Through My Lens used photography to celebrate the country through the perspectives of its young people. The 2025 competition was open to participants aged 18–30 and centred on the theme “Showcasing the Beauty of Nigeria, her people and her Culture.”",
    image: ntmlFlyer,
    imageAlt: "Nigeria Through My Lens photography competition flyer",
    venue: "Nationwide competition",
    theme: "Showcasing the Beauty of Nigeria, her people and her Culture",
    highlights: [
      "Nationwide photography competition",
      "Open to young people aged 18–30",
      "Celebrates Nigeria’s people, beauty, and cultures through photography",
    ],
    gallery: [
      { src: ntmlFlyer, alt: "Nigeria Through My Lens competition flyer" },
      { src: ntmlPhoto, alt: "A creative image from URNI’s patriotism and storytelling work" },
    ],
    sourceUrl:
      "https://www.unveilingnigeria.ng/news-details/nigeria-through-my-lens-urni-unveils-photography-contest-showcase-nigerias-beauty",
  },
  {
    slug: "fop-book-distribution",
    category: "Education & Skills",
    eyebrow: "Education · Literacy",
    title: "FOP Book Distribution",
    summary:
      "A school-focused book distribution initiative supporting learners with reading materials and opportunities to build a love of learning.",
    overview:
      "URNI’s FOP Book Distribution initiative is represented in the organisation’s school-visit work. It brings books and learning resources closer to students. Publicly available project material does not currently list specific distribution dates or venues.",
    image: fopSchoolVisit,
    imageAlt: "URNI volunteers visiting a school",
    highlights: [
      "Supports access to books and learning materials",
      "Connects with students through school visits",
      "Specific dates and distribution venues are not listed in the available project material",
    ],
    gallery: [
      { src: fopSchoolVisit, alt: "URNI volunteers on a school visit" },
      { src: programmesHero, alt: "Young people gathered at a URNI programme" },
    ],
  },
  {
    slug: "diaspora-digital-skills",
    category: "Education & Skills",
    eyebrow: "Digital inclusion · Diaspora-supported",
    title: "Digital Literacy Training",
    summary:
      "An empowerment initiative equipping young people in underserved communities with practical computer literacy and digital skills.",
    overview:
      "Supported by Nigerians in the Diaspora and delivered in partnership with Friends of Nigeria in Europe (FON), this project aims to bridge the digital divide. Training areas include basic computer operations, Microsoft Office, internet and digital communication, graphic design, software development, and data analytics fundamentals.",
    image: digitalSkillsImage,
    imageAlt: "Young people taking part in a URNI community programme",
    highlights: [
      "Designed for students, graduates, and underserved communities",
      "Combines practical training, mentorship, and career guidance",
      "Training covers computer operations, office applications, design, software development, and data analytics",
    ],
    gallery: [
      { src: digitalSkillsImage, alt: "Participants at a URNI community initiative" },
      { src: fopSchoolVisit, alt: "URNI volunteers working with students" },
    ],
    publishedDate: "Published 16 June 2026",
    sourceUrl:
      "https://www.unveilingnigeria.ng/projects-details/urni-diaspora-supported-computer-literacy-and-digital-skills-project",
  },
  {
    slug: "community-civic-outreach",
    category: "Community Outreach",
    eyebrow: "Community engagement",
    title: "Community & Civic Outreach",
    summary:
      "Community visits and civic engagement activities that connect URNI with people and local institutions across Nigeria.",
    overview:
      "URNI’s community engagement includes visits to schools and correctional settings. These activities create opportunities to listen, share resources, and strengthen civic connection. The specific dates and venues of individual visits are not listed in the available project material.",
    image: kujeOutreach,
    imageAlt: "URNI community visit to Kuje Correctional Centre",
    highlights: [
      "Community visits and civic engagement",
      "School and correctional-centre outreach represented in the URNI archive",
      "Individual visit dates and venues are not listed in the available project material",
    ],
    gallery: [
      { src: kujeOutreach, alt: "URNI visit to Kuje Correctional Centre" },
      { src: fopSchoolVisit, alt: "URNI volunteers visiting a school" },
    ],
  },
  {
    slug: "idp-camp-visit",
    category: "Community Outreach",
    eyebrow: "Community visit",
    title: "Visit to IDP Camp",
    summary:
      "A community visit to the WASSSA camp, connecting with displaced people and supporting community engagement.",
    overview:
      "URNI’s visit to the WASSSA camp created an opportunity to engage with the camp community. Publicly available project material does not list the visit date or additional venue details.",
    image: wasSsaVisit,
    imageAlt: "URNI visit to WASSSA camp",
    highlights: [
      "Community engagement at WASSSA camp",
      "Visit represented in URNI’s community outreach work",
      "Specific visit dates and additional venue details are not listed in the available project material",
    ],
    gallery: [
      { src: wasSsaVisit, alt: "URNI visit to WASSSA camp" },
    ],
  },
];

const riseUpSeries: Programme = {
  slug: "rise-up-patriots",
  category: "Patriotism & Civic Action",
  eyebrow: "Flagship programme · Three editions",
  title: "Rise Up Patriots Conference Series",
  summary:
    "A recurring platform for patriotic dialogue, creative expression, and citizen participation in Nigeria’s future.",
  overview:
    "Rise Up Patriots brings people together to celebrate Nigeria, strengthen civic participation, and create a more positive national story. Explore the three conference editions and their individual themes and event details.",
  image: riseUpTwo,
  imageAlt: "Participants at a Rise Up Patriots conference",
  highlights: [
    "Three conference editions are available in the project archive",
    "A flagship platform for patriotic dialogue and civic participation",
    "Each edition has its own details, imagery, and available media",
  ],
  gallery: [
    { src: riseUpOne, alt: "Rise Up Patriots Conference 1.0 event artwork" },
    { src: riseUpTwo, alt: "Participants at a Rise Up Patriots conference" },
    { src: riseUpThree, alt: "Rise Up Patriots conference event" },
  ],
  sourceUrl:
    "https://www.unveilingnigeria.ng/news-details/unveiling-and-rebranding-nigeria-initiative-announces-rise-patriot-conference-20",
};

const featuredProgrammeSlugs = [
  "rise-up-patriots-1",
  "rise-up-patriots-2",
  "rise-up-patriots-3",
  "urni-novelty-match",
];

const featuredProgrammes = programmes.filter((item) =>
  featuredProgrammeSlugs.includes(item.slug),
);

const projects = programmes.filter((item) =>
  [
    "nigeria-through-my-lens",
    "fop-book-distribution",
    "diaspora-digital-skills",
    "community-civic-outreach",
    "idp-camp-visit",
  ].includes(item.slug),
);

const categories: ("All projects" | ProgrammeCategory)[] = [
  "All projects",
  "Culture & Storytelling",
  "Education & Skills",
  "Community Outreach",
];

const sampleVideoId = "M7lc1UVf-VE";

function ProgrammeCard({
  programme,
  index,
}: {
  programme: Programme;
  index: number;
}) {
  const imageTone = index % 2 === 0 ? "bg-[#f0f5eb]" : "bg-[#f8f2e3]";
  const imageFade =
    index % 2 === 0
      ? "from-[#f0f5eb] via-[#f0f5eb]/65"
      : "from-[#f8f2e3] via-[#f8f2e3]/65";

  return (
    <Reveal
      direction="up"
      delay={(index % 2) * 90}
      className="programme-reveal h-full"
    >
      <Link
        to={`/programmes/${programme.slug}`}
        className={`group relative isolate flex h-full min-h-[300px] overflow-hidden rounded-[1.8rem] border border-[#e2e8dc] ${imageTone} p-6 shadow-[0_12px_34px_rgba(16,54,39,0.06)] transition duration-500 hover:-translate-y-1 hover:border-[#c5d6c7] hover:shadow-[0_24px_54px_rgba(16,54,39,0.14)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08704f] sm:min-h-[320px] sm:p-8`}
        aria-label={`Read about ${programme.title}`}
      >
        <div className="absolute inset-y-0 right-0 w-[53%] overflow-hidden">
          <img
            src={programme.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-r ${imageFade} to-transparent`}
          />
        </div>
        <span className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/80 bg-white/90 text-lg text-[#0b6749] shadow-sm backdrop-blur transition duration-300 group-hover:rotate-45 group-hover:bg-[#f6c766]">
          ↗
        </span>
        <div className="relative z-10 flex w-[70%] max-w-[70%] flex-1 flex-col items-start sm:w-[65%] sm:max-w-[65%]">
          <p className="text-[0.62rem] font-black uppercase tracking-[0.16em] text-[#987222]">
            Programme {String(index + 1).padStart(2, "0")}
          </p>
          <span className="mt-3 rounded-full border border-[#d4dfd1] bg-white/75 px-3 py-1 text-[0.62rem] font-extrabold uppercase tracking-[0.08em] text-[#41614c] backdrop-blur-sm">
            {programme.eyebrow}
          </span>
          <h3 className="mt-4 text-xl font-extrabold leading-tight tracking-[-0.045em] text-[#163b2d] sm:text-[1.7rem]">
            {programme.title}
          </h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#52675a]">
            {programme.summary}
          </p>
          <span className="mt-auto inline-flex items-center gap-2 pt-4 text-xs font-black uppercase tracking-[0.08em] text-[#0b6749]">
            Explore programme
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/90 text-base transition duration-300 group-hover:translate-x-1 group-hover:bg-[#f6c766]">
              →
            </span>
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Programme;
  index: number;
}) {
  const projectNumber = String(index + 1).padStart(2, "0");

  return (
    <Reveal
      direction="up"
      delay={(index % 3) * 90}
      className="programme-reveal h-full"
    >
      <Link
        to={`/programmes/${project.slug}`}
        className="group flex h-full flex-col rounded-[1.8rem] border border-[#e1e9e1] bg-[#f2f6f1] p-2.5 shadow-[0_8px_24px_rgba(16,54,39,0.04)] transition duration-500 hover:-translate-y-1.5 hover:border-[#c5d6c7] hover:shadow-[0_24px_60px_rgba(16,54,39,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#08704f] sm:p-3"
        aria-label={`Read about ${project.title}`}
      >
        <div className="relative aspect-[1.48] overflow-hidden rounded-[1.35rem] bg-[#dfe8df]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a3325]/60 via-transparent to-[#0a3325]/10" />
          <div className="absolute left-4 top-4 flex items-center gap-2 sm:left-5 sm:top-5">
            <span className="grid h-9 min-w-9 place-items-center rounded-full border border-white/45 bg-[#0b4d37]/90 px-2 text-[0.68rem] font-black tracking-[0.08em] text-white backdrop-blur-sm">
              {projectNumber}
            </span>
            <span className="rounded-full border border-white/55 bg-white/90 px-3 py-1.5 text-[0.62rem] font-black uppercase tracking-[0.1em] text-[#18533c] backdrop-blur-sm">
              {project.category}
            </span>
          </div>
          <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-[#f6c766] text-lg text-[#163b2d] transition duration-300 group-hover:rotate-45 group-hover:bg-white sm:bottom-5 sm:right-5">
            ↗
          </span>
        </div>
        <div className="relative z-10 mx-2 -mt-5 flex flex-1 flex-col rounded-[1.35rem] border border-[#e8ede7] bg-white p-5 shadow-[0_8px_22px_rgba(16,54,39,0.07)] sm:mx-3 sm:p-6">
          <p className="text-[0.63rem] font-black uppercase tracking-[0.15em] text-[#987222]">
            {project.eyebrow}
          </p>
          <h3 className="mt-2.5 text-[1.4rem] font-extrabold leading-[1.12] tracking-[-0.045em] text-[#163b2d] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-6 text-[#5b6b61]">
            {project.summary}
          </p>
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#e7ece6] pt-4">
            <span className="min-w-0 truncate text-xs font-bold text-[#64756a]">
              {project.date ?? project.venue ?? "URNI project"}
            </span>
            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#dfe8df] bg-[#f7faf6] py-1 pl-3 pr-1 text-xs font-black uppercase tracking-[0.08em] text-[#0b6749] transition group-hover:border-[#f6c766] group-hover:bg-[#fff7df] group-hover:text-[#987222]">
              View project
              <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-base transition duration-300 group-hover:translate-x-0.5 group-hover:bg-[#f6c766]">
                →
              </span>
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

function ProgrammeVideoCard({
  programme,
  videoId,
  isSampleVideo,
}: {
  programme: Programme;
  videoId: string;
  isSampleVideo: boolean;
}) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[1.65rem] border border-[#d6e2d7] bg-[#103d2d] p-2.5 text-white shadow-[0_12px_30px_rgba(16,54,39,0.12)]">
      <div className="relative aspect-video overflow-hidden rounded-[1.2rem] bg-[#082c20]">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={`${programme.title} ${isSampleVideo ? "sample" : ""} video`}
            className="h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setIsPlaying(true)}
            aria-label={`Play ${isSampleVideo ? "sample video" : "programme video"} for ${programme.title}`}
            className="group/play absolute inset-0 grid h-full w-full place-items-center overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#f6cf73]"
          >
            <img
              src={programme.image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover/play:scale-105"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-[#09261c]/75 via-[#09261c]/15 to-[#09261c]/10" />
            <span className="relative grid h-16 w-16 place-items-center rounded-full border border-white/65 bg-[#f6c766] text-2xl text-[#173c2e] shadow-[0_12px_35px_rgba(0,0,0,0.25)] transition duration-300 group-hover/play:scale-110 group-hover/play:bg-white">
              <span className="ml-1" aria-hidden="true">▶</span>
            </span>
            <span className="absolute bottom-4 left-4 rounded-full border border-white/45 bg-[#0b4d37]/80 px-3 py-1.5 text-[0.62rem] font-black uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              Play video
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-1 items-start justify-between gap-4 px-4 pb-4 pt-4">
        <div>
          <p className="text-[0.62rem] font-black uppercase tracking-[0.15em] text-[#f6cf73]">
            {isSampleVideo ? "Sample video" : "Programme film"}
          </p>
          <p className="mt-2 text-sm font-bold leading-6 text-white/85">
            Video preview for {programme.title}
          </p>
        </div>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[#f6cf73]">
          ▶
        </span>
      </div>
    </article>
  );
}

function ProgrammeMediaSections({ programme }: { programme: Programme }) {
  const isSampleVideo = !programme.videoId;

  return (
    <>
      <section className="bg-[#f7f9f5] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-[1240px] items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#987222]">
              {isSampleVideo ? "Video preview" : "Programme film"}
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-[-0.055em] text-[#123b2b] sm:text-4xl">
              See the work in action.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-[#64756a] sm:text-base">
              {isSampleVideo
                ? `Watch a sample video preview, then explore photographs from ${programme.title}.`
                : `Watch the programme film, then explore photographs from ${programme.title}.`}
            </p>
          </div>
          <div className="mx-auto w-full max-w-[800px] lg:ml-auto">
            <ProgrammeVideoCard
              programme={programme}
              videoId={programme.videoId ?? sampleVideoId}
              isSampleVideo={isSampleVideo}
            />
          </div>
        </div>
      </section>

      <CommunityGallerySection />
    </>
  );
}

export function ProgrammesPage() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All projects");
  const visibleProjects =
    activeCategory === "All projects"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div
      className="urni-brand-cursor w-full overflow-x-clip bg-white text-[#173c2e]"
      style={{ cursor: `url(${cursorIcon}) 8 8, auto` }}
    >
      <Navbar />

      <main>
        <section className="px-5 pb-12 pt-6 sm:px-8 sm:pb-16 sm:pt-8 lg:px-12 lg:pb-20 lg:pt-10">
          <div className="mx-auto max-w-[1240px]">
            <div className="mb-5 flex items-center justify-between gap-4 border-y border-[#e1e9e2] py-3 text-[0.63rem] font-black uppercase tracking-[0.17em] text-[#6b7b70] sm:mb-7 sm:text-xs">
              <span>URNI / Projects &amp; initiatives</span>
              <span className="hidden sm:inline">A living archive of our work</span>
            </div>

            <Reveal direction="up" className="programme-reveal">
              <div className="relative isolate overflow-hidden rounded-[2rem] bg-[#103d2d] px-5 py-7 text-white shadow-[0_28px_70px_rgba(16,61,45,0.18)] sm:rounded-[2.6rem] sm:px-9 sm:py-10 lg:px-14 lg:py-12">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-12 top-16 -z-10 select-none text-[14rem] font-black leading-none tracking-[-0.12em] text-white/[0.035] sm:-right-4 sm:top-2 sm:text-[23rem]"
                >
                  WORK
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-32 -top-36 -z-10 h-[28rem] w-[28rem] rounded-full border border-white/[0.08] sm:-right-12 sm:-top-52 sm:h-[40rem] sm:w-[40rem]"
                />

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="inline-flex items-center gap-2 text-[0.65rem] font-black uppercase tracking-[0.17em] text-[#f6cf73] sm:text-xs">
                      <span className="h-2 w-2 rounded-full bg-[#f6cf73]" />
                      What we do · URNI field notes
                    </p>
                    <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/55 sm:text-xs">
                      Projects + programmes / URNI in action
                    </p>
                  </div>

                  <h1 className="mt-9 max-w-5xl text-[clamp(2.8rem,7.4vw,7rem)] font-black leading-[0.91] tracking-[-0.075em] sm:mt-12">
                    We believe in Nigeria.
                    <br />
                    <span className="text-[#f6cf73]">
                      Here’s how we show up.
                    </span>
                  </h1>

                  <div className="mt-7 flex flex-col gap-6 border-t border-white/15 pt-6 sm:mt-9 sm:flex-row sm:items-end sm:justify-between sm:pt-7">
                    <p className="max-w-2xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
                      A collection of work in patriotism, culture, sport,
                      education, and community action—each project turning
                      shared belief into something people can take part in.
                    </p>
                    <a
                      href="#programmes"
                      className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#f6cf73] px-5 py-3 text-sm font-extrabold text-[#173c2e] transition hover:-translate-y-0.5 hover:bg-white"
                    >
                      Explore the work <span aria-hidden="true">↓</span>
                    </a>
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
                    <Link
                      to="/programmes/rise-up-patriots-2"
                      className="group relative col-span-2 h-36 overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0b6749] sm:col-span-1 sm:h-48"
                    >
                      <img
                        src={riseUpTwo}
                        alt="Rise Up Patriots conference participants"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061f17]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2 text-sm font-extrabold text-white sm:bottom-5 sm:left-5">
                        Rise Up Patriots
                        <span aria-hidden="true" className="text-lg text-[#f6cf73]">↗</span>
                      </span>
                    </Link>
                    <Link
                      to="/programmes/urni-novelty-match"
                      className="group relative h-36 overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0b6749] sm:h-48"
                    >
                      <img
                        src={noveltyMatchPhoto}
                        alt="Players at the URNI Novelty Match"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061f17]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 right-3 flex items-end justify-between gap-2 text-xs font-extrabold text-white sm:bottom-5 sm:left-5 sm:text-sm">
                        One Nigeria. One Goal.
                        <span aria-hidden="true" className="text-lg text-[#f6cf73]">↗</span>
                      </span>
                    </Link>
                    <Link
                      to="/programmes/nigeria-through-my-lens"
                      className="group relative hidden h-48 overflow-hidden rounded-[1.35rem] border border-white/10 bg-[#0b6749] sm:block"
                    >
                      <img
                        src={ntmlPhoto}
                        alt="A photograph from Nigeria Through My Lens"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#061f17]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-4 left-4 right-3 flex items-end justify-between gap-2 text-xs font-extrabold text-white sm:bottom-5 sm:left-5 sm:text-sm">
                        Nigeria Through My Lens
                        <span aria-hidden="true" className="text-lg text-[#f6cf73]">↗</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="programmes"
          className="scroll-mt-28 bg-white px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:px-12 lg:pb-24"
        >
          <div className="mx-auto max-w-[1240px]">
            <Reveal
              direction="up"
              className="programme-reveal mb-8 flex flex-col gap-5 border-b border-[#e2e9e1] pb-7 md:mb-10 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <p className="text-xs font-black uppercase tracking-[0.17em] text-[#987222]">
                  01 / What We Do
                </p>
                <h2 className="mt-3 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-0.06em] text-[#123b2b] sm:text-5xl">
                  Patriotism, action, and national unity.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-[#64756a] sm:text-base sm:leading-7 md:text-right">
                Explore the three Rise Up Patriots editions and the URNI
                Novelty Match.
              </p>
            </Reveal>

            <div className="grid gap-4 md:grid-cols-2">
              {featuredProgrammes.map((programme, index) => (
                <ProgrammeCard
                  key={programme.slug}
                  programme={programme}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="scroll-mt-28 border-t border-[#e8ede7] bg-white px-5 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-18 lg:px-12 lg:pb-28"
        >
          <div className="mx-auto max-w-[1240px]">
            <Reveal
              direction="up"
              className="programme-reveal mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between"
            >
              <div>
                <p className="text-xs font-black uppercase tracking-[0.17em] text-[#987222]">
                  02 / Individual projects
                </p>
                <h2 className="mt-3 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-0.06em] text-[#123b2b] sm:text-5xl">
                  Focused actions. Visible moments.
                </h2>
              </div>
              <p className="max-w-lg text-sm leading-6 text-[#64756a] sm:text-base sm:leading-7 md:text-right">
                Explore specific events and campaigns, with their own stories,
                dates, venues, photographs, and video where available.
              </p>
            </Reveal>

            <div
              className="mb-8 flex gap-2 overflow-x-auto pb-2 sm:mb-10 sm:flex-wrap"
              aria-label="Filter projects by category"
            >
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-extrabold transition hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(16,54,39,0.12)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#08704f] sm:px-5 sm:text-sm ${
                    activeCategory === category
                      ? "border-[#0b6749] bg-[#0b6749] text-white"
                      : "border-[#dfe8df] bg-white text-[#4c6557] hover:border-[#0b6749] hover:text-[#0b6749]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={projects.indexOf(project)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12 lg:pb-28 lg:pt-20">
          <Reveal
            direction="up"
            className="programme-reveal mx-auto flex max-w-[1240px] flex-col gap-6 rounded-[2rem] bg-[#103d2d] px-6 py-9 text-white sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between lg:px-14"
          >
            <div>
              <p className="text-xs font-black uppercase tracking-[0.17em] text-[#f4ca67]">
                Be part of the work
              </p>
              <h2 className="mt-3 max-w-3xl text-[clamp(2rem,4.7vw,3.8rem)] font-black leading-[0.98] tracking-[-0.06em]">
                The next story is ours to shape.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                Bring your perspective, skills, or time to the initiatives
                building a more connected future for Nigeria.
              </p>
            </div>
            <a
              href="https://www.unveilingnigeria.ng/volunteer"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#f4ca67] px-6 py-3.5 text-sm font-extrabold text-[#173c2e] transition hover:bg-white"
            >
              Join the volunteer network <span aria-hidden="true">↗</span>
            </a>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export function RiseUpPatriotsSeriesPage() {
  const editions = programmes.filter((project) =>
    project.slug.startsWith("rise-up-patriots-"),
  );

  return (
    <div
      className="urni-brand-cursor w-full overflow-x-clip bg-white text-[#173c2e]"
      style={{ cursor: `url(${cursorIcon}) 8 8, auto` }}
    >
      <Navbar />

      <main>
        <section className="px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:px-12">
          <div className="mx-auto max-w-[1240px]">
            <Link
              to="/programmes#programmes"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#557061] transition hover:text-[#0b6749]"
            >
              <span aria-hidden="true">←</span> All programmes
            </Link>

            <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-14">
              <Reveal direction="left" className="programme-reveal">
                <p className="text-xs font-black uppercase tracking-[0.17em] text-[#987222]">
                  Flagship programme · Three editions
                </p>
                <h1 className="mt-4 max-w-3xl text-[clamp(2.8rem,6.2vw,5.6rem)] font-black leading-[0.94] tracking-[-0.07em] text-[#123b2b]">
                  Rise Up Patriots
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-[#5b6d62] sm:text-lg sm:leading-8">
                  {riseUpSeries.overview}
                </p>
                <p className="mt-6 max-w-2xl border-l-2 border-[#e1b54f] pl-4 text-sm leading-6 text-[#64756a]">
                  Select an edition below to see its event details and available
                  photographs or video.
                </p>
              </Reveal>
              <Reveal
                direction="right"
                delay={90}
                className="programme-reveal overflow-hidden rounded-[2rem] bg-[#103d2d] p-3"
              >
                <div className="aspect-[1.25] overflow-hidden rounded-[1.4rem]">
                  <img
                    src={riseUpSeries.image}
                    alt={riseUpSeries.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="border-t border-[#e8ede7] px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-20">
          <div className="mx-auto max-w-[1240px]">
            <Reveal
              direction="up"
              className="programme-reveal mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
            >
              <div>
                <p className="text-xs font-black uppercase tracking-[0.17em] text-[#987222]">
                  Conference editions
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-[-0.055em] text-[#123b2b] sm:text-4xl">
                  Three chapters. One shared purpose.
                </h2>
              </div>
              <Link
                to="/programmes#projects"
                className="inline-flex w-fit items-center gap-2 text-sm font-extrabold text-[#0b6749] hover:text-[#987222]"
              >
                Explore all projects <span aria-hidden="true">→</span>
              </Link>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {editions.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>

        <ProgrammeMediaSections programme={riseUpSeries} />
      </main>

      <Footer />
    </div>
  );
}

export function ProgrammeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const programme = programmes.find((item) => item.slug === slug);

  if (!programme) {
    return (
      <div
        className="urni-brand-cursor flex min-h-screen flex-col bg-white text-[#173c2e]"
        style={{ cursor: `url(${cursorIcon}) 8 8, auto` }}
      >
        <Navbar />
        <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center px-5 py-20 sm:px-8 lg:px-12">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#987222]">
            Programme archive
          </p>
          <h1 className="mt-4 text-4xl font-black tracking-[-0.06em] sm:text-6xl">
            This project could not be found.
          </h1>
          <Link
            to="/programmes"
            className="mt-8 inline-flex w-fit items-center gap-2 font-extrabold text-[#0b6749] hover:text-[#987222]"
          >
            <span aria-hidden="true">←</span> Back to all projects
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const facts = [
    { label: "Date", value: programme.date },
    { label: "Time", value: programme.time },
    { label: "Venue", value: programme.venue },
    { label: "Theme", value: programme.theme },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));
  return (
    <div
      className="urni-brand-cursor w-full overflow-x-clip bg-white text-[#173c2e]"
      style={{ cursor: `url(${cursorIcon}) 8 8, auto` }}
    >
      <Navbar />

      <main>
        <section className="px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:px-12">
          <div className="mx-auto max-w-[1240px]">
            <Link
              to="/programmes"
              className="inline-flex items-center gap-2 text-sm font-extrabold text-[#557061] transition hover:text-[#0b6749]"
            >
              <span aria-hidden="true">←</span> All programmes
            </Link>

            <div className="mt-8 grid items-center gap-9 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
              <Reveal direction="left" className="programme-reveal">
                <p className="text-xs font-black uppercase tracking-[0.17em] text-[#987222]">
                  {programme.eyebrow}
                </p>
                <h1 className="mt-4 max-w-3xl text-[clamp(2.8rem,6.2vw,5.6rem)] font-black leading-[0.94] tracking-[-0.07em] text-[#123b2b]">
                  {programme.title}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-7 text-[#5b6d62] sm:text-lg sm:leading-8">
                  {programme.summary}
                </p>
                <span className="mt-6 inline-flex rounded-full bg-[#eff6ed] px-4 py-2 text-xs font-extrabold text-[#17623f]">
                  {programme.category}
                </span>
              </Reveal>

              <Reveal
                direction="right"
                delay={100}
                className="programme-reveal relative overflow-hidden rounded-[2rem] bg-[#f2f6f1] p-3 sm:p-4"
              >
                <div className="aspect-[1.24] overflow-hidden rounded-[1.4rem]">
                  <img
                    src={programme.image}
                    alt={programme.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12">
          <div className="mx-auto grid max-w-[1240px] gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal
              direction="up"
              className="programme-reveal rounded-[1.75rem] bg-[#f2f7f1] p-6 sm:p-8"
            >
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#987222]">
                At a glance
              </p>
              <dl className="mt-5 divide-y divide-[#dbe6dc]">
                {facts.length > 0 ? (
                  facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid gap-1 py-4 sm:grid-cols-[100px_1fr] sm:gap-3"
                    >
                      <dt className="text-xs font-extrabold uppercase tracking-[0.1em] text-[#718074]">
                        {fact.label}
                      </dt>
                      <dd className="m-0 text-sm font-bold leading-6 text-[#1d4935]">
                        {fact.value}
                      </dd>
                    </div>
                  ))
                ) : (
                  <p className="py-4 text-sm leading-6 text-[#5b6d62]">
                    Dates and venue details are not listed in the available
                    project material.
                  </p>
                )}
              </dl>
              {programme.publishedDate && (
                <p className="mt-4 border-t border-[#dbe6dc] pt-4 text-xs font-bold text-[#718074]">
                  {programme.publishedDate}
                </p>
              )}
            </Reveal>

            <Reveal
              direction="up"
              delay={90}
              className="programme-reveal rounded-[1.75rem] bg-[#fbf8ef] p-6 sm:p-8"
            >
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#987222]">
                About the project
              </p>
              <p className="mt-5 text-base leading-7 text-[#43594b] sm:text-lg sm:leading-8">
                {programme.overview}
              </p>
              <ul className="mt-6 space-y-3">
                {programme.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-sm leading-6 text-[#43594b] sm:text-base"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#0b6749]"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>
              {programme.sourceUrl && (
                <a
                  href={programme.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 border-b border-[#0b6749] pb-1 text-sm font-extrabold text-[#0b6749] transition hover:border-[#987222] hover:text-[#987222]"
                >
                  Official programme information <span aria-hidden="true">↗</span>
                </a>
              )}
            </Reveal>
          </div>
        </section>

        <ProgrammeMediaSections programme={programme} />

        <section className="px-5 pb-20 pt-12 sm:px-8 sm:pb-24 sm:pt-16 lg:px-12 lg:pt-20">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-5 rounded-[1.75rem] bg-[#0b6749] p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.16em] text-[#f4ca67]">
                Explore more
              </p>
              <p className="mt-2 text-xl font-extrabold tracking-[-0.035em] sm:text-2xl">
                Discover more work from URNI.
              </p>
            </div>
            <Link
              to="/programmes"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#0b6749] transition hover:bg-[#f4ca67] hover:text-[#173c2e]"
            >
              Browse all projects <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
