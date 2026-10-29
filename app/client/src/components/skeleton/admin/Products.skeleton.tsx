export function AdminProductsSkeleton() {
	return (
		<div className="space-y-6 animate-pulse">
			{/* Filter Bar Skeleton */}
			<div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-2.5 sm:p-3 rounded-2xl shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] ring-1 ring-slate-100">
				<div className="flex flex-1 items-center gap-2 flex-wrap sm:flex-nowrap">
					<div className="flex-1 min-w-[200px] h-9 bg-slate-100 rounded-xl" />
					<div className="w-32 h-9 bg-slate-100 rounded-xl" />
					<div className="w-32 h-9 bg-slate-100 rounded-xl" />
				</div>
				<div className="w-32 h-9 bg-slate-200 rounded-xl shrink-0" />
			</div>

			{/* Table Skeleton */}
			<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] ring-1 ring-slate-100 rounded-2xl overflow-hidden">
				<div className="px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between gap-4">
					<div className="w-36 h-4 bg-slate-200 rounded-md" />
					<div className="w-20 h-4 bg-slate-200 rounded-md" />
					<div className="w-16 h-4 bg-slate-200 rounded-md" />
					<div className="w-20 h-4 bg-slate-200 rounded-md" />
					<div className="w-20 h-4 bg-slate-200 rounded-md" />
					<div className="w-24 h-4 bg-slate-200 rounded-md" />
				</div>
				<div className="divide-y divide-slate-100">
					{[1, 2, 3, 4, 5, 6].map((row) => (
						<div
							key={row}
							className="px-6 py-3.5 flex items-center justify-between gap-4"
						>
							{/* Product Thumbnail & Details */}
							<div className="flex items-center gap-3 w-48">
								<div className="w-12 h-12 rounded-xl bg-slate-200 shrink-0" />
								<div className="space-y-1.5 flex-1 min-w-0">
									<div className="w-28 h-4 bg-slate-200 rounded-md" />
									<div className="w-20 h-3 bg-slate-100 rounded-md" />
								</div>
							</div>
							<div className="w-20 h-4 bg-slate-200 rounded-md" />
							<div className="w-16 h-4 bg-slate-200 rounded-md" />
							<div className="w-20 h-6 bg-slate-100 rounded-full" />
							<div className="w-20 h-6 bg-slate-100 rounded-full" />
							<div className="flex items-center gap-2">
								<div className="w-16 h-7 bg-slate-100 rounded-lg" />
								<div className="w-7 h-7 bg-slate-100 rounded-lg" />
								<div className="w-7 h-7 bg-slate-100 rounded-lg" />
								<div className="w-7 h-7 bg-slate-100 rounded-lg" />
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

