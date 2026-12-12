export default function DashboardLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="min-h-screen bg-onyx-bg p-6 lg:p-10 flex flex-col gap-6 max-w-[1440px] mx-auto"
    >
      <div className="h-28 rounded-3xl onyx-skeleton border border-onyx-border" />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-36 rounded-2xl onyx-skeleton border border-onyx-border"
          />
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 h-80 rounded-3xl onyx-skeleton border border-onyx-border" />
        <div className="lg:col-span-4 h-80 rounded-3xl onyx-skeleton border border-onyx-border" />
      </div>
    </div>
  );
}
