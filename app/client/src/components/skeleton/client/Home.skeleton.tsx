import { scrollToTop } from "@skeleton";

export function HomeSkeleton() {
	scrollToTop();
	return (
		<div className="mx-auto max-w-7xl animate-pulse">
			{/* Search Bar Skeleton */}
			<div className="z-20 relative px-6 pb-10">
				<div className="flex items-center gap-2 bg-white shadow-xs p-2 sm:p-3 border border-gray-100 rounded-full">
					<div className="flex items-center gap-3 bg-gray-50/80 px-5 py-3.5 rounded-full grow">
						<div className="bg-gray-200 rounded-full w-5 h-5" />
						<div className="bg-gray-200 rounded-md w-48 sm:w-72 h-4" />
					</div>
					<div className="bg-amber-100 rounded-full w-12 sm:w-14 h-12 sm:h-14 shrink-0" />
				</div>
			</div>

			{/* Categories Skeleton */}
			<section className="pb-10">
				<div className="flex justify-between items-center mb-6 px-6">
					<div className="bg-gray-200 rounded-lg w-32 h-7" />
					<div className="bg-gray-100 rounded-md w-16 h-4" />
				</div>

				<div className="flex gap-5 px-6 pb-4 overflow-hidden">
					{[1, 2, 3, 4, 5, 6, 7].map((item) => (
						<div
							key={item}
							className="flex flex-col items-center gap-3 min-w-[4.875rem] shrink-0"
						>
							<div className="bg-gray-100 border border-gray-100 rounded-4xl w-18 sm:w-20 h-18 sm:h-20" />
							<div className="bg-gray-100 rounded-md w-12 h-3.5" />
						</div>
					))}
				</div>
			</section>

			{/* Offers Carousel Skeleton */}
			<section className="pb-12">
				<div className="flex items-center gap-3 mb-6 px-6">
					<div className="bg-orange-100 rounded-full w-8 h-8 shrink-0" />
					<div className="bg-gray-200 rounded-lg w-40 h-7" />
				</div>

				<div className="flex gap-5 px-6 pb-4 overflow-hidden">
					{[1, 2, 3].map((item) => (
						<div
							key={item}
							className="flex flex-col justify-end space-y-3 bg-gray-200 p-7 rounded-[2.2rem] min-w-[300px] sm:min-w-[330px] aspect-[16/10] shrink-0"
						>
							<div className="bg-white/40 rounded-sm w-20 h-3" />
							<div className="bg-white/50 rounded-md w-44 h-6" />
							<div className="bg-white/60 rounded-full w-24 h-9" />
						</div>
					))}
				</div>
			</section>

			{/* Today's Upgrade Picks Strip Skeleton */}
			<section className="px-4 py-3">
				<div className="flex justify-between items-center mb-2 px-2">
					<div className="space-y-1.5">
						<div className="bg-gray-200 rounded-md w-48 h-5" />
						<div className="bg-gray-100 rounded-sm w-56 h-3" />
					</div>
					<div className="bg-gray-100 rounded-md w-14 h-4" />
				</div>

				<div className="flex gap-3 px-2 pb-2 overflow-hidden">
					{[1, 2, 3, 4, 5, 6].map((item) => (
						<div
							key={item}
							className="flex flex-col justify-between space-y-2 bg-white shadow-xs p-2.5 border border-gray-100 rounded-2xl w-36 shrink-0"
						>
							<div className="bg-gray-100 rounded-xl w-full aspect-square" />
							<div className="space-y-1.5">
								<div className="bg-gray-200 rounded-md w-20 h-3.5" />
								<div className="bg-gray-100 rounded-md w-12 h-2.5" />
								<div className="flex justify-between items-center pt-1 border-gray-100 border-t">
									<div className="bg-gray-200 rounded-md w-8 h-3.5" />
									<div className="bg-emerald-100 rounded-xl w-7 h-7" />
								</div>
							</div>
						</div>
					))}
				</div>
			</section>
		</div>
	);
}
