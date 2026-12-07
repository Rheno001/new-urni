import { Link } from "react-router-dom";
import { Reveal } from "./components/animations/ScrollReveal";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";
import patronImage from "./assets/Patron-img.png";

const focusAreas = [
  {
    number: "01",
    title: "Peace",
    description: "A commitment to dialogue, understanding, and lasting progress.",
  },
  {
    number: "02",
    title: "Development",
    description: "Public service shaped by the belief that communities can thrive.",
  },
  {
    number: "03",
    title: "Global cooperation",
    description: "Building stronger connections between Nigeria and the world.",
  },
];

export function PatronPage() {
  return (
    <div className="min-h-screen bg-[#f7f8f4] text-[#19372d]">
      <Navbar />

      <main>
        <section className="px-5 pb-12 pt-6 sm:px-8 lg:px-12 lg:pb-16">
          <div className="mx-auto max-w-[1200px]">
            <Link
              to="/about-us"
              className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#385a49] transition hover:text-[#0a7a5d]"
            >
              <span aria-hidden="true">←</span> About URNI
            </Link>

            <Reveal direction="zoom">
              <div className="relative grid overflow-hidden rounded-[30px] bg-[#102e25] text-white shadow-[0_24px_60px_rgba(16,46,37,0.18)] md:min-h-[530px] md:grid-cols-[1.05fr_0.95fr]">
                <div className="relative z-10 flex flex-col justify-center p-7 sm:p-10 lg:p-14">
                  <p className="font-['Caveat'] text-3xl font-bold text-[#f2c65f] sm:text-4xl">
                    With distinguished support
                  </p>
                  <p className="mt-2 text-sm font-black uppercase tracking-[0.18em] text-white/65">
                    Our patron
                  </p>
                  <h1 className="mt-4 max-w-xl text-[clamp(2.4rem,5vw,4.4rem)] font-black leading-[0.98] tracking-[-0.065em]">
                    Amb. Hassan Ardo Tukur
                    <span className="mt-3 block text-xl tracking-normal text-[#f2c65f]">
                      MFR, OFR
                    </span>
                  </h1>
                  <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
                    A Nigerian diplomat whose career reflects a deep commitment
                    to peace, development, and global cooperation. His work in
                    public service and international relations has championed
                    Nigeria&apos;s ties abroad and the importance of unity.
                  </p>
                  <a
                    href="#biography"
                    className="btn-bounce mt-7 inline-flex w-fit items-center gap-3 rounded-full bg-[#f2bf4b] px-5 py-3 text-sm font-black text-[#173d30]"
                  >
                    Explore his story <span aria-hidden="true">↓</span>
                  </a>
                </div>

                <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] md:min-h-[530px]">
                  <img
                    src={patronImage}
                    alt="Ambassador Hassan Ardo Tukur, URNI patron"
                    className="absolute inset-0 h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102e25]/45 via-transparent to-transparent md:bg-gradient-to-r md:from-[#102e25]/35 md:via-transparent md:to-transparent" />
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-20 -right-16 h-64 w-64 rounded-full border-[32px] border-[#f2bf4b]/35"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="biography"
          className="scroll-mt-28 px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
        >
          <div className="mx-auto grid max-w-[1100px] gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <Reveal direction="right">
              <p className="font-['Caveat'] text-3xl font-bold text-[#bd8610]">
                A life in service
              </p>
              <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.055em] text-[#102e25] sm:text-4xl">
                Diplomacy with a spirit of unity
              </h2>
            </Reveal>
            <Reveal direction="left">
              <p className="text-base leading-8 text-[#52615b] sm:text-lg">
                Ambassador Hassan Ardo Tukur is a Nigerian diplomat whose
                public service reflects a commitment to peace, development,
                and international relations. His work has championed
                Nigeria&apos;s connections abroad and the importance of unity.
              </p>
              <p className="mt-5 text-base leading-8 text-[#52615b] sm:text-lg">
                These ideals align with URNI&apos;s work to project a positive
                image of Nigeria and inspire Nigerians to contribute to the
                country&apos;s development.
              </p>
            </Reveal>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <div className="mx-auto max-w-[1100px]">
            <Reveal>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0a7a5d]">
                    A legacy of engagement
                  </p>
                  <h2 className="mt-3 text-3xl font-black tracking-[-0.055em] text-[#102e25] sm:text-4xl">
                    Values reflected in his work
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-6 text-[#607168]">
                  Principles that connect diplomacy, public service, and
                  Nigeria&apos;s place in the world.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {focusAreas.map((area, index) => (
                <Reveal key={area.number} delay={index * 100}>
                  <article className="h-full rounded-[24px] border border-[#e2e9df] bg-white p-6 shadow-[0_14px_40px_rgba(17,48,34,0.05)] sm:p-7">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f2bf4b]/20 text-sm font-black text-[#91650b]">
                      {area.number}
                    </span>
                    <h3 className="mt-6 text-xl font-black tracking-[-0.04em] text-[#102e25]">
                      {area.title}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-[#607168]">
                      {area.description}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
          <Reveal className="mx-auto max-w-[1100px]">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#102e25] p-7 text-white sm:flex-row sm:items-center sm:p-10">
              <div>
                <p className="font-['Caveat'] text-3xl font-bold text-[#f2c65f]">
                  With gratitude
                </p>
                <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] sm:text-3xl">
                  Proud to have him as our patron
                </h2>
                <p className="mt-3 max-w-2xl leading-7 text-white/70">
                  URNI is honoured by Ambassador Tukur&apos;s distinguished
                  support as we work toward a more united and positively
                  represented Nigeria.
                </p>
              </div>
              <Link
                to="/about-us"
                className="btn-bounce inline-flex shrink-0 items-center gap-3 rounded-full bg-[#f2bf4b] px-5 py-3 text-sm font-black text-[#173d30]"
              >
                About URNI <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
