export function AdminUsersSkeleton() {
	return (
		<div className="space-y-6 animate-pulse">
			{/* Quick Filter Tabs Skeleton */}
			<div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
				{[110, 85, 80].map((width, i) => (
					<div
						key={i}
						className="h-8 bg-slate-200 rounded-full shrink-0"
						style={{ width: `${width}px` }}
					/>
				))}
			</div>

			{/* Filter Bar Skeleton */}
			<div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white p-2.5 sm:p-3 rounded-2xl shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] ring-1 ring-slate-100">
				<div className="flex flex-1 items-center gap-2 flex-wrap sm:flex-nowrap">
					<div className="flex-1 min-w-[200px] h-9 bg-slate-100 rounded-xl" />
					<div className="w-32 h-9 bg-slate-100 rounded-xl" />
				</div>
			</div>

			{/* Users Table Skeleton */}
			<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] ring-1 ring-slate-100 rounded-2xl overflow-hidden">
				<div className="px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between gap-4">
					<div className="w-28 h-4 bg-slate-200 rounded-md" />
					<div className="w-24 h-4 bg-slate-200 rounded-md" />
					<div className="w-24 h-4 bg-slate-200 rounded-md" />
					<div className="w-16 h-4 bg-slate-200 rounded-md" />
					<div className="w-24 h-4 bg-slate-200 rounded-md" />
					<div className="w-16 h-4 bg-slate-200 rounded-md" />
				</div>
				<div className="divide-y divide-slate-100">
					{[1, 2, 3, 4, 5, 6].map((row) => (
						<div
							key={row}
							className="px-6 py-3.5 flex items-center justify-between gap-4"
						>
							{/* Customer Avatar & Name */}
							<div className="flex items-center gap-3 w-48">
								<div className="w-10 h-10 rounded-full bg-slate-200 shrink-0" />
								<div className="space-y-1.5 flex-1 min-w-0">
									<div className="w-28 h-4 bg-slate-200 rounded-md" />
									<div className="w-16 h-3 bg-slate-100 rounded-md" />
								</div>
							</div>
							<div className="space-y-1 w-28">
								<div className="w-24 h-3.5 bg-slate-200 rounded-md" />
								<div className="w-20 h-3 bg-slate-100 rounded-md" />
							</div>
							<div className="w-24 h-5 bg-slate-100 rounded-full" />
							<div className="w-16 h-5 bg-slate-100 rounded-full" />
							<div className="w-16 h-5 bg-slate-100 rounded-full" />
							<div className="w-16 h-7 bg-slate-100 rounded-xl" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
