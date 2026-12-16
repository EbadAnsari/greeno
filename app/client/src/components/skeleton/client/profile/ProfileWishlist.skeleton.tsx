/**
 * Skeleton matching WishlistView.component.tsx inside ProfileSubpageShell.
 */
export function ProfileWishlistSkeleton() {
	return (
		<div className="gap-3.5 grid grid-cols-1 sm:grid-cols-2 animate-pulse">
			{[1, 2, 3, 4].map((card) => (
				<div
					key={card}
					className="flex flex-col justify-between bg-white p-3.5 border border-gray-100 rounded-2xl"
				>
					<div className="flex items-start gap-3">
						<div className="bg-gray-200 rounded-xl w-20 h-20 shrink-0" />
						<div className="flex-1 space-y-2 pr-6">
							<div className="bg-emerald-100 rounded-md w-14 h-4" />
							<div className="bg-gray-200 rounded w-3/4 h-4" />
							<div className="bg-gray-100 rounded w-24 h-3" />
							<div className="bg-gray-200 rounded w-16 h-4" />
						</div>
					</div>
					<div className="mt-3 pt-2 border-gray-100 border-t">
						<div className="bg-emerald-200/70 rounded-xl w-full h-9" />
					</div>
				</div>
			))}
		</div>
	);
}
