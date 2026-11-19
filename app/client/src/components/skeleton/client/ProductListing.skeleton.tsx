import { scrollToTop } from "@skeleton";

export function ProductListingSkeleton() {
	scrollToTop();
	return (
		<div className="bg-[#fcfcfc] pb-12 min-h-screen animate-pulse">
			{/* Search Header Skeleton */}
			<div className="top-0 z-20 sticky bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3 border-gray-100 border-b">
				<div className="flex items-center gap-3 mx-auto max-w-7xl">
					<div className="flex-1 bg-gray-100 rounded-2xl h-11" />
					<div className="bg-gray-100 rounded-2xl w-11 h-11 shrink-0" />
				</div>
			</div>

			{/* Category Scroller Skeleton */}
			<div className="bg-white px-4 sm:px-6 py-3 border-gray-100 border-b">
				<div className="flex items-center gap-2 mx-auto max-w-7xl overflow-hidden">
					{[80, 110, 95, 120, 100, 130, 90].map((width, idx) => (
						<div
							key={idx}
							className="bg-gray-100 rounded-full h-9 shrink-0"
							style={{ width: `${width}px` }}
						/>
					))}
				</div>
			</div>

			{/* Main Content Area */}
			<div className="mx-auto px-4 sm:px-6 max-w-7xl">
				{/* Filter & Sort Bar Skeleton */}
				<div className="flex justify-between items-center py-4 border-gray-100 border-b">
					<div className="bg-gray-200 rounded-md w-28 h-5" />
					<div className="flex items-center gap-3">
						<div className="bg-gray-100 rounded-xl w-24 h-8" />
						<div className="bg-gray-100 rounded-xl w-20 h-8" />
					</div>
				</div>

				{/* Sections Skeleton */}
				<div className="space-y-8 mt-6">
					{[1, 2].map((section) => (
						<div key={section} className="space-y-4">
							{/* Section Header */}
							<div className="space-y-2">
								<div className="bg-gray-200 rounded-lg w-48 h-6" />
								<div className="bg-gray-100 rounded-md w-64 h-4" />
							</div>

							{/* Grid Cards */}
							<div className="gap-3 sm:gap-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
								{[1, 2, 3, 4, 5].map((card) => (
									<div
										key={card}
										className="space-y-3 bg-white shadow-xs p-3 border border-gray-100 rounded-2xl"
									>
										{/* Product Image Placeholder */}
										<div className="bg-gray-100 rounded-xl w-full aspect-square" />

										{/* Badges / Rating Placeholder */}
										<div className="flex justify-between items-center">
											<div className="bg-gray-100 rounded-md w-12 h-4" />
											<div className="bg-gray-100 rounded-md w-8 h-4" />
										</div>

										{/* Product Title */}
										<div className="space-y-1.5">
											<div className="bg-gray-200 rounded-md w-4/5 h-4" />
											<div className="bg-gray-100 rounded-md w-1/2 h-3" />
										</div>

										{/* Price & Add Button */}
										<div className="flex justify-between items-center pt-2">
											<div className="bg-gray-200 rounded-md w-14 h-5" />
											<div className="bg-gray-200 rounded-xl w-8 h-8" />
										</div>
									</div>
								))}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
