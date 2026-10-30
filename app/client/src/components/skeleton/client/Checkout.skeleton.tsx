export function CheckoutSkeleton() {
	return (
		<div className="bg-[#fcfcfc] mx-auto max-w-5xl min-h-screen px-4 py-6 animate-pulse">
			{/* Breadcrumb / Page Title Skeleton */}
			<div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
				<div className="w-9 h-9 rounded-full bg-gray-200 shrink-0" />
				<div className="space-y-1.5">
					<div className="w-36 h-6 bg-gray-200 rounded-md" />
					<div className="w-48 h-3.5 bg-gray-100 rounded-md" />
				</div>
			</div>

			{/* Checkout Main Grid */}
			<div className="gap-8 grid grid-cols-1 lg:grid-cols-12 items-start">
				{/* Left Column (Address, Slots, Payment) */}
				<div className="space-y-6 lg:col-span-7 xl:col-span-8">
					{/* Delivery Address Card Skeleton */}
					<div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs space-y-4">
						<div className="flex justify-between items-center">
							<div className="w-36 h-5 bg-gray-200 rounded" />
							<div className="w-16 h-4 bg-gray-100 rounded" />
						</div>
						<div className="space-y-2">
							<div className="w-24 h-4 bg-gray-200 rounded" />
							<div className="w-3/4 h-3.5 bg-gray-100 rounded" />
							<div className="w-1/2 h-3.5 bg-gray-100 rounded" />
						</div>
					</div>

					{/* Delivery Slot Selection Skeleton */}
					<div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs space-y-4">
						<div className="w-40 h-5 bg-gray-200 rounded" />
						<div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
							{[1, 2].map((slot) => (
								<div
									key={slot}
									className="p-3.5 rounded-xl border border-gray-100 bg-gray-50/50 space-y-2"
								>
									<div className="w-24 h-4 bg-gray-200 rounded" />
									<div className="w-32 h-3 bg-gray-100 rounded" />
								</div>
							))}
						</div>
					</div>

					{/* Payment Options Skeleton */}
					<div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs space-y-4">
						<div className="w-36 h-5 bg-gray-200 rounded" />
						<div className="space-y-2.5">
							{[1, 2, 3].map((method) => (
								<div
									key={method}
									className="p-3 rounded-xl border border-gray-100 flex items-center justify-between"
								>
									<div className="flex items-center gap-3">
										<div className="w-5 h-5 rounded-full bg-gray-200" />
										<div className="w-24 h-4 bg-gray-200 rounded" />
									</div>
									<div className="w-4 h-4 rounded-full bg-gray-100" />
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Right Column: Order Summary Skeleton */}
				<div className="lg:col-span-5 xl:col-span-4">
					<div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-xs space-y-5">
						<div className="w-32 h-5 bg-gray-200 rounded" />

						{/* Bill details */}
						<div className="space-y-3 pt-2">
							<div className="flex justify-between items-center">
								<div className="w-24 h-4 bg-gray-100 rounded" />
								<div className="w-16 h-4 bg-gray-200 rounded" />
							</div>
							<div className="flex justify-between items-center">
								<div className="w-20 h-4 bg-gray-100 rounded" />
								<div className="w-14 h-4 bg-gray-200 rounded" />
							</div>
							<div className="flex justify-between items-center">
								<div className="w-28 h-4 bg-gray-100 rounded" />
								<div className="w-12 h-4 bg-emerald-100 rounded" />
							</div>
							<div className="pt-3 border-t border-gray-100 flex justify-between items-center">
								<div className="w-24 h-5 bg-gray-300 rounded" />
								<div className="w-20 h-5 bg-gray-300 rounded" />
							</div>
						</div>

						{/* Place order CTA */}
						<div className="w-full h-12 bg-emerald-100 rounded-xl mt-4" />
					</div>
				</div>
			</div>
		</div>
	);
}

