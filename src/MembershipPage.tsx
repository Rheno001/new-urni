import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Reveal } from "./components/animations/ScrollReveal";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";

type MembershipTier = "senior" | "junior" | "little";

const membershipTiers: {
  id: MembershipTier;
  title: string;
  ageRange: string;
  description: string;
}[] = [
  {
    id: "senior",
    title: "Senior Patron",
    ageRange: "18 years and above",
    description:
      "For adults who want to support URNI's mission and contribute their experience.",
  },
  {
    id: "junior",
    title: "Junior Patron",
    ageRange: "13–17 years",
    description:
      "For young people ready to celebrate Nigeria and take part in positive change.",
  },
  {
    id: "little",
    title: "Little Patron",
    ageRange: "Under 13 years",
    description:
      "For younger supporters applying with a parent or legal guardian.",
  },
];

const fieldClassName =
  "mt-2 w-full rounded-xl border border-[#d7e1d8] bg-white px-4 py-3.5 text-sm text-[#173c2e] placeholder:text-[#94a198] transition focus-visible:border-[#0b6749] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0b6749]/10";

export function MembershipPage() {
  const navigate = useNavigate();
  const [selectedTier, setSelectedTier] = useState<MembershipTier | "">("");
  const [heardAbout, setHeardAbout] = useState("");
  const [submissionNotice, setSubmissionNotice] = useState("");
  const isMinorTier =
    selectedTier === "junior" || selectedTier === "little";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedTier) {
      setSubmissionNotice("Please choose a patron level before continuing.");
      return;
    }

    setSubmissionNotice(
      "Frontend preview only: your application has not been sent or saved. Application review and certificate emails will be connected in a later step.",
    );
  };

  return (
    <div className="w-full overflow-x-clip bg-white text-[#173c2e]">
      <Navbar ctaLabel="Membership" ctaHref="/membership" />

      <main>
        <section className="relative isolate overflow-hidden bg-[#f3f5ef] text-[#173c2e] lg:flex lg:min-h-[calc(100svh-5.375rem)] lg:flex-col">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 right-0 hidden w-[43%] bg-[#e8eee5] lg:block"
          />
          <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-8 px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-10 lg:flex-1 lg:grid-cols-[0.92fr_1.08fr] lg:px-12 lg:py-6">
            <Reveal direction="left" className="relative z-10">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#52655a] transition hover:text-[#0a7a5d]"
              >
                <span aria-hidden="true">←</span> Back
              </button>
              <p className="mt-6 flex items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-[#0a7a5d] sm:text-sm">
                <span className="h-px w-8 bg-[#0a7a5d]" aria-hidden="true" />
                URNI patron circle <span className="text-[#bd8610]">/ 01</span>
              </p>
              <h1 className="mt-4 max-w-[700px] text-[clamp(3rem,5.2vw,4.5rem)] font-black leading-[0.9] tracking-[-0.08em] text-[#102e25]">
                Take your
                <span className="block text-[#0a7a5d]">place in</span>
                <span className="membership-headline-accent block">
                  Nigeria&apos;s story.
                </span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-[#52655a] sm:text-lg sm:leading-8">
                Three generations. One shared future. Choose your patron level
                and tell us how you want to help celebrate and advance Nigeria.
              </p>
              <a
                href="#membership-application"
                className="btn-bounce mt-6 inline-flex items-center gap-3 rounded-full bg-[#102e25] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(16,46,37,0.16)] transition hover:bg-[#0a7a5d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a7a5d]"
              >
                Choose your level <span aria-hidden="true">↓</span>
              </a>
              <p className="mt-3 text-xs font-bold uppercase tracking-[0.12em] text-[#7b887e]">
                Application reviewed before membership is confirmed
              </p>
            </Reveal>

            <Reveal
              direction="zoom"
              delay={120}
              className="relative z-10 mx-auto w-full max-w-[460px]"
            >
              <div
                className="membership-scene relative mx-auto aspect-square w-full max-w-[460px]"
                aria-hidden="true"
              >
                <div className="membership-orbit-spin absolute inset-[7%] rounded-full border border-dashed border-[#0a7a5d]/30">
                  <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e6b83f] shadow-[0_0_0_7px_rgba(230,184,63,0.14)]" />
                  <span className="absolute bottom-[13%] left-[5%] h-2.5 w-2.5 rounded-full bg-[#0a7a5d] shadow-[0_0_0_6px_rgba(10,122,93,0.12)]" />
                </div>
                <div className="absolute inset-[18%] rounded-full border border-[#bd8610]/20" />

                <div className="membership-token-float absolute left-1/2 top-[3%] z-20 -translate-x-1/2 rounded-full border border-white bg-white/90 px-3 py-2 text-[0.58rem] font-black uppercase tracking-[0.1em] text-[#173c2e] shadow-[0_12px_30px_rgba(16,46,37,0.12)]">
                  Senior <span className="text-[#bd8610]">· 18+</span>
                </div>
                <div className="membership-token-float membership-token-float--second absolute right-0 top-[27%] z-20 rounded-full border border-white bg-white/90 px-3 py-2 text-[0.58rem] font-black uppercase tracking-[0.1em] text-[#173c2e] shadow-[0_12px_30px_rgba(16,46,37,0.12)]">
                  Junior <span className="text-[#bd8610]">· 13–17</span>
                </div>
                <div className="membership-token-float membership-token-float--third absolute bottom-[3%] left-1/2 z-20 -translate-x-1/2 rounded-full border border-white bg-white/90 px-3 py-2 text-[0.58rem] font-black uppercase tracking-[0.1em] text-[#173c2e] shadow-[0_12px_30px_rgba(16,46,37,0.12)]">
                  Little <span className="text-[#bd8610]">· Under 13</span>
                </div>

                <div className="membership-passport absolute left-1/2 top-1/2 z-10 flex aspect-[0.76] w-[56%] max-w-[330px] flex-col overflow-hidden rounded-[26px] border border-white/20 bg-[#102e25] p-6 text-white shadow-[0_35px_80px_rgba(16,46,37,0.28)] sm:rounded-[30px] sm:p-8">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(242,191,75,0.2),transparent_35%),linear-gradient(145deg,#173f32,#0b241c)]" />
                  <div className="membership-passport-sheen absolute inset-0" />
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-center justify-between border-b border-white/20 pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f4ca67]">
                          <span className="h-3 w-3 rounded-full border-[3px] border-[#102e25]" />
                        </span>
                        <span className="text-[0.62rem] font-black uppercase leading-tight tracking-[0.13em] text-white/80">
                          URNI
                          <span className="block text-[0.52rem] text-white/55">
                            Patron circle
                          </span>
                        </span>
                      </div>
                      <span className="font-['Caveat'] text-2xl font-bold text-[#f4ca67]">
                        01
                      </span>
                    </div>

                    <div className="mt-auto">
                      <p className="text-[0.62rem] font-black uppercase tracking-[0.2em] text-[#f4ca67]">
                        A shared commitment
                      </p>
                      <p className="mt-3 text-[clamp(1.7rem,3vw,2.4rem)] font-black leading-[0.98] tracking-[-0.06em]">
                        Your place
                        <span className="block text-white/65">in our story.</span>
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between border-t border-white/20 pt-4">
                      <span className="text-[0.58rem] font-bold uppercase leading-5 tracking-[0.16em] text-white/55">
                        Senior · Junior
                        <span className="block">Little Patron</span>
                      </span>
                      <span className="grid h-12 w-12 place-items-center rounded-full border border-[#f4ca67]/60 text-[0.55rem] font-black uppercase tracking-[0.08em] text-[#f4ca67]">
                        URNI
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="relative mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 border-t border-[#193d31]/10 px-5 py-4 text-[0.62rem] font-black uppercase tracking-[0.15em] text-[#718078] sm:px-8 lg:px-12">
            <span>Choose your patron level</span>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-[#193d31]/10 sm:block" />
            <span>Share your story</span>
            <span aria-hidden="true" className="hidden h-px flex-1 bg-[#193d31]/10 sm:block" />
            <span>Await review</span>
          </div>
        </section>

        <section
          id="membership-application"
          className="scroll-mt-24 px-5 py-14 sm:px-8 sm:py-18 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-[1100px]">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#987222]">
                Choose your level
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)] font-black leading-[0.98] tracking-[-0.065em] text-[#123b2b]">
                There&apos;s a place for every generation.
              </h2>
              <p className="mt-4 text-sm leading-6 text-[#64756a] sm:text-base">
                Select one level to continue. Junior and Little Patron
                applications must be completed with a parent or legal
                guardian.
              </p>
            </Reveal>

            <fieldset className="mt-9">
              <legend className="sr-only">Choose a patron level</legend>
              <div className="grid gap-4 md:grid-cols-3">
                {membershipTiers.map((tier, index) => {
                  const isSelected = selectedTier === tier.id;

                  return (
                    <Reveal key={tier.id} delay={index * 100}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => {
                          setSelectedTier(isSelected ? "" : tier.id);
                          setSubmissionNotice("");
                        }}
                        className={`block h-full w-full cursor-pointer rounded-[24px] border p-6 text-left transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a7a5d] sm:p-7 ${
                          isSelected
                            ? "border-[#0a7a5d] bg-[#edf6ef] shadow-[0_16px_40px_rgba(10,122,93,0.12)]"
                            : "border-[#e1e8df] bg-white hover:-translate-y-1 hover:border-[#b7c8b9] hover:shadow-[0_16px_40px_rgba(16,54,39,0.07)]"
                        }`}
                      >
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#f2bf4b]/20 text-lg font-black text-[#91650b]">
                          {index + 1}
                        </span>
                        <h3 className="mt-5 text-xl font-black tracking-[-0.04em] text-[#102e25]">
                          {tier.title}
                        </h3>
                        <p className="mt-1 text-xs font-black uppercase tracking-[0.12em] text-[#0a7a5d]">
                          {tier.ageRange}
                        </p>
                        <p className="mt-4 text-sm leading-6 text-[#607168]">
                          {tier.description}
                        </p>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#0a7a5d]">
                          {isSelected ? "Selected" : "Choose this level"}
                          <span aria-hidden="true">
                            {isSelected ? "✓" : "→"}
                          </span>
                        </span>
                      </button>
                    </Reveal>
                  );
                })}
              </div>
            </fieldset>

            <Reveal direction="up" delay={100}>
              <form
                id="membership-application-form"
                aria-label="URNI membership application"
                onSubmit={handleSubmit}
                className="mt-10 grid gap-x-6 gap-y-6 rounded-[1.75rem] border border-[#e1e8df] bg-[#f9faf7] p-5 shadow-[0_20px_55px_rgba(16,54,39,0.07)] sm:grid-cols-2 sm:p-8 lg:p-10"
              >
                <input
                  type="hidden"
                  name="membershipTier"
                  value={selectedTier}
                />
                <div className="sm:col-span-2">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-[#987222]">
                    Membership application
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-[-0.05em] text-[#123b2b] sm:text-3xl">
                    Tell us about yourself.
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-[#64756a]">
                    Applications will be reviewed by URNI. If approved, you
                    will receive a membership certificate by email. The
                    submission and review workflow is not connected yet.
                  </p>
                </div>

                <label className="block text-sm font-bold text-[#344b3d]">
                  Applicant&apos;s full name{" "}
                  <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="applicantName"
                    autoComplete="name"
                    placeholder="Enter your full name"
                    required
                  />
                </label>

                <label className="block text-sm font-bold text-[#344b3d]">
                  City or town
                  <input
                    className={fieldClassName}
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    placeholder="Where do you live?"
                  />
                </label>

                {selectedTier === "senior" && (
                  <>
                    <label className="block text-sm font-bold text-[#344b3d]">
                      Email address{" "}
                      <span className="text-[#a45e35">*</span>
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
                      Phone number{" "}
                      <span className="text-[#a45e35">*</span>
                      <input
                        className={fieldClassName}
                        type="tel"
                        name="phone"
                        autoComplete="tel"
                        placeholder="Enter your phone number"
                        required
                      />
                    </label>
                  </>
                )}

                {isMinorTier && (
                  <>
                    <div className="sm:col-span-2 rounded-2xl border border-[#ecd9a8] bg-[#fffaf0] p-4 text-sm leading-6 text-[#66552c]">
                      A parent or legal guardian must complete this part of the
                      application and provide their contact details and
                      consent.
                    </div>
                    <label className="block text-sm font-bold text-[#344b3d]">
                      Parent or guardian&apos;s full name{" "}
                      <span className="text-[#a45e35">*</span>
                      <input
                        className={fieldClassName}
                        type="text"
                        name="guardianName"
                        autoComplete="name"
                        placeholder="Enter the parent or guardian's name"
                        required
                      />
                    </label>
                    <label className="block text-sm font-bold text-[#344b3d]">
                      Relationship to applicant{" "}
                      <span className="text-[#a45e35">*</span>
                      <input
                        className={fieldClassName}
                        type="text"
                        name="guardianRelationship"
                        placeholder="For example, parent or legal guardian"
                        required
                      />
                    </label>
                    <label className="block text-sm font-bold text-[#344b3d]">
                      Parent or guardian&apos;s email{" "}
                      <span className="text-[#a45e35">*</span>
                      <input
                        className={fieldClassName}
                        type="email"
                        name="guardianEmail"
                        autoComplete="email"
                        placeholder="Enter an email address"
                        required
                      />
                    </label>
                    <label className="block text-sm font-bold text-[#344b3d]">
                      Parent or guardian&apos;s phone{" "}
                      <span className="text-[#a45e35">*</span>
                      <input
                        className={fieldClassName}
                        type="tel"
                        name="guardianPhone"
                        autoComplete="tel"
                        placeholder="Enter a phone number"
                        required
                      />
                    </label>
                  </>
                )}

                <label className="block text-sm font-bold text-[#344b3d] sm:col-span-2">
                  Tell us a little about yourself{" "}
                  <span className="text-[#a45e35">*</span>
                  <textarea
                    className={fieldClassName}
                    name="aboutApplicant"
                    rows={4}
                    placeholder={
                      isMinorTier
                        ? "A parent or guardian can tell us about the applicant's interests."
                        : "Share your interests, background, or what matters to you."
                    }
                    required
                  />
                </label>

                <label className="block text-sm font-bold text-[#344b3d] sm:col-span-2">
                  Why would you like to become a URNI patron?{" "}
                  <span className="text-[#a45e35">*</span>
                  <textarea
                    className={fieldClassName}
                    name="motivation"
                    rows={4}
                    placeholder="Tell us what inspires you to join."
                    required
                  />
                </label>

                <label className="block text-sm font-bold text-[#344b3d]">
                  How did you hear about URNI?{" "}
                  <span className="text-[#a45e35">*</span>
                  <select
                    className={fieldClassName}
                    name="heardAbout"
                    value={heardAbout}
                    onChange={(event) => {
                      setHeardAbout(event.currentTarget.value);
                      setSubmissionNotice("");
                    }}
                    required
                  >
                    <option value="" disabled>
                      Choose an option
                    </option>
                    <option value="social-media">Social media</option>
                    <option value="family-friend">Family or friend</option>
                    <option value="urni-event">A URNI event</option>
                    <option value="website">URNI website</option>
                    <option value="news-media">News or media</option>
                    <option value="other">Other</option>
                  </select>
                </label>

                {heardAbout === "other" && (
                  <label className="block text-sm font-bold text-[#344b3d]">
                    Please tell us where you heard about URNI{" "}
                    <span className="text-[#a45e35">*</span>
                    <input
                      className={fieldClassName}
                      type="text"
                      name="heardAboutOther"
                      placeholder="Share the source"
                      required
                    />
                  </label>
                )}

                <label className="flex items-start gap-3 text-sm leading-6 text-[#52655a] sm:col-span-2">
                  <input
                    className="mt-1 h-4 w-4 shrink-0 accent-[#0a7a5d]"
                    type="checkbox"
                    name="consent"
                    required
                  />
                  <span>
                    {isMinorTier
                      ? "I am the applicant's parent or legal guardian, and I consent to this application and to URNI contacting me about it."
                      : "I confirm that the information is accurate and agree to be contacted by URNI about this application."}{" "}
                    <span className="text-[#a45e35">*</span>
                  </span>
                </label>

                {submissionNotice && (
                  <p
                    className="rounded-xl border border-[#ecd9a8] bg-[#fffaf0] px-4 py-3 text-sm leading-6 text-[#66552c] sm:col-span-2"
                    role="status"
                    aria-live="polite"
                  >
                    {submissionNotice}
                  </p>
                )}

                <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xl text-xs leading-5 text-[#78867d]">
                    This frontend preview does not send or store your
                    information. Please wait until applications are enabled
                    before entering real personal details.
                  </p>
                  <button
                    className="btn-bounce inline-flex shrink-0 items-center gap-3 rounded-full bg-[#f2bf4b] px-6 py-3.5 text-sm font-black text-[#173d30] transition hover:bg-[#e9b33a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a7a5d]"
                    type="submit"
                  >
                    Submit application <span aria-hidden="true">→</span>
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
