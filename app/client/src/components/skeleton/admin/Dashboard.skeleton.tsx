export function AdminDashboardSkeleton() {
	return (
		<div className="space-y-6 animate-pulse">
			{/* Metric KPI cards skeleton */}
			<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
				{[1, 2, 3, 4].map((i) => (
					<div
						key={i}
						className="bg-white rounded-2xl p-5 ring-1 ring-slate-100 shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] space-y-4"
					>
						<div className="flex justify-between items-start gap-3">
							<div className="space-y-2 flex-1">
								<div className="w-24 h-3.5 bg-slate-200 rounded-md" />
								<div className="w-32 h-8 bg-slate-200 rounded-lg" />
							</div>
							<div className="w-11 h-11 bg-slate-100 rounded-xl shrink-0" />
						</div>
						<div className="pt-3 border-t border-slate-100 flex justify-between items-center">
							<div className="w-24 h-3 bg-slate-100 rounded-md" />
							<div className="w-16 h-4 bg-slate-100 rounded-full" />
						</div>
					</div>
				))}
			</div>

			{/* Section Header */}
			<div className="space-y-3 pt-2">
				<div className="flex justify-between items-center">
					<div className="space-y-1.5">
						<div className="w-32 h-5 bg-slate-200 rounded-md" />
						<div className="w-60 h-3 bg-slate-100 rounded-md" />
					</div>
					<div className="w-24 h-3.5 bg-slate-100 rounded-md" />
				</div>

				{/* Table Skeleton */}
				<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] ring-1 ring-slate-100 rounded-2xl overflow-hidden">
					<div className="px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between gap-4">
						<div className="w-20 h-4 bg-slate-200 rounded-md" />
						<div className="w-28 h-4 bg-slate-200 rounded-md" />
						<div className="w-16 h-4 bg-slate-200 rounded-md" />
						<div className="w-20 h-4 bg-slate-200 rounded-md" />
						<div className="w-20 h-4 bg-slate-200 rounded-md" />
						<div className="w-20 h-4 bg-slate-200 rounded-md" />
					</div>
					<div className="divide-y divide-slate-100">
						{[1, 2, 3, 4, 5].map((row) => (
							<div
								key={row}
								className="px-6 py-4 flex items-center justify-between gap-4"
							>
								<div className="space-y-1 w-24">
									<div className="w-20 h-4 bg-slate-200 rounded-md" />
									<div className="w-14 h-3 bg-slate-100 rounded-md" />
								</div>
								<div className="space-y-1 w-28">
									<div className="w-24 h-4 bg-slate-200 rounded-md" />
									<div className="w-16 h-3 bg-slate-100 rounded-md" />
								</div>
								<div className="w-16 h-4 bg-slate-200 rounded-md" />
								<div className="w-16 h-5 bg-slate-200 rounded-md" />
								<div className="w-20 h-6 bg-slate-100 rounded-full" />
								<div className="w-20 h-8 bg-slate-100 rounded-xl" />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

