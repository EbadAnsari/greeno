/**
 * Skeleton matching NotificationsView.component.tsx inside ProfileSubpageShell.
 */
export function ProfileNotificationsSkeleton() {
	return (
		<div className="space-y-3 animate-pulse">
			{[1, 2, 3, 4].map((notif) => (
				<div
					key={notif}
					className="flex items-start gap-3.5 bg-white p-4 border border-gray-200 rounded-2xl"
				>
					<div className="bg-emerald-100 rounded-xl w-10 h-10 shrink-0" />
					<div className="flex-1 space-y-2">
						<div className="flex justify-between items-center gap-2">
							<div className="bg-gray-200 rounded w-44 h-3.5" />
							<div className="bg-gray-100 rounded w-16 h-3" />
						</div>
						<div className="bg-gray-100 rounded w-full h-3.5" />
						<div className="bg-gray-100 rounded w-2/3 h-3.5" />
					</div>
				</div>
			))}
		</div>
	);
}
