function Hero({ user, loading, error, onLogout }) {
  if (loading) {
    return <div className="text-center text-gray-500">Loading profile...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500">{error}</div>;
  }

  const bookmarksCount = Array.isArray(user?.bookmarks) ? user.bookmarks.length : 0;

  const profileRows = [
    { label: "Name", value: user?.name || "-" },
    { label: "Email", value: user?.email || "-" },
    { label: "Role", value: user?.role || "-" },
    { label: "Bookmarks", value: bookmarksCount },
  ];

  return (
    <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-4xl items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
      <div className="w-full overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_16px_50px_-24px_rgba(37,99,235,0.45)]">
        <div className="bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-8 text-white sm:px-8 lg:px-10">
          <h1 className="text-2xl font-bold sm:text-3xl">Profile</h1>
          <p className="mt-1 text-sm text-blue-100">Your account details</p>
        </div>

      <div className="space-y-4 px-4 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="grid gap-3 sm:grid-cols-2">
          {profileRows.map((row) => (
            <div
              key={row.label}
              className="rounded-2xl bg-slate-50 p-4 shadow-sm"
            >
              <p className="text-sm font-semibold text-blue-700">{row.label}</p>
              <p className="mt-2 break-words text-base font-medium text-slate-800">{row.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onLogout}
            className="rounded-xl border border-red-500 px-5 py-3 font-semibold text-red-600 transition hover:bg-red-50"
          >
            LogOut
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Hero;