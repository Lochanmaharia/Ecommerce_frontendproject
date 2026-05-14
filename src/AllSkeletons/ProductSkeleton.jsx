export default function ProductSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-4 animate-pulse">

      {/* Image Skeleton */}
      <div className="h-52 w-full bg-gray-200 rounded-xl"></div>

      {/* Title */}
      <div className="mt-4 h-4 bg-gray-200 rounded w-3/4"></div>

      {/* Price */}
      <div className="mt-3 flex gap-2">
        <div className="h-5 w-20 bg-gray-200 rounded"></div>
        <div className="h-5 w-12 bg-gray-200 rounded"></div>
      </div>

      {/* Button */}
      <div className="mt-4 h-10 w-full bg-gray-200 rounded-lg"></div>

    </div>
  );
}