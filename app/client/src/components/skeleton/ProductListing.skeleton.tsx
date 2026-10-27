export function ProductListingSkeleton() {
	return (
		<div className="bg-[#fcfcfc] pb-12 min-h-screen animate-pulse">
			{/* Search Header Skeleton */}
			<div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-4 sm:px-6 py-3 border-b border-gray-100">
				<div className="flex items-center gap-3 max-w-7xl mx-auto">
					<div className="flex-1 h-11 bg-gray-100 rounded-2xl" />
					<div className="w-11 h-11 bg-gray-100 rounded-2xl shrink-0" />
				</div>
			</div>

			{/* Category Scroller Skeleton */}
			<div className="px-4 sm:px-6 py-3 border-b border-gray-100 bg-white">
				<div className="flex items-center gap-2 max-w-7xl mx-auto overflow-hidden">
					{[80, 110, 95, 120, 100, 130, 90].map((width, idx) => (
						<div
							key={idx}
							className="h-9 bg-gray-100 rounded-full shrink-0"
							style={{ width: `${width}px` }}
						/>
					))}
				</div>
			</div>

			{/* Main Content Area */}
			<div className="px-4 sm:px-6 max-w-7xl mx-auto">
				{/* Filter & Sort Bar Skeleton */}
				<div className="flex items-center justify-between py-4 border-b border-gray-100">
					<div className="w-28 h-5 bg-gray-200 rounded-md" />
					<div className="flex items-center gap-3">
						<div className="w-24 h-8 bg-gray-100 rounded-xl" />
						<div className="w-20 h-8 bg-gray-100 rounded-xl" />
					</div>
				</div>

				{/* Sections Skeleton */}
				<div className="space-y-8 mt-6">
					{[1, 2].map((section) => (
						<div key={section} className="space-y-4">
							{/* Section Header */}
							<div className="space-y-2">
								<div className="w-48 h-6 bg-gray-200 rounded-lg" />
								<div className="w-64 h-4 bg-gray-100 rounded-md" />
							</div>

							{/* Grid Cards */}
							<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
								{[1, 2, 3, 4, 5].map((card) => (
									<div
										key={card}
										className="bg-white border border-gray-100 rounded-2xl p-3 space-y-3 shadow-xs"
									>
										{/* Product Image Placeholder */}
										<div className="w-full aspect-square bg-gray-100 rounded-xl" />

										{/* Badges / Rating Placeholder */}
										<div className="flex items-center justify-between">
											<div className="w-12 h-4 bg-gray-100 rounded-md" />
											<div className="w-8 h-4 bg-gray-100 rounded-md" />
										</div>

										{/* Product Title */}
										<div className="space-y-1.5">
											<div className="w-4/5 h-4 bg-gray-200 rounded-md" />
											<div className="w-1/2 h-3 bg-gray-100 rounded-md" />
										</div>

										{/* Price & Add Button */}
										<div className="flex items-center justify-between pt-2">
											<div className="w-14 h-5 bg-gray-200 rounded-md" />
											<div className="w-8 h-8 bg-gray-200 rounded-xl" />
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
