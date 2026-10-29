export function AdminProfileSkeleton() {
	return (
		<div className="space-y-4 animate-pulse">
			<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] ring-1 ring-slate-100 rounded-2xl p-6 max-w-2xl space-y-6">
				{/* Avatar & Header Info */}
				<div className="flex items-center gap-4 pb-6 border-b border-slate-100">
					<div className="w-16 h-16 rounded-2xl bg-slate-200 shrink-0" />
					<div className="space-y-2 flex-1">
						<div className="w-40 h-5 bg-slate-200 rounded-md" />
						<div className="w-36 h-5 bg-slate-100 rounded-full" />
					</div>
				</div>

				{/* Form Fields Skeleton */}
				<div className="space-y-4">
					{[1, 2, 3, 4, 5].map((field) => (
						<div key={field} className="space-y-2">
							<div className="w-24 h-3 bg-slate-200 rounded-md" />
							<div className="w-full h-10 bg-slate-100 rounded-xl" />
						</div>
					))}

					{/* Save Button Skeleton */}
					<div className="pt-4 border-t border-slate-100 flex justify-end">
						<div className="w-36 h-10 bg-slate-200 rounded-xl" />
					</div>
				</div>
			</div>
		</div>
	);
}

