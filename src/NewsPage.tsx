import { useState } from "react"
import { Link } from "react-router-dom"
import { Footer } from "./components/landing/Footer/Footer"
import { Navbar } from "./components/landing/Navbar/Navbar"
import { Reveal } from "./components/animations/ScrollReveal"
import pressConferenceImage from "./assets/news3.png"
import { newsArticles } from "./newsArticles"

const navItems = [
  "Home",
  "About Us",
  "What We Do",
  "Article",
  "Gallery",
  "Contact Us",
]

const orderedArticles = [...newsArticles].sort(
  (first, second) => Date.parse(second.date) - Date.parse(first.date),
)

export function NewsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase()
  const matchingArticles = orderedArticles.filter((article) =>
    `${article.title} ${article.date}`.toLocaleLowerCase().includes(normalizedQuery),
  )
  const featuredArticle = matchingArticles[0]
  const otherArticles = matchingArticles.slice(1)

  return (
    <div className="min-h-screen bg-[#f7f8f4]">
      <Navbar items={navItems} overlapsHero />
      <main>
        <section className="relative isolate overflow-hidden bg-[#042d22] text-white lg:flex lg:h-[calc(100svh_+_18px)] lg:min-h-0 lg:flex-col">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
              backgroundSize: "42px 42px",
            }}
          />
          <div aria-hidden="true" className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#0a7a5d]/35 blur-3xl" />
          <div aria-hidden="true" className="absolute -right-36 -top-32 h-96 w-96 rounded-full bg-[#eabf35]/15 blur-3xl" />

          <div className="relative mx-auto grid min-h-[650px] max-w-[1440px] items-center gap-12 px-5 pb-16 pt-24 sm:px-8 sm:pb-20 sm:pt-28 lg:h-[calc(100svh_-_30px)] lg:min-h-0 lg:flex-none lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:pb-2 lg:pt-32">
            <Reveal direction="left" className="relative z-10 max-w-2xl py-6 lg:py-0">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#f0b620] shadow-[0_0_14px_rgba(240,182,32,0.9)]" />
                <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-white/85">
                  URNI newsroom
                </span>
              </div>
              <h1 className="mt-5 text-[clamp(3.2rem,6vw,5.2rem)] font-black leading-[0.91] tracking-[-0.075em] text-white lg:mt-3 lg:text-[clamp(2.75rem,4.6vw,4.1rem)]">
                Nigeria is{" "}
                <span className="text-[#f0b620]">more than</span>
                <br />
                a headline.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/75 sm:text-xl lg:mt-3 lg:text-lg lg:leading-7">
                Real people. Bold ideas. A country constantly becoming. Explore
                the stories, announcements, and moments shaping Nigeria&apos;s
                future.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-4 lg:mt-4">
                <a
                  href="#stories"
                  className="btn-bounce group inline-flex items-center gap-3 rounded-full bg-[#f0b620] px-6 py-3.5 text-sm font-black text-[#123c2d] shadow-[0_12px_30px_rgba(240,182,32,0.22)] transition hover:bg-[#ffce50]"
                >
                  Explore the stories
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
                <Link
                  to="/about-us"
                  className="inline-flex items-center gap-2 rounded-full px-3 py-3 text-sm font-extrabold text-white/85 transition hover:text-[#f0b620]"
                >
                  Discover URNI <span aria-hidden="true">↗</span>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-4 border-t border-white/15 pt-5 text-xs font-bold uppercase tracking-[0.16em] text-white/55 lg:mt-4 lg:pt-3">
                <span>News</span>
                <span className="h-1 w-1 rounded-full bg-[#f0b620]" />
                <span>People</span>
                <span className="h-1 w-1 rounded-full bg-[#f0b620]" />
                <span>Progress</span>
              </div>
            </Reveal>

            <Reveal direction="right" delay={120} className="relative mx-auto w-full max-w-[650px] lg:justify-self-end">
              <div aria-hidden="true" className="absolute -right-5 -top-5 h-28 w-28 rounded-tr-[34px] border-r-2 border-t-2 border-[#f0b620]/80 sm:-right-7 sm:-top-7 sm:h-36 sm:w-36" />
              <figure className="group relative aspect-[1.12/1] overflow-hidden rounded-[30px] border border-white/15 bg-[#0d4937] shadow-[0_32px_90px_rgba(0,0,0,0.35)] sm:aspect-[1.25/1] lg:aspect-[1.6/1]">
                <img
                  src={pressConferenceImage}
                  alt="URNI representatives speaking with the press"
                  className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#041e17]/90 via-[#041e17]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 sm:p-7">
                  <figcaption className="max-w-sm">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#f0b620]">
                      The voices behind the story
                    </span>
                    <p className="mt-2 text-xl font-black leading-tight tracking-[-0.03em] text-white sm:text-2xl">
                      A nation seen through its people.
                    </p>
                  </figcaption>
                  <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/40 text-xl text-white backdrop-blur-sm sm:flex" aria-hidden="true">
                    ↗
                  </span>
                </div>
              </figure>
              <div aria-hidden="true" className="absolute -bottom-5 -left-5 -z-10 h-24 w-24 rounded-full border border-[#f0b620]/45 sm:-bottom-7 sm:-left-7 sm:h-32 sm:w-32" />
            </Reveal>
          </div>

          <div className="relative shrink-0 border-t border-white/10 bg-black/10">
            <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white/55 sm:px-8 lg:px-12">
              <span>Unveiling &amp; Rebranding Nigeria Initiative</span>
              <span className="text-[#f0b620]">Our stories. Our Nigeria.</span>
            </div>
          </div>
        </section>

        <section id="stories" className="scroll-mt-28 px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-[1280px]">
            <Reveal direction="up" className="mb-9 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.22em] text-[#0a7a5d]">
                  The newsroom
                </p>
                <h2 className="mt-3 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-0.065em] text-[#0c1914] sm:text-5xl">
                  Stories worth
                  <span className="text-[#0a7a5d]"> knowing.</span>
                </h2>
              </div>
              <div className="w-full max-w-md">
                <label htmlFor="news-search" className="sr-only">
                  Search news stories
                </label>
                <div className="flex items-center gap-3 rounded-full border border-[#dce5dc] bg-white px-5 py-3.5 shadow-[0_8px_24px_rgba(17,48,34,0.05)] transition focus-within:border-[#0a7a5d] focus-within:ring-4 focus-within:ring-[#0a7a5d]/10">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-5 w-5 shrink-0 text-[#0a7a5d]"
                  >
                    <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                    <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  <input
                    id="news-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search stories or dates"
                    className="min-w-0 flex-1 bg-transparent text-sm font-semibold text-[#132019] outline-none placeholder:font-medium placeholder:text-[#89968e]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="rounded-full px-2 py-1 text-xs font-extrabold text-[#0a684d] transition hover:bg-[#eff6f0]"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <p aria-live="polite" className="mt-2 pr-4 text-right text-xs font-semibold text-[#738078]">
                  {matchingArticles.length}{" "}
                  {matchingArticles.length === 1 ? "story" : "stories"} found
                </p>
              </div>
            </Reveal>

            {featuredArticle ? (
              <>
                <Reveal direction="up" className="group grid overflow-hidden rounded-[30px] bg-white shadow-[0_24px_70px_rgba(17,48,34,0.09)] lg:min-h-[470px] lg:grid-cols-[1.08fr_0.92fr]">
                  <Link
                    to={`/news/${featuredArticle.slug}`}
                    aria-label={`Read: ${featuredArticle.title}`}
                    className="relative block min-h-[280px] overflow-hidden bg-[#dfe9e1] sm:min-h-[380px] lg:min-h-full"
                  >
                    <img
                      src={featuredArticle.image}
                      alt=""
                      className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#031f17]/65 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#031f17]/45 px-4 py-2 text-[0.68rem] font-black uppercase tracking-[0.16em] text-white backdrop-blur-md sm:left-7 sm:top-7">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f0b620]" />
                      Featured story
                    </span>
                    <span className="absolute bottom-5 left-5 text-xs font-extrabold uppercase tracking-[0.16em] text-white/80 sm:bottom-7 sm:left-7">
                      {featuredArticle.date}
                    </span>
                  </Link>
                  <div className="relative flex flex-col justify-center overflow-hidden p-7 sm:p-10 lg:p-12">
                    <span aria-hidden="true" className="pointer-events-none absolute -right-5 -top-12 text-[13rem] font-black leading-none tracking-[-0.1em] text-[#f2f6f1]">
                      01
                    </span>
                    <div className="relative">
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0a7a5d]">
                        URNI announcement
                      </p>
                      <h3 className="mt-5 text-3xl font-black leading-[1.08] tracking-[-0.055em] text-[#0c1914] sm:text-4xl">
                        {featuredArticle.title}
                      </h3>
                      <p className="mt-5 text-sm font-semibold text-[#738078]">
                        {Number(featuredArticle.views).toLocaleString()} reads
                      </p>
                      <Link
                        to={`/news/${featuredArticle.slug}`}
                        className="btn-bounce mt-8 inline-flex w-fit items-center gap-3 rounded-full bg-[#0a7a5d] px-6 py-3.5 text-sm font-black text-white shadow-[0_12px_25px_rgba(10,122,93,0.2)] transition hover:bg-[#075d46]"
                      >
                        Read the full story
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  </div>
                </Reveal>

                {otherArticles.length > 0 && (
                  <>
                    <div className="mb-7 mt-16 flex items-end justify-between gap-5 sm:mb-9 sm:mt-20">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0a7a5d]">
                          More from the newsroom
                        </p>
                        <h2 className="mt-2 text-2xl font-black tracking-[-0.05em] text-[#0c1914] sm:text-3xl">
                          The latest stories
                        </h2>
                      </div>
                      <span className="pb-1 text-xs font-extrabold uppercase tracking-[0.14em] text-[#738078]">
                        {String(matchingArticles.length).padStart(2, "0")}{" "}
                        {matchingArticles.length === 1 ? "story" : "stories"}
                      </span>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                      {otherArticles.map((article, index) => (
                        <Reveal key={article.title} direction="up" delay={index * 70} className="h-full">
                          <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#e5e9e3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#0a7a5d]/35 hover:shadow-[0_24px_55px_rgba(17,48,34,0.11)]">
                            <Link
                              to={`/news/${article.slug}`}
                              aria-label={`Read: ${article.title}`}
                              className="relative block aspect-[1.55/1] overflow-hidden bg-[#e6ece7]"
                            >
                              <img
                                src={article.image}
                                alt=""
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                loading="lazy"
                                decoding="async"
                              />
                              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.65rem] font-black uppercase tracking-[0.14em] text-[#0a684d] shadow-sm backdrop-blur">
                                URNI news
                              </span>
                            </Link>
                            <div className="flex flex-1 flex-col p-5 sm:p-6">
                              <div className="flex items-center justify-between gap-3 text-[0.68rem] font-extrabold uppercase tracking-[0.12em] text-[#78867e]">
                                <time>{article.date}</time>
                                <span>{Number(article.views).toLocaleString()} reads</span>
                              </div>
                              <h3 className="mt-4 line-clamp-3 text-xl font-black leading-[1.22] tracking-[-0.04em] text-[#132019] transition-colors group-hover:text-[#0a7a5d]">
                                {article.title}
                              </h3>
                              <Link
                                to={`/news/${article.slug}`}
                                className="mt-6 inline-flex w-fit items-center gap-2 border-b border-[#a7c7b5] pb-1 text-xs font-black uppercase tracking-[0.12em] text-[#0a684d] transition-all hover:gap-3 hover:border-[#0a684d]"
                              >
                                Read story <span aria-hidden="true">→</span>
                              </Link>
                            </div>
                          </article>
                        </Reveal>
                      ))}
                    </div>
                  </>
                )}
              </>
            ) : (
              <div className="rounded-[30px] border border-dashed border-[#cbd9ce] bg-white px-6 py-16 text-center">
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0a7a5d]">
                  No matching stories
                </p>
                <h3 className="mt-3 text-2xl font-black tracking-[-0.04em] text-[#132019]">
                  Try another search
                </h3>
                <p className="mt-2 text-sm text-[#738078]">
                  Search by a story title or publication date.
                </p>
              </div>
            )}
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 sm:pb-24">
          <Reveal direction="up" className="mx-auto flex max-w-[1280px] flex-col gap-7 overflow-hidden rounded-[30px] bg-[#063b2c] px-7 py-9 text-white sm:px-10 sm:py-11 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f0b620]">
                Be part of the story
              </p>
              <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight tracking-[-0.05em] sm:text-4xl">
                A brighter Nigeria is a story we build together.
              </h2>
            </div>
            <Link
              to="/about-us"
              className="btn-bounce inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-black text-[#075d46] transition hover:bg-[#f0b620]"
            >
              Get to know URNI <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </div>
  )
}
