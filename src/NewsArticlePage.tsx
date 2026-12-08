import { Link, useParams } from "react-router-dom"
import { Footer } from "./components/landing/Footer/Footer"
import { Navbar } from "./components/landing/Navbar/Navbar"
import { Reveal } from "./components/animations/ScrollReveal"
import eagleImage from "./assets/URNI-eagle.png"
import { newsArticles } from "./newsArticles"

const navItems = [
  "Home",
  "About Us",
  "What We Do",
  "Article",
  "Gallery",
  "Contact Us",
]

export function NewsArticlePage() {
  const { slug } = useParams()
  const article = newsArticles.find((item) => item.slug === slug)

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col bg-[#f7f8f4]">
        <Navbar items={navItems} />
        <main className="flex flex-1 items-center justify-center px-5 py-20">
          <div className="max-w-xl text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0a7a5d]">
              Story not found
            </p>
            <h1 className="mt-4 text-4xl font-black tracking-[-0.06em] text-[#102019]">
              We couldn&apos;t find that article.
            </h1>
            <p className="mt-4 text-base leading-7 text-[#607168]">
              It may have moved, or the link may be incorrect.
            </p>
            <Link
              to="/news"
              className="mt-7 inline-flex rounded-full bg-[#0a7a5d] px-6 py-3 text-sm font-black text-white transition hover:bg-[#075d46]"
            >
              Return to articles
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  const relatedArticles = newsArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3)

  return (
    <div className="min-h-screen bg-[#f7f8f4]">
      <Navbar items={navItems} overlapsHero />
      <main>
        <section className="relative isolate overflow-hidden bg-[linear-gradient(180deg,rgba(1,38,30,0.98),rgba(1,30,23,0.98))] px-5 pb-32 pt-28 text-white sm:px-8 sm:pb-36 sm:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 opacity-95"
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(1, 30, 23, 0.9) 0%, rgba(1, 30, 23, 0.72) 38%, rgba(1, 30, 23, 0.3) 100%), url(${eagleImage})`,
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
              backgroundSize: "contain",
            }}
          />
          <div className="relative z-10 mx-auto max-w-[1120px]">
            <Link
              to="/news"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-extrabold text-white transition hover:border-[#f0b620] hover:text-[#f0b620]"
            >
              <span aria-hidden="true">←</span> Back
            </Link>
            <Reveal direction="up">
              <div className="mt-9 flex flex-wrap items-center gap-3 text-[0.68rem] font-black uppercase tracking-[0.18em]">
                <span className="rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-2 text-white/85">
                  URNI newsroom
                </span>
                <span className="h-1 w-1 rounded-full bg-[#f0b620]" />
                <span className="text-[#f0b620]">{article.category}</span>
              </div>
              <h1 className="mt-6 max-w-5xl text-[clamp(2.35rem,5.4vw,4.6rem)] font-black leading-[1.03] tracking-[-0.065em]">
                {article.title}
              </h1>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs font-extrabold uppercase tracking-[0.12em] text-white/65">
                <time>{article.date}</time>
                <span className="h-1 w-1 rounded-full bg-[#f0b620]" />
                <span>{Number(article.views).toLocaleString()} reads</span>
                <span className="h-1 w-1 rounded-full bg-[#f0b620]" />
                <span>URNI report</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="-mt-20 px-5 sm:px-8">
          <Reveal
            direction="up"
            className="mx-auto max-w-[1280px] overflow-hidden rounded-[26px] border border-white/70 bg-[#dfe9e1] shadow-[0_30px_90px_rgba(17,48,34,0.2)] sm:rounded-[34px]"
          >
            <figure>
              <img
                src={article.image}
                alt={article.title}
                className="max-h-[650px] min-h-[260px] w-full object-cover sm:min-h-[380px]"
                fetchPriority="high"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-white px-5 py-4 text-xs font-extrabold uppercase tracking-[0.13em] text-[#607168] sm:px-7">
                <span>From the URNI newsroom</span>
                <span className="text-[#0a684d]">{article.category}</span>
              </figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="px-5 pb-16 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
          <div className="mx-auto grid max-w-[1120px] gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <Reveal direction="up">
              <article>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0a7a5d]">
                  The report
                </p>
                <p className="mt-5 border-l-[3px] border-[#f0b620] pl-5 text-xl font-extrabold leading-9 text-[#203c30] sm:text-[1.55rem] sm:leading-10">
                  {article.summary}
                </p>
                <div className="mt-9 space-y-9">
                  {article.sections.map((section) => (
                    <section key={section.heading}>
                      <h2 className="text-xl font-black tracking-[-0.035em] text-[#17392c] sm:text-2xl">
                        {section.heading}
                      </h2>
                      <div className="mt-4 space-y-5">
                        {section.paragraphs.map((paragraph) => (
                          <p
                            key={paragraph}
                            className="text-base leading-8 text-[#53665b] sm:text-[1.05rem]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </article>
            </Reveal>

            <Reveal direction="up" delay={100}>
              <aside className="h-fit rounded-[26px] border border-[#e1e9e1] bg-white p-6 shadow-[0_16px_45px_rgba(17,48,34,0.06)] lg:sticky lg:top-28">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#0a7a5d]">
                  At a glance
                </p>
                <ul className="mt-5 space-y-4">
                  {article.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm font-semibold leading-6 text-[#43584b]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#eabf35]" />
                      {highlight}
                    </li>
                  ))}
                </ul>
                <dl className="mt-6 space-y-4 border-t border-[#e6ece7] pt-5">
                  <div>
                    <dt className="text-[0.65rem] font-black uppercase tracking-[0.15em] text-[#89968e]">
                      Published
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#19352f]">
                      {article.date}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[0.65rem] font-black uppercase tracking-[0.15em] text-[#89968e]">
                      Publisher
                    </dt>
                    <dd className="mt-1 text-sm font-extrabold text-[#19352f]">
                      URNI Newsroom
                    </dd>
                  </div>
                </dl>
                <Link
                  to="/news"
                  className="mt-6 inline-flex items-center gap-2 border-t border-[#e6ece7] pt-5 text-sm font-extrabold text-[#0a684d] transition hover:gap-3"
                >
                  Browse all articles <span aria-hidden="true">→</span>
                </Link>
              </aside>
            </Reveal>
          </div>
        </section>

        <section className="border-t border-[#e4e9e2] bg-white px-5 py-14 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-[1120px]">
            <Reveal
              direction="up"
              className="mb-8 flex items-end justify-between gap-4"
            >
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0a7a5d]">
                  Keep reading
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-[-0.05em] text-[#102019]">
                  More from URNI
                </h2>
              </div>
              <Link
                to="/news"
                className="hidden text-sm font-extrabold text-[#0a684d] transition hover:text-[#987222] sm:inline"
              >
                View all articles <span aria-hidden="true">→</span>
              </Link>
            </Reveal>

            <div className="grid gap-5 md:grid-cols-3">
              {relatedArticles.map((item, index) => (
                <Reveal key={item.slug} direction="up" delay={index * 70}>
                  <article className="group h-full overflow-hidden rounded-[22px] border border-[#e5e9e3] bg-[#fbfcfa] transition hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(17,48,34,0.1)]">
                    <Link
                      to={`/news/${item.slug}`}
                      className="block aspect-[1.6/1] overflow-hidden bg-[#e6ece7]"
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="p-5">
                      <time className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#78867e]">
                        {item.date}
                      </time>
                      <h3 className="mt-3 line-clamp-3 text-lg font-black leading-6 tracking-[-0.03em] text-[#132019] transition-colors group-hover:text-[#0a7a5d]">
                        {item.title}
                      </h3>
                      <Link
                        to={`/news/${item.slug}`}
                        className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.12em] text-[#0a684d]"
                      >
                        Read article <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
