export function ProductDescriptionLayoutSkeleton() {
	return (
		<div className="bg-[#fcfcfc] min-h-screen animate-pulse">
			{/* Product Detail content placeholder */}
			<div className="mx-auto px-4 pt-4 sm:pt-6 max-w-6xl">
				<div className="gap-8 md:gap-14 grid grid-cols-1 md:grid-cols-12 mb-12">
					<div className="md:col-span-6 xl:col-span-6">
						<div className="w-full aspect-square bg-gray-200 rounded-3xl" />
					</div>
					<div className="flex flex-col md:col-span-6 xl:col-span-6 md:pl-6 space-y-4">
						<div className="w-24 h-5 bg-emerald-100 rounded" />
						<div className="w-3/4 h-8 bg-gray-200 rounded-lg" />
						<div className="w-24 h-6 bg-emerald-200 rounded-full" />
						<div className="w-28 h-8 bg-gray-300 rounded-md" />
						<div className="flex gap-4 pt-4">
							<div className="flex-1 h-12 bg-gray-200 rounded-xl" />
							<div className="flex-1 h-12 bg-emerald-100 rounded-xl" />
						</div>
					</div>
				</div>
			</div>

			{/* Freshness & Produce Quality Standards Section Skeleton */}
			<div className="mt-14 pt-8 border-gray-100 border-t mx-auto px-4 max-w-6xl">
				<div className="max-w-4xl space-y-4">
					<div className="w-48 h-5 bg-emerald-100 rounded-md" />
					<div className="gap-3 grid grid-cols-2 sm:grid-cols-4 mb-6">
						{[1, 2, 3, 4].map((item) => (
							<div
								key={item}
								className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl"
							>
								<div className="w-6 h-6 rounded-full bg-emerald-100 shrink-0" />
								<div className="space-y-1.5 flex-1">
									<div className="w-16 h-3 bg-gray-200 rounded" />
									<div className="w-20 h-2.5 bg-gray-100 rounded" />
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Related Products Strip Skeleton */}
			<div className="mx-auto px-4 max-w-6xl pb-12 mt-6 space-y-4">
				<div className="w-40 h-6 bg-gray-200 rounded-md" />
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
					{[1, 2, 3, 4].map((card) => (
						<div
							key={card}
							className="bg-white border border-gray-100 rounded-2xl p-3 space-y-3 shadow-xs"
						>
							<div className="w-full aspect-square bg-gray-100 rounded-xl" />
							<div className="w-20 h-4 bg-gray-200 rounded" />
							<div className="flex justify-between items-center">
								<div className="w-12 h-4 bg-gray-200 rounded" />
								<div className="w-8 h-8 bg-emerald-100 rounded-xl" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

