export function MovieGridSkeleton({ count = 10 }) {
  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-gray-300 dark:bg-gray-700 aspect-[2/3] rounded-lg mb-3"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function HeroSkeleton() {
  return (
    <div className="relative h-[60vh] sm:h-[80vh] bg-gray-300 dark:bg-gray-700 animate-pulse">
      <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent dark:from-gray-950 dark:via-gray-950/50" />
      <div className="relative z-10 flex items-end h-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-20">
          <div className="max-w-2xl space-y-4">
            <div className="h-12 bg-gray-400 dark:bg-gray-600 rounded w-3/4"></div>
            <div className="h-6 bg-gray-400 dark:bg-gray-600 rounded w-full"></div>
            <div className="h-6 bg-gray-400 dark:bg-gray-600 rounded w-2/3"></div>
            <div className="h-12 bg-gray-400 dark:bg-gray-600 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    </div>
  );
}