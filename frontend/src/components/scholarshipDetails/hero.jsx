function Hero({ scholarship, onBookmark, bookmarkMessage }) {
  if (!scholarship) {
    return null;
  }

  const statusTone =
    scholarship.status === "Open"
      ? "bg-green-100 text-green-700"
      : scholarship.status === "Close"
        ? "bg-red-100 text-red-700"
        : "bg-amber-100 text-amber-700";

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[28px] border border-sky-100 bg-white shadow-[0_10px_40px_-15px_rgba(37,99,235,0.35)]">
        <div className="bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-6 text-white sm:px-8 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-100">
                Scholarship Details
              </p>
              <h1 className="mt-2 text-2xl font-bold sm:text-3xl lg:text-4xl">
                {scholarship.title}
              </h1>
            </div>

            <span className={`inline-flex w-fit rounded-full px-4 py-2 text-sm font-semibold ${statusTone}`}>
              {scholarship.status}
            </span>
          </div>
        </div>

        <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.2fr_0.8fr] lg:p-10">
          <div className="space-y-6">
            <div className="rounded-2xl bg-sky-50 p-4 sm:p-5">
              <p className="text-sm font-semibold text-blue-700">Provider</p>
              <p className="mt-1 text-lg font-semibold text-slate-800">
                {scholarship.provider}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4 sm:p-5">
              <p className="text-sm font-semibold text-blue-700">Description</p>
              <p className="mt-2 text-slate-700">{scholarship.description}</p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4 sm:p-5">
              <p className="text-sm font-semibold text-blue-700">Eligibility</p>
              <p className="mt-2 text-slate-700">
                {scholarship.eligibility || scholarship.eligibilityCriteria || "Eligibility details not provided."}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-blue-700">Amount</p>
                <p className="mt-1 font-semibold text-slate-800">{scholarship.amount || "Not specified"}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-blue-700">Deadline</p>
                <p className="mt-1 font-semibold text-slate-800">{scholarship.deadline || "Not specified"}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-blue-700">State</p>
                <p className="mt-1 font-semibold text-slate-800">{scholarship.state || "Not specified"}</p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm font-semibold text-blue-700">Category</p>
                <p className="mt-1 font-semibold text-slate-800">{scholarship.category || "Not specified"}</p>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={scholarship.officialLink || "#"}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Apply Now
              </a>

              <button
                type="button"
                onClick={onBookmark}
                className="inline-flex flex-1 items-center justify-center rounded-xl border border-blue-600 px-5 py-3 font-semibold text-blue-600 transition hover:bg-blue-50"
              >
                Bookmark
              </button>
            </div>

            {bookmarkMessage && (
              <p className="text-sm font-medium text-green-700">{bookmarkMessage}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;