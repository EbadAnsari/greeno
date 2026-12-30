import { ProductDescriptionSkeleton } from "./ProductDescription.skeleton";

export function ProductDescriptionLayoutSkeleton() {
	return (
		<div className="animate-pulse">
			{/* Outlet: Product Description */}
			<ProductDescriptionSkeleton />

			{/* Freshness & Farm Standards Section */}
			<div className="mt-4 pt-4 border-gray-100 border-t">
				<div className="max-w-4xl">
					<div className="flex items-center gap-2 mb-4">
						<div className="bg-emerald-100 rounded-full w-5 h-5" />
						<div className="bg-emerald-100 rounded w-52 h-4" />
					</div>

					<div className="gap-3 grid grid-cols-2 sm:grid-cols-4 mb-6">
						{[1, 2, 3, 4].map((item) => (
							<div
								key={item}
								className="flex items-center gap-2.5 bg-white shadow-xs p-3.5 border border-gray-100 rounded-2xl"
							>
								<div className="bg-emerald-100 rounded-full w-6 h-6 shrink-0" />
								<div className="flex-1 space-y-1.5">
									<div className="bg-gray-200 rounded w-20 h-3" />
									<div className="bg-gray-100 rounded w-24 h-2.5" />
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* You May Also Like (Mini ProductCard Section) */}
			<div>
				<div className="space-y-1.5 mb-2.5 sm:mb-3.5 md:mb-4">
					<div className="bg-gray-200 rounded-md w-40 h-5" />
					<div className="bg-gray-100 rounded w-52 h-3" />
				</div>
				<div className="gap-2 sm:gap-3 md:gap-3.5 xl:gap-4 grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 pb-1 overflow-hidden">
					{[1, 2, 3, 4].map((card) => (
						<div
							key={card}
							className="flex flex-col justify-between bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-2 sm:p-2.5 border border-[#edf0ea] rounded-lg"
						>
							<div className="bg-gray-100 mb-1.5 rounded-lg w-full h-18 sm:h-20" />
							<div className="space-y-1">
								<div className="bg-gray-200 rounded w-4/5 h-3.5" />
								<div className="bg-gray-100 rounded w-1/2 h-2.5" />
							</div>
							<div className="flex justify-between items-center mt-2">
								<div className="space-y-1">
									<div className="bg-gray-200 rounded w-10 h-3.5" />
									<div className="bg-gray-100 rounded w-8 h-2.5" />
								</div>
								<div className="bg-[#e9f8dc] rounded-full size-6.5 sm:size-7.5 shrink-0" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
