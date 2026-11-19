import { scrollToTop } from "@skeleton";

export function CartSkeleton() {
	scrollToTop();
	return (
		<div className="mx-auto max-w-5xl animate-pulse">
			{/* Breadcrumb / Top Bar Skeleton */}
			<div className="flex justify-between items-center mb-6 pb-4 border-gray-100 border-b">
				<div className="flex items-center gap-3">
					<div className="bg-gray-200 rounded-full w-9 h-9 shrink-0" />
					<div className="space-y-1.5">
						<div className="flex items-center gap-2">
							<div className="bg-gray-200 rounded-lg w-32 sm:w-40 h-6" />
							<div className="bg-gray-100 rounded-full w-14 h-5" />
						</div>
						<div className="bg-gray-100 rounded-md w-48 sm:w-64 h-3.5" />
					</div>
				</div>
				<div className="bg-gray-100 rounded-lg w-20 h-7" />
			</div>

			{/* Free Delivery Banner Progress Skeleton */}
			<div className="bg-emerald-50/60 shadow-xs mb-6 p-4 border border-emerald-100/60 rounded-2xl">
				<div className="flex justify-between items-center mb-2.5">
					<div className="bg-emerald-100/80 rounded-md w-56 h-4" />
					<div className="bg-emerald-100/80 rounded-md w-8 h-4" />
				</div>
				<div className="bg-emerald-100/60 rounded-full w-full h-2 overflow-hidden">
					<div className="bg-emerald-200 rounded-full w-2/3 h-full" />
				</div>
			</div>

			{/* Layout: Main Items + Order Summary */}
			<div className="items-start gap-8 grid grid-cols-1 lg:grid-cols-12">
				{/* Items List (Left Column) */}
				<div className="space-y-4 lg:col-span-7 xl:col-span-8">
					<div className="bg-white shadow-xs border border-gray-100 rounded-2xl divide-y divide-gray-100 overflow-hidden">
						{[1, 2, 3].map((item) => (
							<div
								key={item}
								className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-4 p-4 sm:p-5"
							>
								{/* Product details & image */}
								<div className="flex flex-1 items-center gap-4 w-full sm:w-auto min-w-0">
									<div className="bg-gray-100 border border-gray-100 rounded-xl w-20 sm:w-22 h-20 sm:h-22 shrink-0" />

									<div className="flex-1 space-y-2 min-w-0">
										<div className="flex items-center gap-2">
											<div className="bg-gray-100 rounded-md w-16 h-4" />
											<div className="bg-gray-100 rounded-md w-14 h-4" />
										</div>

										<div className="bg-gray-200 rounded-md w-3/4 sm:w-1/2 h-5" />

										<div className="bg-gray-100 rounded-md w-16 h-3" />

										{/* Price breakdown */}
										<div className="flex items-center gap-2 pt-1">
											<div className="bg-gray-200 rounded-md w-12 h-5" />
											<div className="bg-gray-100 rounded-md w-10 h-3.5" />
											<div className="bg-gray-200 rounded-md w-14 h-4" />
										</div>
									</div>
								</div>

								{/* Action buttons (Quantity controls, wishlist & remove) */}
								<div className="flex justify-between sm:justify-end items-center gap-4 pt-2 sm:pt-0 border-gray-100 border-t sm:border-t-0 w-full sm:w-auto">
									{/* Stepper */}
									<div className="bg-gray-100 border border-gray-200/60 rounded-full w-24 h-9" />

									{/* Action Icons */}
									<div className="flex items-center gap-1">
										<div className="bg-gray-100 rounded-full w-9 h-9" />
										<div className="bg-gray-100 rounded-full w-9 h-9" />
									</div>
								</div>
							</div>
						))}
					</div>

					{/* Delivery Slot Info Banner Skeleton */}
					<div className="space-y-3 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<div className="flex justify-between items-center">
							<div className="bg-gray-100 rounded-md w-28 h-3.5" />
							<div className="bg-emerald-50 rounded-full w-36 h-5" />
						</div>
						<div className="flex items-start gap-3 bg-emerald-50/40 p-4 border border-emerald-100/70 rounded-xl">
							<div className="bg-emerald-100 mt-0.5 rounded-full w-6 h-6 shrink-0" />
							<div className="flex-1 space-y-1.5">
								<div className="bg-gray-200 rounded-md w-56 h-4" />
								<div className="bg-emerald-100/70 rounded-md w-48 h-3" />
								<div className="bg-gray-100 rounded-md w-40 h-3" />
							</div>
						</div>
					</div>
				</div>

				{/* Order Summary & Checkout Card (Right Column) */}
				<div className="space-y-5 lg:col-span-5 xl:col-span-4">
					<div className="space-y-3.5 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<div className="bg-gray-100 rounded-md w-24 h-3.5" />

						<div className="space-y-3 pt-1 text-xs">
							<div className="flex justify-between">
								<div className="bg-gray-100 rounded-md w-28 h-3.5" />
								<div className="bg-gray-200 rounded-md w-12 h-3.5" />
							</div>

							<div className="flex justify-between">
								<div className="bg-emerald-100/60 rounded-md w-32 h-3.5" />
								<div className="bg-emerald-200/80 rounded-md w-10 h-3.5" />
							</div>

							<div className="flex justify-between">
								<div className="bg-gray-100 rounded-md w-32 h-3.5" />
								<div className="bg-gray-200 rounded-md w-10 h-3.5" />
							</div>

							<div className="flex justify-between items-baseline pt-3 border-gray-100 border-t">
								<div className="space-y-1">
									<div className="bg-gray-200 rounded-md w-12 h-4" />
									<div className="bg-gray-100 rounded-md w-44 h-2.5" />
								</div>
								<div className="bg-[#2e7d32]/20 rounded-md w-16 h-6" />
							</div>
						</div>

						{/* Checkout CTA Button */}
						<div className="bg-gray-200 mt-4 rounded-xl w-full h-13" />

						<div className="flex justify-center items-center gap-2 pt-2">
							<div className="bg-gray-100 rounded-full w-4 h-4" />
							<div className="bg-gray-100 rounded-md w-48 h-3" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
