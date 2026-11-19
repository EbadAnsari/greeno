import { scrollToTop } from "@skeleton";

export function CheckoutSkeleton() {
	scrollToTop();
	return (
		<div className="bg-[#fcfcfc] mx-auto px-4 py-6 max-w-5xl min-h-screen animate-pulse">
			{/* Breadcrumb / Page Title Skeleton */}
			<div className="flex items-center gap-3 mb-6 pb-4 border-gray-100 border-b">
				<div className="bg-gray-200 rounded-full w-9 h-9 shrink-0" />
				<div className="space-y-1.5">
					<div className="bg-gray-200 rounded-md w-36 h-6" />
					<div className="bg-gray-100 rounded-md w-48 h-3.5" />
				</div>
			</div>

			{/* Checkout Main Grid */}
			<div className="items-start gap-8 grid grid-cols-1 lg:grid-cols-12">
				{/* Left Column (Address, Slots, Payment) */}
				<div className="space-y-6 lg:col-span-7 xl:col-span-8">
					{/* Delivery Address Card Skeleton */}
					<div className="space-y-4 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<div className="flex justify-between items-center">
							<div className="bg-gray-200 rounded w-36 h-5" />
							<div className="bg-gray-100 rounded w-16 h-4" />
						</div>
						<div className="space-y-2">
							<div className="bg-gray-200 rounded w-24 h-4" />
							<div className="bg-gray-100 rounded w-3/4 h-3.5" />
							<div className="bg-gray-100 rounded w-1/2 h-3.5" />
						</div>
					</div>

					{/* Delivery Slot Selection Skeleton */}
					<div className="space-y-4 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<div className="bg-gray-200 rounded w-40 h-5" />
						<div className="gap-3 grid grid-cols-1 sm:grid-cols-2">
							{[1, 2].map((slot) => (
								<div
									key={slot}
									className="space-y-2 bg-gray-50/50 p-3.5 border border-gray-100 rounded-xl"
								>
									<div className="bg-gray-200 rounded w-24 h-4" />
									<div className="bg-gray-100 rounded w-32 h-3" />
								</div>
							))}
						</div>
					</div>

					{/* Payment Options Skeleton */}
					<div className="space-y-4 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<div className="bg-gray-200 rounded w-36 h-5" />
						<div className="space-y-2.5">
							{[1, 2, 3].map((method) => (
								<div
									key={method}
									className="flex justify-between items-center p-3 border border-gray-100 rounded-xl"
								>
									<div className="flex items-center gap-3">
										<div className="bg-gray-200 rounded-full w-5 h-5" />
										<div className="bg-gray-200 rounded w-24 h-4" />
									</div>
									<div className="bg-gray-100 rounded-full w-4 h-4" />
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Right Column: Order Summary Skeleton */}
				<div className="lg:col-span-5 xl:col-span-4">
					<div className="space-y-5 bg-white shadow-xs p-5 border border-gray-100 rounded-2xl">
						<div className="bg-gray-200 rounded w-32 h-5" />

						{/* Bill details */}
						<div className="space-y-3 pt-2">
							<div className="flex justify-between items-center">
								<div className="bg-gray-100 rounded w-24 h-4" />
								<div className="bg-gray-200 rounded w-16 h-4" />
							</div>
							<div className="flex justify-between items-center">
								<div className="bg-gray-100 rounded w-20 h-4" />
								<div className="bg-gray-200 rounded w-14 h-4" />
							</div>
							<div className="flex justify-between items-center">
								<div className="bg-gray-100 rounded w-28 h-4" />
								<div className="bg-emerald-100 rounded w-12 h-4" />
							</div>
							<div className="flex justify-between items-center pt-3 border-gray-100 border-t">
								<div className="bg-gray-300 rounded w-24 h-5" />
								<div className="bg-gray-300 rounded w-20 h-5" />
							</div>
						</div>

						{/* Place order CTA */}
						<div className="bg-emerald-100 mt-4 rounded-xl w-full h-12" />
					</div>
				</div>
			</div>
		</div>
	);
}
