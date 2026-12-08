import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { searchAll, type SearchResponse } from "../services/api";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SearchResponse["data"] | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults(null);
      setError(null);
      return;
    }

    const timer = window.setTimeout(async () => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await searchAll(trimmed);
        setResults(res.data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to reach search API"
        );
        setResults({ articles: [], states: [], events: [] });
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => window.clearTimeout(timer);
  }, [query, isOpen]);

  if (!isOpen) return null;

  const hasResults =
    results &&
    (results.articles.length > 0 ||
      results.states.length > 0 ||
      results.events.length > 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#012015]/60 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Search URNI"
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-[28px] border border-[#dfe9e1] bg-white shadow-[0_24px_60px_rgba(1,68,33,0.28)]">
        <div className="flex items-center gap-3 border-b border-[#e8f0ea] px-5 py-4">
          <span className="text-lg text-[#025836]" aria-hidden="true">
            🔍
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, states (e.g. Lagos), or events..."
            autoFocus
            className="w-full bg-transparent text-base font-bold text-[#0b1511] placeholder:text-[#7c908a] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-[#f1ffef] px-3 py-1 text-xs font-black uppercase tracking-wider text-[#025836] hover:bg-[#dfe9e1]"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-5">
          {!query.trim() && (
            <div className="rounded-2xl border border-dashed border-[#cfe2d5] bg-[#f8fdf9] p-6 text-center">
              <p className="text-sm font-black uppercase tracking-[0.16em] text-[#025836]">
                Quick Search
              </p>
              <p className="mt-2 text-sm text-[#50625e]">
                Type a keyword like <span className="font-bold">lagos</span> to
                search across articles, Nigerian states, and upcoming events.
              </p>
            </div>
          )}

          {isLoading && (
            <div className="space-y-4">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-16 animate-pulse rounded-2xl bg-[#eef7f0]"
                />
              ))}
            </div>
          )}

          {!isLoading && error && (
            <div className="mb-4 rounded-2xl border border-[#f5d0d0] bg-[#fff5f5] p-4 text-sm font-bold text-[#9b2c2c]">
              {error} — showing empty state.
            </div>
          )}

          {!isLoading && query.trim() && results && !hasResults && (
            <div className="rounded-2xl border border-dashed border-[#cfe2d5] bg-[#f8fdf9] p-8 text-center">
              <p className="text-base font-black text-[#0b1511]">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1 text-sm text-[#50625e]">
                Try another keyword for articles, states, or events.
              </p>
            </div>
          )}

          {!isLoading && hasResults && results && (
            <div className="space-y-6">
              {results.articles.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-[#025836]">
                    Articles ({results.articles.length})
                  </h3>
                  <div className="space-y-2">
                    {results.articles.map((article) => (
                      <div
                        key={article.id}
                        className="flex items-center justify-between rounded-2xl border border-[#e6efe8] bg-[#f9fdf9] px-4 py-3"
                      >
                        <div>
                          <p className="font-black text-[#0b1511]">
                            {article.title}
                          </p>
                          <p className="text-xs font-bold text-[#5d736c]">
                            /{article.slug}
                          </p>
                        </div>
                        <span className="rounded-full bg-[#e8f6ec] px-2.5 py-1 text-[11px] font-black uppercase text-[#025836]">
                          Article
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.states.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-[#025836]">
                    States ({results.states.length})
                  </h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {results.states.map((st) => (
                      <div
                        key={st.id}
                        className="flex items-center justify-between rounded-2xl border border-[#e6efe8] bg-[#fffdf4] px-4 py-3"
                      >
                        <span className="font-black text-[#0b1511]">
                          {st.name}
                        </span>
                        <span className="rounded-full bg-[#fff4ce] px-2.5 py-1 text-xs font-black text-[#856500]">
                          {st.code}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {results.events.length > 0 && (
                <div>
                  <h3 className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-[#025836]">
                    Events ({results.events.length})
                  </h3>
                  <div className="space-y-2">
                    {results.events.map((ev) => (
                      <Link
                        key={ev.id}
                        to={`/events/${ev.id}`}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-2xl border border-[#e6efe8] bg-white px-4 py-3 transition hover:border-[#025836]"
                      >
                        <span className="font-black text-[#0b1511]">
                          {ev.title}
                        </span>
                        <span className="text-xs font-black text-[#025836]">
                          View →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
