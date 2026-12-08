import { useState, type FormEvent } from "react";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";
import { Reveal } from "./components/animations/ScrollReveal";
import donateHero from "./assets/donate-hero.webp";

const fieldClassName =
  "mt-2 w-full rounded-xl border border-[#d7e1d8] bg-white px-4 py-3.5 text-sm text-[#173c2e] placeholder:text-[#94a198] transition focus-visible:border-[#0b6749] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0b6749]/10";

export function DonatePage() {
  const [submissionNotice, setSubmissionNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmissionNotice(
      "Your donation details passed browser validation and are ready for payment processing.",
    );
  };

  return (
    <div className="w-full overflow-x-clip bg-white text-[#173c2e]">
      <Navbar
        overlapsHero
        ctaLabel="Membership"
        ctaHref="/membership"
      />

      <main>
        <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-[#102e25] text-white sm:min-h-[calc(100svh+1.125rem)]">
          <img
            src={donateHero}
            alt=""
            aria-hidden="true"
            className="donate-hero-image absolute inset-0 h-full w-full object-cover object-center"
            fetchPriority="high"
          />
          <span
            aria-hidden="true"
            className="donate-orb absolute right-[12%] top-[22%] h-28 w-28 rounded-full border border-[#f4ca67]/25 bg-[#f4ca67]/10 blur-[1px] sm:h-40 sm:w-40"
          />
          <span
            aria-hidden="true"
            className="donate-orb absolute -bottom-20 right-[32%] h-44 w-44 rounded-full border border-white/10 bg-white/[0.04] blur-sm [animation-delay:-4s]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071e17]/95 via-[#071e17]/70 to-[#071e17]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071e17]/55 via-transparent to-[#071e17]/25"
          />
          <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12">
            <Reveal direction="left" duration={800} className="max-w-[760px]">
              <p className="flex items-center gap-3 text-xs font-black uppercase tracking-[0.18em] text-[#f4ca67] sm:text-sm">
                <span className="h-px w-8 bg-[#f4ca67]" aria-hidden="true" />
                Support URNI
              </p>
              <h1 className="mt-5 text-[clamp(3rem,7vw,6.25rem)] font-black leading-[0.94] tracking-[-0.075em] text-white">
                Invest in a
                <span className="block text-[#f4ca67]">positive Nigeria.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg sm:leading-8">
                Your generous support helps URNI champion Nigeria&apos;s
                culture, achievements, people, and potential.
              </p>
              <a
                href="#donation-form"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f4ca67] px-6 py-3.5 text-sm font-extrabold text-[#173c2e] shadow-[0_8px_24px_rgba(0,0,0,0.2)] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Make a donation
                <span aria-hidden="true" className="donate-arrow">↓</span>
              </a>
            </Reveal>
          </div>
        </section>

        <section
          id="donation-form"
          className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
            <Reveal direction="left" className="max-w-md">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-[#987222]">
                Support our vision
              </p>
              <h2 className="mt-3 text-[clamp(2.2rem,4.4vw,3.8rem)] font-black leading-[0.98] tracking-[-0.065em] text-[#123b2b]">
                Help us tell a fuller story of Nigeria.
              </h2>
              <p className="mt-5 text-base leading-7 text-[#64756a]">
                Your contribution supports initiatives that promote stories of
                success, unity, and progress, strengthen national pride, and
                highlight Nigeria&apos;s strengths to the world.
              </p>
              <p className="mt-5 border-l-2 border-[#d6b35a] pl-4 text-sm font-semibold leading-6 text-[#52655a]">
                Thank you for being part of this transformative journey.
              </p>
            </Reveal>

            <Reveal direction="right" delay={100}>
              <form
                aria-label="Donation details"
                onSubmit={handleSubmit}
                className="grid gap-x-5 gap-y-5 rounded-[1.75rem] border border-[#e1e8df] bg-[#f9faf7] p-5 shadow-[0_20px_55px_rgba(16,54,39,0.07)] transition-shadow duration-500 hover:shadow-[0_24px_65px_rgba(16,54,39,0.11)] sm:grid-cols-2 sm:p-8 lg:p-10"
              >
                <label className="block text-sm font-bold text-[#344b3d]">
                  Name <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Enter your full name"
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
                <label className="block text-sm font-bold text-[#344b3d] sm:col-span-2">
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
                  Currency <span className="text-[#a45e35">*</span>
                  <select
                    className={fieldClassName}
                    name="currency"
                    defaultValue="NGN"
                    required
                  >
                    <option value="NGN">₦ - Naira</option>
                    <option value="USD">$ - US Dollar</option>
                    <option value="GBP">£ - Pound Sterling</option>
                    <option value="EUR">€ - Euro</option>
                  </select>
                </label>
                <label className="block text-sm font-bold text-[#344b3d]">
                  Amount <span className="text-[#a45e35">*</span>
                  <input
                    className={fieldClassName}
                    type="number"
                    name="amount"
                    min="1"
                    step="0.01"
                    inputMode="decimal"
                    placeholder="Enter an amount"
                    required
                  />
                </label>
                <label className="block text-sm font-bold text-[#344b3d] sm:col-span-2">
                  Message <span className="font-medium text-[#718074]">(optional)</span>
                  <textarea
                    className={`${fieldClassName} min-h-28 resize-y`}
                    name="message"
                    placeholder="Leave a message of support"
                  />
                </label>

                <div className="flex justify-end border-t border-[#e6ebe4] pt-5 sm:col-span-2">
                  <button
                    type="submit"
                    className="donate-submit inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-[#0b6749] px-6 py-3.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#084f39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b6749]"
                  >
                    <span aria-hidden="true" className="donate-submit-shine" />
                    Donate now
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
      </main>

      <Footer />
    </div>
  );
}
