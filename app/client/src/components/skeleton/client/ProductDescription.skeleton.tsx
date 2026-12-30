export function ProductDescriptionSkeleton() {
	return (
		<div className="md:items-start gap-6 md:gap-10 lg:gap-12 grid grid-cols-1 md:grid-cols-12 mx-auto animate-pulse">
			{/* Left Column: Product Image Gallery Skeleton */}
			<div className="flex flex-col gap-3 md:col-span-6 lg:col-span-5 w-full">
				<div className="relative bg-gray-200 border border-[#edf0ea] rounded-2xl w-full aspect-7/6 overflow-hidden">
					<div className="top-3 right-3 absolute flex items-center gap-2">
						<div className="bg-white/90 rounded-full w-9 h-9" />
						<div className="bg-white/90 rounded-full w-9 h-9" />
					</div>
				</div>
				<div className="flex gap-2.5">
					{[1, 2, 3, 4].map((thumb) => (
						<div
							key={thumb}
							className="bg-gray-100 border border-[#edf0ea] rounded-xl w-14 h-14 shrink-0"
						/>
					))}
				</div>
			</div>

			{/* Right Column: Product Info, Delivery, Quantity, CTA, Accordions */}
			<div className="flex flex-col md:col-span-6 lg:col-span-7">
				{/* Title & Subtitle */}
				<div className="bg-gray-200 rounded-lg w-3/4 h-8 sm:h-9" />
				<div className="bg-gray-100 mt-1.5 rounded w-1/2 h-4 sm:h-5" />

				{/* Price Row */}
				<div className="flex flex-wrap items-center gap-2.5 mt-3 mb-4">
					<div className="bg-emerald-200 rounded-md w-20 h-8" />
					<div className="bg-gray-200 rounded w-14 h-5" />
					<div className="bg-rose-100 rounded-full w-16 h-6" />
					<div className="bg-gray-100 rounded w-16 h-4" />
				</div>

				{/* Delivery Banner */}
				<div className="flex items-center gap-3 bg-[#edf8e5] px-3.5 py-3 rounded-[14px] w-full">
					<div className="bg-emerald-200/70 rounded-md w-6 h-6 shrink-0" />
					<div className="flex-1 space-y-1.5">
						<div className="bg-emerald-200/70 rounded w-40 h-3.5" />
						<div className="bg-emerald-100 rounded w-32 h-2.5" />
					</div>
					<div className="bg-emerald-200/60 rounded-full w-5 h-5 shrink-0" />
				</div>

				{/* Select Quantity */}
				<div className="mt-5 mb-5">
					<div className="flex flex-wrap justify-between items-baseline gap-2 mb-2.5">
						<div className="bg-gray-200 rounded w-32 h-5" />
						<div className="bg-gray-100 rounded w-24 h-3.5" />
					</div>
					<div className="flex flex-wrap items-center gap-2.5">
						<div className="bg-[#eff9e6] border-2 border-emerald-200 rounded-[14px] w-38 h-12" />
						<div className="flex flex-wrap items-center gap-2">
							{[1, 2, 3, 4].map((qty) => (
								<div
									key={qty}
									className="bg-white border border-[#dce4d8] rounded-[14px] min-w-12 h-12"
								/>
							))}
						</div>
					</div>
				</div>

				{/* Add to Cart Button */}
				<div className="bg-emerald-200/80 mb-6 rounded-[14px] w-full h-12" />

				{/* Single-Open Collapsible Sections */}
				<div className="space-y-2.5">
					{[1, 2, 3].map((accordion) => (
						<div
							key={accordion}
							className="flex justify-between items-center bg-white p-4 border border-[#dce4d8] rounded-xl"
						>
							<div className="flex items-center gap-2.5">
								<div className="bg-emerald-100 rounded-full w-4.5 h-4.5 shrink-0" />
								<div className="bg-gray-200 rounded w-32 h-4" />
							</div>
							<div className="bg-gray-100 rounded-full w-5 h-5" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
