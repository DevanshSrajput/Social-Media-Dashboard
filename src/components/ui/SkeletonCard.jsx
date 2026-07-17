export function SkeletonCard() {
  return (
    <div className="p-5 rounded-xl border animate-pulse bg-light-card border-light-border dark:bg-dark-card dark:border-dark-border">
      <div className="flex justify-between items-center mb-4">
        <div className="w-8 h-8 rounded bg-light-border dark:bg-dark-border" />
        <div className="h-4 w-20 rounded bg-light-border dark:bg-dark-border" />
      </div>
      <div className="h-8 w-32 rounded mb-3 bg-light-border dark:bg-dark-border" />
      <div className="h-4 w-40 rounded bg-light-border dark:bg-dark-border" />
    </div>
  )
}
