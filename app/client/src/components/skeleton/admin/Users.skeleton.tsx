import { scrollToTop } from "@skeleton";

export function AdminUsersSkeleton() {
	scrollToTop();
	return (
		<div className="space-y-6 animate-pulse">
			{/* Quick Filter Tabs Skeleton */}
			<div className="flex items-center gap-2 pb-1 overflow-x-auto no-scrollbar">
				{[110, 85, 80].map((width, i) => (
					<div
						key={i}
						className="bg-slate-200 rounded-full h-8 shrink-0"
						style={{ width: `${width}px` }}
					/>
				))}
			</div>

			{/* Filter Bar Skeleton */}
			<div className="flex sm:flex-row flex-col justify-between items-stretch sm:items-center gap-3 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] p-2.5 sm:p-3 rounded-2xl ring-1 ring-slate-100">
				<div className="flex flex-wrap sm:flex-nowrap flex-1 items-center gap-2">
					<div className="flex-1 bg-slate-100 rounded-xl min-w-[200px] h-9" />
					<div className="bg-slate-100 rounded-xl w-32 h-9" />
				</div>
			</div>

			{/* Users Table Skeleton */}
			<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] rounded-2xl ring-1 ring-slate-100 overflow-hidden">
				<div className="flex justify-between items-center gap-4 bg-slate-50/80 px-6 py-4 border-slate-100 border-b">
					<div className="bg-slate-200 rounded-md w-28 h-4" />
					<div className="bg-slate-200 rounded-md w-24 h-4" />
					<div className="bg-slate-200 rounded-md w-24 h-4" />
					<div className="bg-slate-200 rounded-md w-16 h-4" />
					<div className="bg-slate-200 rounded-md w-24 h-4" />
					<div className="bg-slate-200 rounded-md w-16 h-4" />
				</div>
				<div className="divide-y divide-slate-100">
					{[1, 2, 3, 4, 5, 6].map((row) => (
						<div
							key={row}
							className="flex justify-between items-center gap-4 px-6 py-3.5"
						>
							{/* Customer Avatar & Name */}
							<div className="flex items-center gap-3 w-48">
								<div className="bg-slate-200 rounded-full w-10 h-10 shrink-0" />
								<div className="flex-1 space-y-1.5 min-w-0">
									<div className="bg-slate-200 rounded-md w-28 h-4" />
									<div className="bg-slate-100 rounded-md w-16 h-3" />
								</div>
							</div>
							<div className="space-y-1 w-28">
								<div className="bg-slate-200 rounded-md w-24 h-3.5" />
								<div className="bg-slate-100 rounded-md w-20 h-3" />
							</div>
							<div className="bg-slate-100 rounded-full w-24 h-5" />
							<div className="bg-slate-100 rounded-full w-16 h-5" />
							<div className="bg-slate-100 rounded-full w-16 h-5" />
							<div className="bg-slate-100 rounded-xl w-16 h-7" />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
