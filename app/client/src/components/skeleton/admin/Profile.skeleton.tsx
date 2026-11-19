import { scrollToTop } from "@skeleton";

export function AdminProfileSkeleton() {
	scrollToTop();
	return (
		<div className="space-y-4 animate-pulse">
			<div className="space-y-6 bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03)] p-6 rounded-2xl ring-1 ring-slate-100 max-w-2xl">
				{/* Avatar & Header Info */}
				<div className="flex items-center gap-4 pb-6 border-slate-100 border-b">
					<div className="bg-slate-200 rounded-2xl w-16 h-16 shrink-0" />
					<div className="flex-1 space-y-2">
						<div className="bg-slate-200 rounded-md w-40 h-5" />
						<div className="bg-slate-100 rounded-full w-36 h-5" />
					</div>
				</div>

				{/* Form Fields Skeleton */}
				<div className="space-y-4">
					{[1, 2, 3, 4, 5].map((field) => (
						<div key={field} className="space-y-2">
							<div className="bg-slate-200 rounded-md w-24 h-3" />
							<div className="bg-slate-100 rounded-xl w-full h-10" />
						</div>
					))}

					{/* Save Button Skeleton */}
					<div className="flex justify-end pt-4 border-slate-100 border-t">
						<div className="bg-slate-200 rounded-xl w-36 h-10" />
					</div>
				</div>
			</div>
		</div>
	);
}
