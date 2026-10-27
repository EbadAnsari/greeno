export function ProfileSkeleton() {
	return (
		<div className="space-y-6 mx-auto pb-16 max-w-5xl animate-pulse">
			{/* Hero Banner Skeleton */}
			<div className="relative bg-emerald-900/40 p-6 sm:p-8 rounded-3xl overflow-hidden">
				<div className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-6">
					<div className="flex items-center gap-4">
						{/* Avatar Skeleton */}
						<div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-800/60" />
						<div className="space-y-2">
							<div className="w-40 sm:w-56 h-6 sm:h-7 bg-emerald-800/60 rounded-lg" />
							<div className="w-28 sm:w-36 h-4 bg-emerald-800/50 rounded-md" />
							<div className="w-24 h-4 bg-emerald-800/40 rounded-md" />
						</div>
					</div>
					{/* Action button skeleton */}
					<div className="w-28 h-10 bg-emerald-800/50 rounded-xl" />
				</div>

				{/* Stat Cards Skeleton */}
				<div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6 pt-6 border-t border-emerald-800/40">
					{[1, 2, 3, 4].map((i) => (
						<div
							key={i}
							className="bg-emerald-800/30 p-3 sm:p-4 rounded-2xl space-y-2"
						>
							<div className="w-16 h-3 bg-emerald-700/50 rounded" />
							<div className="w-10 h-6 bg-emerald-700/70 rounded-md" />
						</div>
					))}
				</div>
			</div>

			{/* Main Content Layout Skeleton */}
			<div className="gap-6 grid grid-cols-1 md:grid-cols-12">
				{/* Sidebar Skeleton */}
				<aside className="space-y-3 md:col-span-4 lg:col-span-3">
					<div className="bg-white shadow-xs p-4 border border-gray-100 rounded-2xl space-y-3">
						<div className="w-24 h-3 bg-gray-200 rounded mb-4" />
						{[1, 2, 3, 4, 5, 6, 7].map((i) => (
							<div
								key={i}
								className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
							>
								<div className="w-5 h-5 bg-gray-200 rounded-md shrink-0" />
								<div className="w-24 h-4 bg-gray-200 rounded" />
							</div>
						))}
					</div>
				</aside>

				{/* Main Content Card Skeleton */}
				<main className="md:col-span-8 lg:col-span-9">
					<div className="bg-white shadow-xs p-5 sm:p-7 border border-gray-100 rounded-3xl min-h-125 space-y-6">
						{/* Title Header */}
						<div className="flex justify-between items-center pb-4 border-gray-100 border-b">
							<div className="space-y-2">
								<div className="w-36 sm:w-48 h-6 bg-gray-200 rounded-lg" />
								<div className="w-56 sm:w-80 h-4 bg-gray-100 rounded-md" />
							</div>
							<div className="w-20 h-4 bg-gray-200 rounded" />
						</div>

						{/* Detail Cards */}
						<div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
							{[1, 2, 3, 4].map((i) => (
								<div
									key={i}
									className="bg-gray-50/80 p-4 border border-gray-100 rounded-2xl space-y-2"
								>
									<div className="w-20 h-3 bg-gray-200 rounded" />
									<div className="w-32 h-5 bg-gray-300 rounded" />
								</div>
							))}
						</div>

						{/* Additional content block placeholder */}
						<div className="pt-4 space-y-3">
							<div className="w-28 h-4 bg-gray-200 rounded" />
							<div className="w-full h-24 bg-gray-50 border border-gray-100 rounded-2xl" />
						</div>
					</div>
				</main>
			</div>
		</div>
	);
}
