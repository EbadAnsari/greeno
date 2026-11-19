import { scrollToTop } from "@skeleton";

export function ProductDescriptionLayoutSkeleton() {
	scrollToTop();
	return (
		<div className="bg-[#fcfcfc] min-h-screen animate-pulse">
			{/* Product Detail content placeholder */}
			<div className="mx-auto px-4 pt-4 sm:pt-6 max-w-6xl">
				<div className="gap-8 md:gap-14 grid grid-cols-1 md:grid-cols-12 mb-12">
					<div className="md:col-span-6 xl:col-span-6">
						<div className="bg-gray-200 rounded-3xl w-full aspect-square" />
					</div>
					<div className="flex flex-col space-y-4 md:col-span-6 xl:col-span-6 md:pl-6">
						<div className="bg-emerald-100 rounded w-24 h-5" />
						<div className="bg-gray-200 rounded-lg w-3/4 h-8" />
						<div className="bg-emerald-200 rounded-full w-24 h-6" />
						<div className="bg-gray-300 rounded-md w-28 h-8" />
						<div className="flex gap-4 pt-4">
							<div className="flex-1 bg-gray-200 rounded-xl h-12" />
							<div className="flex-1 bg-emerald-100 rounded-xl h-12" />
						</div>
					</div>
				</div>
			</div>

			{/* Freshness & Produce Quality Standards Section Skeleton */}
			<div className="mx-auto mt-14 px-4 pt-8 border-gray-100 border-t max-w-6xl">
				<div className="space-y-4 max-w-4xl">
					<div className="bg-emerald-100 rounded-md w-48 h-5" />
					<div className="gap-3 grid grid-cols-2 sm:grid-cols-4 mb-6">
						{[1, 2, 3, 4].map((item) => (
							<div
								key={item}
								className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl"
							>
								<div className="bg-emerald-100 rounded-full w-6 h-6 shrink-0" />
								<div className="flex-1 space-y-1.5">
									<div className="bg-gray-200 rounded w-16 h-3" />
									<div className="bg-gray-100 rounded w-20 h-2.5" />
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* Related Products Strip Skeleton */}
			<div className="space-y-4 mx-auto mt-6 px-4 pb-12 max-w-6xl">
				<div className="bg-gray-200 rounded-md w-40 h-6" />
				<div className="gap-4 grid grid-cols-2 sm:grid-cols-4">
					{[1, 2, 3, 4].map((card) => (
						<div
							key={card}
							className="space-y-3 bg-white shadow-xs p-3 border border-gray-100 rounded-2xl"
						>
							<div className="bg-gray-100 rounded-xl w-full aspect-square" />
							<div className="bg-gray-200 rounded w-20 h-4" />
							<div className="flex justify-between items-center">
								<div className="bg-gray-200 rounded w-12 h-4" />
								<div className="bg-emerald-100 rounded-xl w-8 h-8" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
