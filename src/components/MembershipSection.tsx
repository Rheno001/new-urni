import { useEffect, useState, type FormEvent } from "react";
import {
  fetchDirectoryStates,
  submitMembership,
  type DirectoryState,
  type MembershipPayload,
} from "../services/api";

export function MembershipSection() {
  const [states, setStates] = useState<DirectoryState[]>([]);
  const [statesLoading, setStatesLoading] = useState(true);
  const [form, setForm] = useState<MembershipPayload>({
    name: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    stateId: "",
    guardianName: "",
    guardianEmail: "",
    guardianConsent: false,
    messageOptIn: true,
    newsletterFrequency: "MONTHLY",
  });

  useEffect(() => {
    let active = true;
    fetchDirectoryStates()
      .then((list) => {
        if (!active) return;
        setStates(list);
        if (list.length > 0) {
          setForm((prev) => ({ ...prev, stateId: prev.stateId || list[0].id }));
        }
      })
      .catch(() => {
        if (active) setStates([]);
      })
      .finally(() => {
        if (active) setStatesLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);
    try {
      await submitMembership(form);
      setStatus({
        type: "success",
        message: "Membership application submitted successfully! Welcome to URNI.",
      });
      setForm({
        name: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        stateId: "st_la",
        guardianName: "",
        guardianEmail: "",
        guardianConsent: false,
        messageOptIn: true,
        newsletterFrequency: "MONTHLY",
      });
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Could not submit membership application.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="membership" className="px-5 pb-16 sm:px-6 md:px-8">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[32px] border border-[#dfe9e1] bg-white p-6 shadow-[0_20px_50px_rgba(1,68,33,0.08)] md:p-10">
        <div className="mb-8 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#025836]">
            Become a Member
          </p>
          <h2 className="mt-2 text-3xl font-black tracking-[-0.05em] text-[#0b1511] md:text-4xl">
            Submit Your Membership Application
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[#4b5d58]">
            Join the Unveiling and Rebranding Nigeria Initiative as an official
            member and volunteer across our 36 states.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Ada Obi"
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="ada@example.com"
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              Phone Number *
            </label>
            <input
              type="tel"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="+2348012345678"
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              Date of Birth *
            </label>
            <input
              type="date"
              required
              value={form.dateOfBirth}
              onChange={(e) =>
                setForm({ ...form, dateOfBirth: e.target.value })
              }
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              State *
            </label>
            <select
              required
              value={form.stateId}
              onChange={(e) => setForm({ ...form, stateId: e.target.value })}
              disabled={statesLoading}
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none disabled:opacity-60"
            >
              {statesLoading ? (
                <option value="">Loading states...</option>
              ) : states.length > 0 ? (
                states.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.name} ({st.code})
                  </option>
                ))
              ) : (
                <option value="st_la">Lagos (LA)</option>
              )}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              Newsletter Frequency
            </label>
            <select
              value={form.newsletterFrequency}
              onChange={(e) =>
                setForm({
                  ...form,
                  newsletterFrequency: e.target
                    .value as MembershipPayload["newsletterFrequency"],
                })
              }
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
            >
              <option value="WEEKLY">Weekly</option>
              <option value="MONTHLY">Monthly</option>
              <option value="QUARTERLY">Quarterly</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              Guardian Name (if applicable)
            </label>
            <input
              type="text"
              value={form.guardianName}
              onChange={(e) =>
                setForm({ ...form, guardianName: e.target.value })
              }
              placeholder="Chinedu Obi"
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
              Guardian Email (if applicable)
            </label>
            <input
              type="email"
              value={form.guardianEmail}
              onChange={(e) =>
                setForm({ ...form, guardianEmail: e.target.value })
              }
              placeholder="guardian@example.com"
              className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-6 md:col-span-2">
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#2d4d43]">
              <input
                type="checkbox"
                checked={form.guardianConsent}
                onChange={(e) =>
                  setForm({ ...form, guardianConsent: e.target.checked })
                }
                className="h-4 w-4 accent-[#025836]"
              />
              Guardian Consent Confirmed
            </label>

            <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#2d4d43]">
              <input
                type="checkbox"
                checked={form.messageOptIn}
                onChange={(e) =>
                  setForm({ ...form, messageOptIn: e.target.checked })
                }
                className="h-4 w-4 accent-[#025836]"
              />
              Opt-in to SMS &amp; WhatsApp updates
            </label>
          </div>

          {status && (
            <div
              className={`rounded-2xl p-4 text-sm font-bold md:col-span-2 ${
                status.type === "success"
                  ? "bg-[#e8f6ec] text-[#014421]"
                  : "bg-[#fff5f5] text-[#9b2c2c]"
              }`}
            >
              {status.message}
            </div>
          )}

          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-bounce inline-flex items-center justify-center rounded-full bg-[#025836] px-8 py-3.5 text-base font-black text-white shadow-[0_12px_24px_rgba(2,88,54,0.22)] disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Submit Application →"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
