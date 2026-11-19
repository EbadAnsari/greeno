import { scrollToTop } from "@skeleton";

export function ProductDescriptionSkeleton() {
	scrollToTop();
	return (
		<div className="mx-auto px-4 pt-4 sm:pt-6 max-w-6xl animate-pulse">
			<div className="gap-8 md:gap-14 grid grid-cols-1 md:grid-cols-12 mb-12">
				{/* Left Column: Product Image Gallery Skeleton */}
				<div className="space-y-4 md:col-span-6 xl:col-span-6">
					<div className="bg-gray-200 rounded-3xl w-full aspect-square" />
					<div className="flex gap-3">
						{[1, 2, 3, 4].map((thumb) => (
							<div
								key={thumb}
								className="bg-gray-100 rounded-xl w-16 h-16 shrink-0"
							/>
						))}
					</div>
				</div>

				{/* Right Column: Product Details Skeleton */}
				<div className="flex flex-col space-y-4 md:col-span-6 xl:col-span-6 md:pl-6">
					{/* Category tag */}
					<div className="flex items-center gap-2">
						<div className="bg-emerald-100 rounded w-24 h-5" />
						<div className="bg-gray-100 rounded w-20 h-4" />
					</div>

					{/* Title */}
					<div className="space-y-2">
						<div className="bg-gray-200 rounded-lg w-3/4 h-8" />
						<div className="bg-gray-200 rounded-lg w-1/2 h-8" />
					</div>

					{/* Ratings / Freshness badge */}
					<div className="flex items-center gap-3">
						<div className="bg-emerald-200 rounded-full w-24 h-6" />
						<div className="bg-gray-100 rounded w-28 h-5" />
					</div>

					{/* Price */}
					<div className="flex items-baseline gap-3 pt-2">
						<div className="bg-gray-300 rounded-md w-24 h-8" />
						<div className="bg-gray-200 rounded-md w-16 h-5" />
						<div className="bg-gray-100 rounded-md w-16 h-4" />
					</div>

					{/* Quantity selector & Action buttons */}
					<div className="space-y-3 pt-4">
						<div className="bg-gray-100 rounded-xl w-32 h-10" />
						<div className="flex gap-4 pt-2">
							<div className="flex-1 bg-gray-200 rounded-xl h-12" />
							<div className="flex-1 bg-emerald-100 rounded-xl h-12" />
						</div>
					</div>

					{/* Produce details / Accordions */}
					<div className="space-y-3 pt-6">
						{[1, 2, 3].map((accordion) => (
							<div
								key={accordion}
								className="flex justify-between items-center p-4 border border-gray-100 rounded-2xl"
							>
								<div className="bg-gray-200 rounded w-32 h-4" />
								<div className="bg-gray-100 rounded-full w-5 h-5" />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
