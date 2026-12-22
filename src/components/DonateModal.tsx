import { useState, type FormEvent } from "react";
import { submitDonation, type DonationResponse } from "../services/api";

interface DonateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DonateModal({ isOpen, onClose }: DonateModalProps) {
  const [donor, setDonor] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState("50000");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<DonationResponse["data"] | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);
    try {
      const res = await submitDonation({
        donor: donor.trim(),
        amount: Number(amount),
        ...(email.trim() ? { email: email.trim() } : {}),
      });
      setReceipt(res.data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not process donation."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setReceipt(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#012015]/60 px-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Make a Donation"
    >
      <div className="w-full max-w-md overflow-hidden rounded-[28px] border border-[#dfe9e1] bg-white p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#025836]">
              Support URNI
            </p>
            <h2 className="mt-1 text-2xl font-black tracking-[-0.04em] text-[#0b1511]">
              Make a Donation
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close donation modal"
            className="rounded-full bg-[#f1ffef] px-3 py-1.5 text-xs font-black uppercase tracking-wider text-[#025836] hover:bg-[#dfe9e1]"
          >
            ✕
          </button>
        </div>

        {receipt ? (
          <div className="mt-6 space-y-4 rounded-2xl border border-[#cfe2d5] bg-[#f4fbf5] p-5">
            <p className="text-sm font-black uppercase tracking-wider text-[#025836]">
              Donation Recorded
            </p>
            <p className="text-base font-bold text-[#0b1511]">
              Thank you, {receipt.donor}!
            </p>
            <div className="space-y-1 text-sm text-[#4b5d58]">
              <p>
                <span className="font-bold">Reference:</span> {receipt.id}
              </p>
              <p>
                <span className="font-bold">Amount:</span> ₦
                {Number(receipt.amount).toLocaleString()}
              </p>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="btn-bounce mt-2 w-full rounded-full bg-[#025836] px-6 py-3 text-sm font-black text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={donor}
                onChange={(e) => setDonor(e.target.value)}
                placeholder="Ada Obi"
                className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
                Email (optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ada@example.com"
                className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-black uppercase tracking-wider text-[#025836]">
                Amount (NGN) *
              </label>
              <input
                type="number"
                min={100}
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="50000"
                className="w-full rounded-2xl border border-[#dfe9e1] bg-[#f9fdf9] px-4 py-3 text-sm font-bold text-[#0b1511] focus:border-[#025836] focus:outline-none"
              />
            </div>

            {error && (
              <div className="rounded-2xl bg-[#fff5f5] p-3 text-sm font-bold text-[#9b2c2c]">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-bounce w-full rounded-full bg-[#025836] px-6 py-3.5 text-sm font-black uppercase tracking-wider text-white disabled:opacity-60"
            >
              {isSubmitting ? "Submitting..." : "Donate Now →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
