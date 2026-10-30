export function ProductDescriptionSkeleton() {
	return (
		<div className="mx-auto px-4 pt-4 sm:pt-6 max-w-6xl animate-pulse">
			<div className="gap-8 md:gap-14 grid grid-cols-1 md:grid-cols-12 mb-12">
				{/* Left Column: Product Image Gallery Skeleton */}
				<div className="md:col-span-6 xl:col-span-6 space-y-4">
					<div className="w-full aspect-square bg-gray-200 rounded-3xl" />
					<div className="flex gap-3">
						{[1, 2, 3, 4].map((thumb) => (
							<div
								key={thumb}
								className="w-16 h-16 rounded-xl bg-gray-100 shrink-0"
							/>
						))}
					</div>
				</div>

				{/* Right Column: Product Details Skeleton */}
				<div className="flex flex-col md:col-span-6 xl:col-span-6 md:pl-6 space-y-4">
					{/* Category tag */}
					<div className="flex items-center gap-2">
						<div className="w-24 h-5 bg-emerald-100 rounded" />
						<div className="w-20 h-4 bg-gray-100 rounded" />
					</div>

					{/* Title */}
					<div className="space-y-2">
						<div className="w-3/4 h-8 bg-gray-200 rounded-lg" />
						<div className="w-1/2 h-8 bg-gray-200 rounded-lg" />
					</div>

					{/* Ratings / Freshness badge */}
					<div className="flex items-center gap-3">
						<div className="w-24 h-6 bg-emerald-200 rounded-full" />
						<div className="w-28 h-5 bg-gray-100 rounded" />
					</div>

					{/* Price */}
					<div className="flex items-baseline gap-3 pt-2">
						<div className="w-24 h-8 bg-gray-300 rounded-md" />
						<div className="w-16 h-5 bg-gray-200 rounded-md" />
						<div className="w-16 h-4 bg-gray-100 rounded-md" />
					</div>

					{/* Quantity selector & Action buttons */}
					<div className="space-y-3 pt-4">
						<div className="w-32 h-10 bg-gray-100 rounded-xl" />
						<div className="flex gap-4 pt-2">
							<div className="flex-1 h-12 bg-gray-200 rounded-xl" />
							<div className="flex-1 h-12 bg-emerald-100 rounded-xl" />
						</div>
					</div>

					{/* Produce details / Accordions */}
					<div className="pt-6 space-y-3">
						{[1, 2, 3].map((accordion) => (
							<div
								key={accordion}
								className="border border-gray-100 rounded-2xl p-4 flex justify-between items-center"
							>
								<div className="w-32 h-4 bg-gray-200 rounded" />
								<div className="w-5 h-5 bg-gray-100 rounded-full" />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

