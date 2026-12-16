/**
 * Skeleton matching CouponsView.component.tsx inside ProfileSubpageShell.
 */
export function ProfileOffersSkeleton() {
	return (
		<div className="space-y-3 animate-pulse">
			{[1, 2, 3, 4].map((coupon) => (
				<div
					key={coupon}
					className="relative flex sm:flex-row flex-col justify-between sm:items-center gap-3 bg-white p-4 border border-gray-200 rounded-2xl overflow-hidden"
				>
					<div className="top-0 bottom-0 left-0 absolute bg-emerald-200 w-1.5" />
					<div className="flex-1 space-y-2 pl-2">
						<div className="flex items-center gap-2">
							<div className="bg-emerald-100 rounded-md w-20 h-4" />
							<div className="bg-gray-100 rounded w-20 h-3" />
						</div>
						<div className="bg-gray-200 rounded w-56 max-w-full h-4" />
						<div className="bg-gray-100 rounded w-72 max-w-full h-3.5" />
						<div className="bg-gray-100 rounded w-28 h-3" />
					</div>
					<div className="flex sm:flex-col justify-between sm:justify-center items-center gap-2 pt-2 sm:pt-0 sm:pl-4 border-gray-200 border-t sm:border-t-0 sm:border-l border-dashed">
						<div className="bg-emerald-50 rounded-xl w-24 h-7.5" />
						<div className="bg-emerald-200/70 rounded-xl w-26 h-8.5" />
					</div>
				</div>
			))}
		</div>
	);
}
