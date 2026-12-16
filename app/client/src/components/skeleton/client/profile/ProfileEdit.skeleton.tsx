/**
 * Skeleton matching Edit.component.tsx inside ProfileSubpageShell.
 */
export function ProfileEditSkeleton() {
	return (
		<div className="space-y-4 animate-pulse">
			{[1, 2, 3, 4].map((field) => (
				<div key={field} className="space-y-1.5">
					<div className="bg-gray-200 rounded w-28 h-3" />
					<div className="bg-gray-100 border border-gray-200 rounded-xl w-full h-11.5" />
				</div>
			))}

			<div className="flex items-center gap-2 pt-2">
				<div className="bg-gray-100 rounded-2xl w-1/2 h-11" />
				<div className="bg-emerald-200/70 rounded-2xl w-1/2 h-11" />
			</div>
		</div>
	);
}
