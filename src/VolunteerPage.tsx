import { useState, type FormEvent } from "react";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";
import { Reveal } from "./components/animations/ScrollReveal";
import volunteerImage from "./assets/volunteer-hero.webp";
import communityImage from "./assets/About-hero-2.webp";
import outreachImage from "./assets/Visit to WASSSA camp.png";
import mediaImage from "./assets/URNI-press-conference.png";

const opportunities = [
  {
    number: "01",
    title: "Community & advocacy",
    description:
      "Help share positive stories about Nigeria and support meaningful community participation.",
    image: communityImage,
    imageAlt: "Young Nigerians at a URNI community event celebrating Nigeria",
  },
  {
    number: "02",
    title: "Field outreach",
    description:
      "Take part in outreach activities and connect URNI initiatives with the communities they serve.",
    image: outreachImage,
    imageAlt: "URNI volunteers visiting the WASSSA camp",
  },
  {
    number: "03",
    title: "Creative & media",
    description:
      "Use storytelling, photography, design, or communications to celebrate Nigeria and its people.",
    image: mediaImage,
    imageAlt: "URNI team sharing ideas at a press event",
  },
];

const volunteerSkills = [
  "Content/Creative Writing",
  "Web Development",
  "Video Editing",
  "Videography",
  "Photography",
  "Content Creation",
  "Data Analysis",
  "Research & Development",
  "Community Engagement",
  "Graphic Designers",
  "UI/UX Designers",
  "News Reporting",
];

const fieldClassName =
  "mt-2 w-full rounded-xl border border-[#d7e1d8] bg-white px-4 py-3.5 text-sm text-[#173c2e] placeholder:text-[#94a198] transition focus-visible:border-[#0b6749] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0b6749]/10";

