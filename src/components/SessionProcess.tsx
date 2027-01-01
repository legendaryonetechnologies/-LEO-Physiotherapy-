import { SESSION_PROCESS } from '../config/siteConfig';

export function SessionProcess() {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="py-16 sm:py-20 lg:py-24 bg-warmblue-900 text-oat-50 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-warmblue-700/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-80 h-80 rounded-full bg-terra-600/20 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-terra-200 mb-3">
            04 · Session Process
          </p>
          <h2
            id="process-heading"
            className="font-display text-3xl sm:text-4xl font-medium text-oat-50 tracking-tight"
          >
            From first enquiry to your studio welcome.
          </h2>
          <p className="mt-3 text-base text-warmblue-100 leading-relaxed">
            A calm, transparent sequence showing how a prospective visitor enquiry differs from a
            confirmed appointment.
          </p>
        </div>

        {/* Timeline Cards */}
        <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {SESSION_PROCESS.map((item, idx) => (
            <li
              key={item.step}
              className="relative flex flex-col justify-between rounded-3xl bg-warmblue-800/80 border border-warmblue-600/40 p-6 sm:p-7 backdrop-blur-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-terra-500 text-oat-50 font-display text-lg font-medium">
                    {item.step}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-warmblue-200">
                    {item.timingLabel}
                  </span>
                </div>

                <h3 className="font-display text-xl font-medium text-oat-50 mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-warmblue-100/90 leading-relaxed mb-5">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-warmblue-600/40 flex items-center justify-between gap-2">
                <span className="text-xs text-terra-200 font-medium">{item.note}</span>
                {idx < SESSION_PROCESS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden lg:inline-block w-2 h-2 rounded-full bg-terra-400 shrink-0"
                  />
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
