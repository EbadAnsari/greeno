/**
 * Skeleton matching AddressesView.component.tsx inside ProfileSubpageShell.
 */
export function ProfileAddressesSkeleton() {
	return (
		<div className="space-y-4 animate-pulse">
			<div className="space-y-3">
				{[1, 2].map((item) => (
					<div
						key={item}
						className="space-y-2.5 bg-gray-50/80 p-4 border border-gray-200/80 rounded-2xl"
					>
						<div className="flex justify-between items-center">
							<div className="flex items-center gap-2">
								<div className="bg-emerald-100 rounded-md w-14 h-5" />
								<div className="bg-gray-200 rounded w-28 h-4" />
							</div>
							<div className="bg-gray-200 rounded-lg w-14 h-6" />
						</div>
						<div className="bg-gray-200/80 rounded w-3/4 h-3.5" />
						<div className="bg-gray-100 rounded w-1/2 h-3" />
					</div>
				))}
				<div className="bg-emerald-50/40 border-2 border-emerald-200 border-dashed rounded-2xl w-full h-12" />
			</div>

			<div className="bg-gray-50 p-3.5 border border-gray-100 rounded-2xl h-14" />
		</div>
	);
}
