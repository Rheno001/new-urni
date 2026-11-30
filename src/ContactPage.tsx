import { lazy, Suspense, useState, type FormEvent } from "react";
import { Footer } from "./components/landing/Footer/Footer";
import { Navbar } from "./components/landing/Navbar/Navbar";
import { Reveal } from "./components/animations/ScrollReveal";
import {
  ArrowRightIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from "./components/landing/shared/icons";
import cursorIcon from "./assets/URNI LOGO - ICON.svg";
import type { ContactOfficeLocation } from "./components/landing/ContactLocationsMap";

type OfficeLocation = ContactOfficeLocation & { directionsUrl: string };

const ContactLocationsMap = lazy(async () => {
  const { ContactLocationsMap: Map } = await import(
    "./components/landing/ContactLocationsMap"
  );
  return { default: Map };
});

const officeLocations: OfficeLocation[] = [
  {
    name: "Area 11 · Garki",
    address: "Suite F2 Melita Plaza, Area 11, Garki, Abuja, FCT, Nigeria",
    latitude: 9.0405955,
    longitude: 7.5040407,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Suite%20F2%20Melita%20Plaza%2C%20Area%2011%2C%20Garki%2C%20Abuja",
  },
  {
    name: "Lux Mundi Estate · Lugbe",
    address:
      "Plot 3727, Off Airport Road, Lugbe, Abuja, FCT, Nigeria",
    latitude: 8.9910376,
    longitude: 7.3574905,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Lux%20Mundi%20Estate%2C%20Plot%203727%20Lugbe%2C%20Off%20Airport%20Road%2C%20Abuja",
  },
];

const contactMethods = [
  {
    label: "Phone",
    entries: [
      { value: "08177640051", href: "tel:08177640051" },
      { value: "09155558929", href: "tel:09155558929" },
    ],
    icon: <PhoneIcon className="h-5 w-5" />,
  },
  {
    label: "Email",
    entries: [
      { value: "info@unveilingnigeria.ng", href: "mailto:info@unveilingnigeria.ng" },
      { value: "unveilnigeria@gmail.com", href: "mailto:unveilnigeria@gmail.com" },
    ],
    icon: <MailIcon className="h-5 w-5" />,
  },
  {
    label: "Our offices",
    entries: officeLocations.map(({ address, directionsUrl }) => ({
      value: address,
      href: directionsUrl,
    })),
    icon: <MapPinIcon className="h-5 w-5" />,
  },
];

const navItems = [
  "Home",
  "About Us",
  "What We Do",
  "Gallery",
  "Contact Us",
];

export function ContactPage() {
  const [formNotice, setFormNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const organization = String(formData.get("organization") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      organization ? `Organization: ${organization}` : "",
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n");

    setFormNotice(
      "Your email app should open with this message ready. Please review and send it there.",
    );
    window.location.href = `mailto:info@unveilingnigeria.ng?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div
      className="urni-brand-cursor min-h-screen w-full overflow-x-clip bg-white text-[#173c2e]"
      style={{ cursor: `url(${cursorIcon}) 8 8, auto` }}
    >
      <Navbar items={navItems} overlapsHero />

      <main>
        <section className="relative isolate min-h-[100svh] overflow-hidden bg-[#e8ece8] text-white sm:min-h-[calc(100svh+1.125rem)]">
          <Suspense
            fallback={
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#e8ece8]"
              />
            }
          >
            <ContactLocationsMap offices={officeLocations} />
          </Suspense>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071c14]/70 via-[#071c14]/15 to-[#071c14]/60"
          />

          <div className="pointer-events-none relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-between gap-10 px-5 pb-8 pt-32 sm:min-h-[calc(100svh+1.125rem)] sm:px-8 sm:pb-10 sm:pt-40 lg:px-14">
            <Reveal direction="left" duration={800} className="max-w-2xl">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#f4ca67] sm:text-sm">
                Contact · URNI
              </p>
              <h1 className="mt-4 text-[clamp(2.8rem,7vw,5.75rem)] font-black leading-[0.95] tracking-[-0.065em] drop-shadow-[0_2px_18px_rgba(0,0,0,0.35)]">
                Find us in Abuja.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/90 drop-shadow sm:text-base sm:leading-7">
                Visit either of our offices, or get in touch with the URNI team.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#contact-form"
                  className="pointer-events-auto group inline-flex items-center gap-3 rounded-full bg-[#f4ca67] px-5 py-3 text-sm font-extrabold text-[#173c2e] shadow-lg transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Contact our team
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <a
                  href="tel:08177640051"
                  className="pointer-events-auto rounded-full border border-white/60 bg-[#102e25]/30 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#173c2e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Call 081 7764 0051
                </a>
              </div>
              </Reveal>

            <div
              aria-label="URNI office locations"
              className="grid gap-3 sm:grid-cols-2 sm:gap-4"
            >
              {officeLocations.map((office, index) => (
                <Reveal
                  key={office.name}
                  direction="up"
                  delay={index * 120}
                  className="h-full"
                >
                  <a
                    href={office.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pointer-events-auto group flex h-full items-start gap-3 rounded-2xl border border-white/70 bg-white/95 p-4 text-[#173c2e] shadow-[0_14px_40px_rgba(9,34,24,0.2)] backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4ca67] sm:p-5"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#e8f1e8] text-[#0b6749]">
                      <MapPinIcon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.65rem] font-black uppercase tracking-[0.14em] text-[#987222]">
                        Office 0{index + 1}
                      </span>
                      <span className="mt-1 block text-sm font-extrabold leading-5">
                        {office.name}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-[#64756a] sm:text-sm">
                        {office.address}
                      </span>
                      <span className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#0b6749]">
                        Get directions
                        <span
                          aria-hidden="true"
                          className="transition-transform group-hover:translate-x-1"
                        >
                          ↗
                        </span>
                      </span>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section
          id="contact-form"
          className="scroll-mt-28 px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        >
          <div className="mx-auto grid max-w-[1240px] gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
            <Reveal direction="up" className="programme-reveal">
              <aside className="h-full rounded-[1.75rem] bg-[#f6f8f4] p-6 sm:p-8">
                <p className="text-xs font-black uppercase tracking-[0.16em] text-[#987222]">
                  Get in touch
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-[-0.055em] text-[#123b2b]">
                  We’re just a message away.
                </h2>
                <p className="mt-4 text-sm leading-6 text-[#64756a]">
                  Choose the way that works best for you. We welcome questions,
                  ideas, and opportunities to collaborate.
                </p>

                <div className="mt-8 divide-y divide-[#dfe8df]">
                  {contactMethods.map((method) => (
                    <div
                      key={method.label}
                      className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-[#0b6749] shadow-[0_6px_18px_rgba(16,54,39,0.07)] transition duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_22px_rgba(16,54,39,0.12)]">
                        {method.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[0.68rem] font-black uppercase tracking-[0.12em] text-[#819087]">
                          {method.label}
                        </p>
                        <div className="mt-1 space-y-2">
                          {method.entries.map((entry) =>
                            entry.href ? (
                              <a
                                key={entry.value}
                                href={entry.href}
                                className="block break-words text-sm font-extrabold text-[#234735] transition-colors hover:text-[#0b6749] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b6749]"
                              >
                                {entry.value}
                              </a>
                            ) : (
                              <p
                                key={entry.value}
                                className="m-0 whitespace-pre-line text-sm font-bold leading-6 text-[#43594b]"
                              >
                                {entry.value}
                              </p>
                            ),
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-[#dfe8df] bg-white p-5">
                  <p className="text-sm font-extrabold text-[#234735]">
                    Prefer to write to us?
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#718074]">
                    Complete the form and your email app will prepare the
                    message for you.
                  </p>
                </div>
              </aside>
            </Reveal>

            <Reveal
              direction="up"
              delay={100}
              className="programme-reveal"
            >
              <div className="rounded-[1.75rem] border border-[#e4ebe3] bg-white p-6 shadow-[0_20px_60px_rgba(16,54,39,0.08)] sm:p-9">
                <div className="mb-7 border-b border-[#e8eee7] pb-6">
                  <p className="text-xs font-black uppercase tracking-[0.16em] text-[#987222]">
                    Send a message
                  </p>
                  <h2 className="mt-2 text-2xl font-black tracking-[-0.045em] text-[#123b2b] sm:text-3xl">
                    How can we help?
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-[#64756a]">
                    Fields marked with <span className="text-[#b4533c">*</span>{" "}
                    are required.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block text-sm font-extrabold text-[#284b39]"
                      >
                        Full name <span className="text-[#b4533c">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        maxLength={120}
                        required
                        placeholder="Your name"
                        className="w-full rounded-xl border border-[#dce6dc] bg-[#fbfcfa] px-4 py-3 text-sm text-[#173c2e] outline-none transition placeholder:text-[#9aa69c] focus:border-[#0b6749] focus:bg-white focus:ring-4 focus:ring-[#0b6749]/10"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block text-sm font-extrabold text-[#284b39]"
                      >
                        Email address <span className="text-[#b4533c">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        maxLength={254}
                        required
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#dce6dc] bg-[#fbfcfa] px-4 py-3 text-sm text-[#173c2e] outline-none transition placeholder:text-[#9aa69c] focus:border-[#0b6749] focus:bg-white focus:ring-4 focus:ring-[#0b6749]/10"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-organization"
                        className="mb-2 block text-sm font-extrabold text-[#284b39]"
                      >
                        Organization{" "}
                        <span className="font-medium text-[#89958b]">
                          (optional)
                        </span>
                      </label>
                      <input
                        id="contact-organization"
                        name="organization"
                        type="text"
                        autoComplete="organization"
                        maxLength={160}
                        placeholder="Organization or company"
                        className="w-full rounded-xl border border-[#dce6dc] bg-[#fbfcfa] px-4 py-3 text-sm text-[#173c2e] outline-none transition placeholder:text-[#9aa69c] focus:border-[#0b6749] focus:bg-white focus:ring-4 focus:ring-[#0b6749]/10"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-sm font-extrabold text-[#284b39]"
                      >
                        What is this about?{" "}
                        <span className="text-[#b4533c]">*</span>
                      </label>
                      <select
                        id="contact-subject"
                        name="subject"
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-[#dce6dc] bg-[#fbfcfa] px-4 py-3 text-sm text-[#173c2e] outline-none transition focus:border-[#0b6749] focus:bg-white focus:ring-4 focus:ring-[#0b6749]/10"
                      >
                        <option value="" disabled>
                          Select a topic
                        </option>
                        <option value="General enquiry">General enquiry</option>
                        <option value="Partnership opportunity">
                          Partnership opportunity
                        </option>
                        <option value="Programmes and projects">
                          Programmes and projects
                        </option>
                        <option value="Media and press">Media and press</option>
                        <option value="Volunteering">Volunteering</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-sm font-extrabold text-[#284b39]"
                    >
                      Your message <span className="text-[#b4533c">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      maxLength={5000}
                      rows={6}
                      placeholder="Tell us a little about how we can help..."
                      className="w-full resize-y rounded-xl border border-[#dce6dc] bg-[#fbfcfa] px-4 py-3 text-sm leading-6 text-[#173c2e] outline-none transition placeholder:text-[#9aa69c] focus:border-[#0b6749] focus:bg-white focus:ring-4 focus:ring-[#0b6749]/10"
                    />
                    <p className="mt-2 text-xs leading-5 text-[#849087]">
                      Your default email app will open with your message ready
                      for you to review and send.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 border-t border-[#e8eee7] pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <p
                      role="status"
                      aria-live="polite"
                      className="text-sm leading-5 text-[#0b6749]"
                    >
                      {formNotice}
                    </p>
                    <button
                      type="submit"
                      className="btn-bounce inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#0b6749] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_24px_rgba(11,103,73,0.2)] transition hover:bg-[#084f39] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b6749] sm:w-fit"
                    >
                      Prepare email <ArrowRightIcon className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
