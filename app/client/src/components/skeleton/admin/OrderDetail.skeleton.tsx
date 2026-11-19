import { scrollToTop } from "@skeleton";

export function AdminOrderDetailSkeleton() {
	scrollToTop();
	return (
		<div className="space-y-6 animate-pulse">
			{/* Top Action Bar Skeleton */}
			<div className="flex sm:flex-row flex-col justify-between sm:items-center gap-4">
				<div className="bg-slate-200 rounded-md w-28 h-5" />
				<div className="bg-white shadow-xs rounded-2xl ring-1 ring-slate-100 w-48 h-10" />
			</div>

			<div className="gap-6 grid grid-cols-1 lg:grid-cols-3">
				{/* Left Column: Items and Customer Info */}
				<div className="space-y-6 lg:col-span-2">
					{/* Items List Skeleton */}
					<div className="space-y-4 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] p-6 rounded-2xl ring-1 ring-slate-100">
						<div className="bg-slate-200 rounded-md w-32 h-4" />
						<div className="divide-y divide-slate-100">
							{[1, 2, 3].map((item) => (
								<div
									key={item}
									className="flex justify-between items-center gap-4 py-3.5 first:pt-0 last:pb-0"
								>
									<div className="flex items-center gap-3">
										<div className="bg-slate-200 rounded-xl w-12 h-12 shrink-0" />
										<div className="space-y-1.5">
											<div className="bg-slate-200 rounded-md w-36 h-4" />
											<div className="bg-slate-100 rounded-md w-24 h-3" />
										</div>
									</div>
									<div className="space-y-1.5 text-right">
										<div className="bg-slate-200 ml-auto rounded-md w-16 h-4" />
										<div className="bg-slate-100 ml-auto rounded-md w-12 h-3" />
									</div>
								</div>
							))}
						</div>
					</div>

					{/* Delivery Information Card Skeleton */}
					<div className="space-y-4 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] p-6 rounded-2xl ring-1 ring-slate-100">
						<div className="bg-slate-200 rounded-md w-44 h-4" />
						<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 pt-2">
							<div className="space-y-1.5">
								<div className="bg-slate-100 rounded-md w-24 h-3" />
								<div className="bg-slate-200 rounded-md w-32 h-4" />
							</div>
							<div className="space-y-1.5">
								<div className="bg-slate-100 rounded-md w-24 h-3" />
								<div className="bg-slate-200 rounded-md w-28 h-4" />
							</div>
							<div className="space-y-1.5 sm:col-span-2 pt-2 border-slate-100 border-t">
								<div className="bg-slate-100 rounded-md w-28 h-3" />
								<div className="bg-slate-200 rounded-md w-4/5 h-4" />
							</div>
							<div className="space-y-1.5 pt-2 border-slate-100 border-t">
								<div className="bg-slate-100 rounded-md w-24 h-3" />
								<div className="bg-slate-200 rounded-md w-32 h-4" />
							</div>
							<div className="space-y-1.5 pt-2 border-slate-100 border-t">
								<div className="bg-slate-100 rounded-md w-24 h-3" />
								<div className="bg-slate-200 rounded-md w-28 h-4" />
							</div>
						</div>
					</div>
				</div>

				{/* Right Column: Pricing & Timeline Summary */}
				<div className="space-y-6">
					{/* Pricing Breakdown Card Skeleton */}
					<div className="space-y-4 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] p-6 rounded-2xl ring-1 ring-slate-100">
						<div className="flex justify-between items-center">
							<div className="bg-slate-200 rounded-md w-32 h-4" />
							<div className="bg-slate-100 rounded-full w-14 h-5" />
						</div>
						<div className="space-y-3 pt-2 border-slate-100 border-t">
							<div className="flex justify-between">
								<div className="bg-slate-100 rounded-md w-20 h-3.5" />
								<div className="bg-slate-200 rounded-md w-16 h-3.5" />
							</div>
							<div className="flex justify-between">
								<div className="bg-slate-100 rounded-md w-24 h-3.5" />
								<div className="bg-slate-200 rounded-md w-12 h-3.5" />
							</div>
							<div className="flex justify-between pt-3 border-slate-100 border-t">
								<div className="bg-slate-200 rounded-md w-24 h-5" />
								<div className="bg-slate-200 rounded-md w-20 h-5" />
							</div>
						</div>
					</div>

					{/* Order Identifier Card */}
					<div className="space-y-2 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] p-5 rounded-2xl ring-1 ring-slate-100">
						<div className="bg-slate-200 rounded-md w-28 h-3.5" />
						<div className="bg-slate-100 rounded-md w-48 h-3" />
					</div>
				</div>
			</div>
		</div>
	);
}
