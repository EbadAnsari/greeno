export function HomeSkeleton() {
	return (
		<div className="mx-auto max-w-7xl animate-pulse">
			{/* Search Bar Skeleton */}
			<div className="z-20 relative px-6 pb-10">
				<div className="flex items-center gap-2 p-2 sm:p-3 border border-gray-100 rounded-full bg-white shadow-xs">
					<div className="flex items-center gap-3 bg-gray-50/80 px-5 py-3.5 rounded-full grow">
						<div className="w-5 h-5 rounded-full bg-gray-200" />
						<div className="h-4 bg-gray-200 rounded-md w-48 sm:w-72" />
					</div>
					<div className="w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-amber-100 shrink-0" />
				</div>
			</div>

			{/* Categories Skeleton */}
			<section className="pb-10">
				<div className="flex justify-between items-center mb-6 px-6">
					<div className="w-32 h-7 bg-gray-200 rounded-lg" />
					<div className="w-16 h-4 bg-gray-100 rounded-md" />
				</div>

				<div className="flex gap-5 px-6 pb-4 overflow-hidden">
					{[1, 2, 3, 4, 5, 6, 7].map((item) => (
						<div
							key={item}
							className="flex flex-col items-center gap-3 min-w-[4.875rem] shrink-0"
						>
							<div className="w-18 sm:w-20 h-18 sm:h-20 rounded-4xl bg-gray-100 border border-gray-100" />
							<div className="w-12 h-3.5 bg-gray-100 rounded-md" />
						</div>
					))}
				</div>
			</section>

			{/* Offers Carousel Skeleton */}
			<section className="pb-12">
				<div className="px-6 mb-6 flex items-center gap-3">
					<div className="w-8 h-8 rounded-full bg-orange-100 shrink-0" />
					<div className="w-40 h-7 bg-gray-200 rounded-lg" />
				</div>

				<div className="flex gap-5 px-6 pb-4 overflow-hidden">
					{[1, 2, 3].map((item) => (
						<div
							key={item}
							className="min-w-[300px] sm:min-w-[330px] aspect-[16/10] rounded-[2.2rem] bg-gray-200 p-7 flex flex-col justify-end shrink-0 space-y-3"
						>
							<div className="w-20 h-3 bg-white/40 rounded-sm" />
							<div className="w-44 h-6 bg-white/50 rounded-md" />
							<div className="w-24 h-9 bg-white/60 rounded-full" />
						</div>
					))}
				</div>
			</section>

			{/* Today's Upgrade Picks Strip Skeleton */}
			<section className="px-4 py-3">
				<div className="flex justify-between items-center mb-2 px-2">
					<div className="space-y-1.5">
						<div className="w-48 h-5 bg-gray-200 rounded-md" />
						<div className="w-56 h-3 bg-gray-100 rounded-sm" />
					</div>
					<div className="w-14 h-4 bg-gray-100 rounded-md" />
				</div>

				<div className="flex gap-3 pb-2 px-2 overflow-hidden">
					{[1, 2, 3, 4, 5, 6].map((item) => (
						<div
							key={item}
							className="flex flex-col justify-between bg-white border border-gray-100 rounded-2xl p-2.5 w-36 shrink-0 space-y-2 shadow-xs"
						>
							<div className="bg-gray-100 rounded-xl w-full aspect-square" />
							<div className="space-y-1.5">
								<div className="w-20 h-3.5 bg-gray-200 rounded-md" />
								<div className="w-12 h-2.5 bg-gray-100 rounded-md" />
								<div className="flex justify-between items-center pt-1 border-t border-gray-100">
									<div className="w-8 h-3.5 bg-gray-200 rounded-md" />
									<div className="w-7 h-7 bg-emerald-100 rounded-xl" />
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}