export function VolunteerPage() {
  const [submissionNotice, setSubmissionNotice] = useState("");

  const handleApplicationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionNotice(
      "Your details passed browser validation, but no application has been sent yet. Backend submission is still being connected.",
    );
  };

  return (
    <div className="w-full overflow-x-clip bg-white text-[#173c2e]">
<<<<<<< HEAD
      <Navbar overlapsHero ctaLabel="Contact us" ctaHref="/contact" />
=======
      <Navbar overlapsHero ctaLabel="Membership" ctaHref="/membership" />
>>>>>>> fce57cede20078f2320d9d7f0c174f91cd999105

      <main>
        <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#102e25] text-white sm:min-h-[calc(100svh+1.125rem)]">
          <img
            src={volunteerImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center]"
            fetchPriority="high"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071e17]/95 via-[#071e17]/75 to-[#071e17]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071e17]/55 via-transparent to-[#071e17]/25"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12">
            <Reveal direction="left" duration={800} className="max-w-[760px]">
              <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-[#f4ca67] sm:text-sm">
                <span className="h-px w-8 bg-[#f4ca67]" aria-hidden="true" />
                Volunteer with URNI
              </p>
              <h1 className="mt-5 text-[clamp(3rem,7vw,6.25rem)] font-black leading-[0.94] tracking-[-0.075em] text-white">
                Be part of a
                <span className="block text-[#f4ca67]">bigger story.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Help tell a fuller story of Nigeria and support community-led
                work. Share your time, perspective, or skills with the URNI
                volunteer network.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#volunteer-application"
                  className="inline-flex items-center gap-3 rounded-full bg-[#f4ca67] px-6 py-3.5 text-sm font-extrabold text-[#173c2e] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  View the application form
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="mailto:info@unveilingnigeria.ng?subject=Volunteer%20with%20URNI"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/5 px-5 py-3.5 text-sm font-extrabold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Contact our team <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="mt-10 flex flex-wrap gap-2 border-t border-white/20 pt-5">
                {["Community engagement", "Outreach", "Storytelling"].map(
                  (area) => (
                    <span
                      key={area}
                      className="rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white/85 backdrop-blur-sm sm:text-sm"
                    >
                      {area}
                    </span>
                  ),
                )}
              </div>
            </Reveal>
          </div>
        </section>

        <section
          id="volunteer-opportunities"
          className="scroll-mt-24 bg-[#f7f8f3] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
            <Reveal direction="left" className="max-w-md">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#987222]">
                Find your way to contribute
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)] font-black leading-[0.98] tracking-[-0.065em] text-[#123b2b]">
                There’s more than one way to show up.
              </h2>
              <p className="mt-5 text-base leading-7 text-[#64756a]">
                Start with what you care about and what you do well. We’ll be
                glad to hear where you’d like to make a difference.
              </p>
            </Reveal>

            <div className="space-y-3">
              {opportunities.map((opportunity, index) => (
                <Reveal key={opportunity.number} direction="up" delay={index * 80}>
                  <article className="group grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-2 rounded-2xl border border-[#e0e7de] bg-white p-3 shadow-[0_8px_24px_rgba(16,54,39,0.04)] transition duration-300 hover:-translate-y-0.5 hover:border-[#c4d5c8] hover:shadow-[0_16px_34px_rgba(16,54,39,0.09)] sm:grid-cols-[7rem_minmax(0,1fr)_auto] sm:items-center sm:gap-x-5 sm:p-4">
                    <div className="row-span-2 aspect-[4/3] w-[5.5rem] self-center overflow-hidden rounded-xl bg-[#e8ece8] sm:row-span-1 sm:w-28">
                      <img
                        src={opportunity.image}
                        alt={opportunity.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                    <div>
                      <p className="text-[0.65rem] font-black uppercase tracking-[0.14em] text-[#b18a32]">
                        {opportunity.number} · Volunteer pathway
                      </p>
                      <h3 className="mt-1 text-lg font-extrabold tracking-[-0.035em] text-[#173c2e] sm:text-2xl">
                        {opportunity.title}
                      </h3>
                      <p className="mt-1 max-w-xl text-sm leading-6 text-[#68766d] sm:mt-2 sm:text-base">
                        {opportunity.description}
                      </p>
                    </div>
                    <a
                      href={`mailto:info@unveilingnigeria.ng?subject=${encodeURIComponent(`Volunteer: ${opportunity.title}`)}`}
                      aria-label={`Ask about volunteering in ${opportunity.title}`}
                      className="col-start-2 inline-flex w-fit items-center gap-2 pt-1 text-sm font-extrabold text-[#0b6749] transition hover:text-[#987222] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b6749] sm:col-auto sm:ml-4 sm:pt-0"
                    >
                      Ask us
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </a>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="volunteer-application"
          aria-labelledby="volunteer-application-title"
          className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-[1080px]">
            <Reveal
              direction="up"
              className="mx-auto max-w-3xl text-center"
            >
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#987222]">
                Volunteer application
              </p>
              <h2 id="volunteer-application-title" className="mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)] font-black leading-[0.98] tracking-[-0.065em] text-[#123b2b]">
                Tell us a little about yourself.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#64756a] sm:text-base">
                Share your details, interests, and the skills you would like to
                contribute. Fields marked with an asterisk are required.
              </p>
            </Reveal>

            <Reveal direction="up" delay={100}>
              <form
                aria-label="URNI volunteer application"
                onSubmit={handleApplicationSubmit}
                className="mt-10 grid gap-x-6 gap-y-6 rounded-[1.75rem] border border-[#e1e8df] bg-white p-5 shadow-[0_20px_55px_rgba(16,54,39,0.07)] sm:grid-cols-2 sm:p-8 lg:p-10"
              >
                <label className="block text-sm font-bold text-[#344b3d]">
                  First name <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    placeholder="Enter your first name"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Last name <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="lastName"
                    autoComplete="family-name"
                    placeholder="Enter your last name"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Email <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Phone number <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    placeholder="Enter your phone number"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Gender <span className="text-[#a45e35">*</span>
                  <select
                    className={fieldClassName}
                    name="gender"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Choose your gender
                    </option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Age range <span className="text-[#a45e35">*</span>
                  <select
                    className={fieldClassName}
                    name="ageRange"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Choose your age range
                    </option>
                    <option>18–25</option>
                    <option>26–35</option>
                    <option>36–45</option>
                    <option>45+</option>
                  </select>
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Citizenship <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="citizenship"
                    autoComplete="country-name"
                    placeholder="Enter your country"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  State <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="state"
                    autoComplete="address-level1"
                    placeholder="Enter your state"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Local government area <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="lga"
                    placeholder="Enter your local government area"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  City or town <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="cityTown"
                    autoComplete="address-level2"
                    placeholder="Enter your town of residence"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Address <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="address"
                    autoComplete="street-address"
                    placeholder="Enter your residential address"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Occupation <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="occupation"
                    autoComplete="organization-title"
                    placeholder="Enter your current occupation"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d] sm:col-span-2">
                  Why do you want to volunteer with us?{" "}
                  <span className="text-[#a45e35">*</span>
                  <textarea
                    className={`${fieldClassName} min-h-32 resize-y`}
                    name="whyWantToVolunteer"
                    placeholder="Tell us what inspires you to volunteer with URNI"
                    required
                  />
                </label>

                <fieldset className="sm:col-span-2">
                  <legend className="text-sm font-bold text-[#344b3d]">
                    Skills and interests
                    <span className="ml-2 text-xs font-medium text-[#718074]">
                      Select all that apply
                    </span>
                  </legend>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                    {volunteerSkills.map((skill) => (
                      <label
                        key={skill}
                        className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#e3e9e2] bg-[#fbfcfa] px-3 py-2.5 text-sm font-medium text-[#455a4c] transition hover:border-[#9db7a4] hover:bg-[#f3f7f1]"
                      >
                        <input
                          className="h-4 w-4 shrink-0 accent-[#0b6749]"
                          type="checkbox"
                          name="skills"
                          value={skill}
                        />
                        {skill}
                      </label>
                    ))}
                  </div>
                  <label className="mt-4 block text-sm font-bold text-[#344b3d]">
                    Other skills
                    <input
                      className={fieldClassName}
                      type="text"
                      name="otherSkills"
                      placeholder="Add another skill or area of interest"
                    />
                  </label>
                </fieldset>

                <label className="flex items-start gap-3 text-sm leading-6 text-[#52655a] sm:col-span-2">
                  <input
                    className="mt-1 h-4 w-4 shrink-0 accent-[#0b6749]"
                    type="checkbox"
                    name="consent"
                    required
                  />
                  <span>
                    I consent to URNI using the details above to consider my
                    volunteer application.
                  </span>
                </label>

                <div className="flex justify-end border-t border-[#e6ebe4] pt-5 sm:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#0b6749] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#084f39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b6749]"
                  >
                    Submit application
                    <span aria-hidden="true">→</span>
                  </button>
                </div>
                {submissionNotice && (
                  <p
                    className="text-sm leading-6 text-[#8c5a21] sm:col-span-2"
                    role="status"
                    aria-live="polite"
                  >
                    {submissionNotice}
                  </p>
                )}
              </form>
            </Reveal>
          </div>
        </section>

        <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">
          <Reveal
            direction="up"
            className="mx-auto flex max-w-[1240px] flex-col gap-6 rounded-[1.75rem] border border-[#e5e5d7] border-t-4 border-t-[#d6b35a] bg-[#f7f3e8] px-6 py-8 text-[#173c2e] shadow-[0_18px_48px_rgba(16,54,39,0.06)] sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:justify-between lg:px-12"
          >
            <div>
              <p className="text-xs font-black uppercase tracking-[0.17em] text-[#987222]">
                Start a conversation
              </p>
              <h2 className="mt-2 max-w-3xl text-[clamp(1.8rem,3.8vw,3rem)] font-black leading-[1.02] tracking-[-0.055em]">
                Tell us how you’d like to contribute.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#64756a] sm:text-base">
                Share your interests and availability by email. We look forward
                to hearing from you.
              </p>
            </div>
            <a
              href="mailto:info@unveilingnigeria.ng?subject=Volunteer%20with%20URNI"
              className="inline-flex w-fit shrink-0 items-center gap-3 rounded-full bg-[#0b6749] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#084f39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b6749]"
            >
              Email the URNI team
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </section>
      </main>

      <Footer />
    </div>
  );
}
