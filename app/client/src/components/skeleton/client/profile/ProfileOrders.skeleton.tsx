/**
 * Skeleton matching OrdersView.component.tsx inside ProfileSubpageShell.
 */
export function ProfileOrdersSkeleton() {
	return (
		<div className="space-y-6 animate-pulse">
			{/* Filter Tabs & Search */}
			<div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
				<div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-2xl w-full sm:w-80 h-10">
					{[1, 2, 3, 4].map((tab) => (
						<div
							key={tab}
							className="flex-1 bg-white/80 rounded-xl h-7.5"
						/>
					))}
				</div>
				<div className="bg-gray-100 border border-gray-200 rounded-xl w-full sm:w-64 h-9.5" />
			</div>

			{/* Order Cards */}
			<div className="space-y-4">
				{[1, 2, 3].map((card) => (
					<div
						key={card}
						className="space-y-3 bg-white p-4 sm:p-5 border border-gray-200/80 rounded-2xl sm:rounded-3xl"
					>
						<div className="flex justify-between items-center gap-3">
							<div className="space-y-1.5">
								<div className="bg-gray-200 rounded w-32 h-4" />
								<div className="bg-gray-100 rounded w-24 h-3" />
							</div>
							<div className="bg-emerald-100 rounded-full w-24 h-7" />
						</div>
						<div className="flex justify-between items-center pt-3 border-gray-100 border-t">
							<div className="bg-gray-100 rounded w-36 h-3.5" />
							<div className="bg-gray-200 rounded w-16 h-5" />
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
