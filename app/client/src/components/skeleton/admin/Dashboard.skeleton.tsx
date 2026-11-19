import { scrollToTop } from "@skeleton";

export function AdminDashboardSkeleton() {
	scrollToTop();
	return (
		<div className="space-y-6 animate-pulse">
			{/* Metric KPI cards skeleton */}
			<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
				{[1, 2, 3, 4].map((i) => (
					<div
						key={i}
						className="space-y-4 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] p-5 rounded-2xl ring-1 ring-slate-100"
					>
						<div className="flex justify-between items-start gap-3">
							<div className="flex-1 space-y-2">
								<div className="bg-slate-200 rounded-md w-24 h-3.5" />
								<div className="bg-slate-200 rounded-lg w-32 h-8" />
							</div>
							<div className="bg-slate-100 rounded-xl w-11 h-11 shrink-0" />
						</div>
						<div className="flex justify-between items-center pt-3 border-slate-100 border-t">
							<div className="bg-slate-100 rounded-md w-24 h-3" />
							<div className="bg-slate-100 rounded-full w-16 h-4" />
						</div>
					</div>
				))}
			</div>

			{/* Section Header */}
			<div className="space-y-3 pt-2">
				<div className="flex justify-between items-center">
					<div className="space-y-1.5">
						<div className="bg-slate-200 rounded-md w-32 h-5" />
						<div className="bg-slate-100 rounded-md w-60 h-3" />
					</div>
					<div className="bg-slate-100 rounded-md w-24 h-3.5" />
				</div>

				{/* Table Skeleton */}
				<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] rounded-2xl ring-1 ring-slate-100 overflow-hidden">
					<div className="flex justify-between items-center gap-4 bg-slate-50/80 px-6 py-4 border-slate-100 border-b">
						<div className="bg-slate-200 rounded-md w-20 h-4" />
						<div className="bg-slate-200 rounded-md w-28 h-4" />
						<div className="bg-slate-200 rounded-md w-16 h-4" />
						<div className="bg-slate-200 rounded-md w-20 h-4" />
						<div className="bg-slate-200 rounded-md w-20 h-4" />
						<div className="bg-slate-200 rounded-md w-20 h-4" />
					</div>
					<div className="divide-y divide-slate-100">
						{[1, 2, 3, 4, 5].map((row) => (
							<div
								key={row}
								className="flex justify-between items-center gap-4 px-6 py-4"
							>
								<div className="space-y-1 w-24">
									<div className="bg-slate-200 rounded-md w-20 h-4" />
									<div className="bg-slate-100 rounded-md w-14 h-3" />
								</div>
								<div className="space-y-1 w-28">
									<div className="bg-slate-200 rounded-md w-24 h-4" />
									<div className="bg-slate-100 rounded-md w-16 h-3" />
								</div>
								<div className="bg-slate-200 rounded-md w-16 h-4" />
								<div className="bg-slate-200 rounded-md w-16 h-5" />
								<div className="bg-slate-100 rounded-full w-20 h-6" />
								<div className="bg-slate-100 rounded-xl w-20 h-8" />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
