export default function HavenLanding() {
  return (
    <div className="min-h-screen bg-white text-ink font-body">
      {/* Nav */}
      <nav className="max-w-[1100px] mx-auto flex items-center justify-between px-6 pt-7">
        <span className="font-heading font-extrabold text-[19px] tracking-tight">
          Haven
        </span>
        <a
          href="#"
          className="text-sm font-medium text-ink-soft hover:text-ink transition-colors"
        >
          Sign in
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-[1fr_0.92fr] gap-9 md:gap-14 items-center px-5 md:px-6 pt-12 md:pt-20 pb-3 md:pb-16">
        <div>
          <div className="font-heading text-[13px] font-semibold tracking-wide uppercase text-accent mb-4">
            Personal organisation, secured
          </div>

          <h1 className="font-heading font-extrabold tracking-tight leading-[1.12] text-[2.1rem] md:text-[3.1rem] mb-5">
            Everything that matters, kept safe in one place.
          </h1>

          <p className="text-[17px] leading-relaxed text-ink-soft max-w-[42ch] mb-8">
            Haven brings your documents, reminders, and checklists together —
            encrypted, organised, and ready the moment you need them.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-7">
            <button className="font-heading text-[15px] font-semibold px-6 py-3.5 rounded-lg bg-ink text-white hover:bg-[#2A2C30] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2 transition-colors">
              Get started free
            </button>
            <button className="font-heading text-[15px] font-semibold px-[22px] py-3.5 rounded-lg border border-line bg-white text-ink hover:border-[#C7C7C4] hover:bg-panel transition-colors">
              See how it works
            </button>
          </div>

          <div className="flex items-center gap-2 text-[13.5px] text-ink-soft">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
              <rect x="4" y="10" width="16" height="10" rx="2" stroke="#5B5E66" strokeWidth="1.8" />
              <path d="M7 10V7a5 5 0 0 1 10 0v3" stroke="#5B5E66" strokeWidth="1.8" />
            </svg>
            Your data is encrypted on your device before it ever reaches our
            servers.
          </div>
        </div>

        {/* Preview card */}
        <div className="bg-white border border-line rounded-xl overflow-hidden shadow-[0_1px_2px_rgba(17,18,20,0.04),0_12px_32px_rgba(17,18,20,0.06)]">
          <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line bg-panel">
            <span className="w-[9px] h-[9px] rounded-full bg-[#DADAD7]" />
            <span className="w-[9px] h-[9px] rounded-full bg-[#DADAD7]" />
            <span className="w-[9px] h-[9px] rounded-full bg-[#DADAD7]" />
          </div>

          <div className="p-[18px]">
            {/* Active row */}
            <div className="flex items-center gap-3 px-3 py-[13px] rounded-lg bg-accent-soft">
              <div className="w-[34px] h-[34px] rounded-lg bg-white flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"
                    stroke="#B45309"
                    strokeWidth="1.7"
                  />
                  <path d="M14 3v5h5" stroke="#B45309" strokeWidth="1.7" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-heading text-sm font-semibold">
                  Passport.pdf
                </div>
                <div className="text-[12.5px] text-ink-soft">
                  Document · Updated Jun 2
                </div>
              </div>
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                className="shrink-0 opacity-55"
              >
                <rect x="4" y="10" width="16" height="10" rx="2" stroke="#111214" strokeWidth="1.8" />
                <path d="M7 10V7a5 5 0 0 1 10 0v3" stroke="#111214" strokeWidth="1.8" />
              </svg>
            </div>

            {/* Row 2 */}
            <div className="flex items-center gap-3 px-3 py-[13px] rounded-lg mt-1">
              <div className="w-[34px] h-[34px] rounded-lg bg-panel flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="8" stroke="#5B5E66" strokeWidth="1.7" />
                  <path d="M12 8v4l3 2" stroke="#5B5E66" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-heading text-sm font-semibold">
                  Insurance renews
                </div>
                <div className="text-[12.5px] text-ink-soft">
                  Reminder · In 9 days
                </div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex items-center gap-3 px-3 py-[13px] rounded-lg mt-1">
              <div className="w-[34px] h-[34px] rounded-lg bg-panel flex items-center justify-center shrink-0">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 6h14M5 12h14M5 18h9"
                    stroke="#5B5E66"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                  <circle cx="21" cy="18" r="0.5" fill="#5B5E66" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-heading text-sm font-semibold">
                  Move-in checklist
                </div>
                <div className="text-[12.5px] text-ink-soft">
                  Checklist · 4 of 9 done
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 px-5 md:px-6 pt-2 pb-14 md:pb-22">
        <div className="pt-5 border-t-2 border-ink">
          <h3 className="font-heading text-[16.5px] font-bold tracking-tight mb-2">
            Bank-grade encryption
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft">
            Every file and note is encrypted end-to-end, so only you hold the
            key — not even Haven can read them.
          </p>
        </div>
        <div className="pt-5 border-t-2 border-ink">
          <h3 className="font-heading text-[16.5px] font-bold tracking-tight mb-2">
            One home for everything
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft">
            Documents, reminders, and checklists live side by side, so
            nothing gets lost across five different apps.
          </p>
        </div>
        <div className="pt-5 border-t-2 border-ink">
          <h3 className="font-heading text-[16.5px] font-bold tracking-tight mb-2">
            Find it in seconds
          </h3>
          <p className="text-sm leading-relaxed text-ink-soft">
            Search and smart tags surface what you need before you finish
            typing the question.
          </p>
        </div>
      </section>
    </div>
  );
}
