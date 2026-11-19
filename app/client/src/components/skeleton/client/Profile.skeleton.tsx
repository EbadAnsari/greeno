import { scrollToTop } from "@skeleton";

export function ProfileSkeleton() {
	scrollToTop();
	return (
		<div className="space-y-6 mx-auto pb-16 animate-pulse">
			{/* Hero Banner Skeleton */}
			<div className="relative bg-emerald-900/40 p-6 sm:p-8 rounded-3xl overflow-hidden">
				<div className="flex sm:flex-row flex-col justify-between items-start sm:items-center gap-6">
					<div className="flex items-center gap-4">
						{/* Avatar Skeleton */}
						<div className="bg-emerald-800/60 rounded-full w-16 sm:w-20 h-16 sm:h-20" />
						<div className="space-y-2">
							<div className="bg-emerald-800/60 rounded-lg w-40 sm:w-56 h-6 sm:h-7" />
							<div className="bg-emerald-800/50 rounded-md w-28 sm:w-36 h-4" />
							<div className="bg-emerald-800/40 rounded-md w-24 h-4" />
						</div>
					</div>
					{/* Action button skeleton */}
					<div className="bg-emerald-800/50 rounded-xl w-28 h-10" />
				</div>

				{/* Stat Cards Skeleton */}
				<div className="gap-3 sm:gap-4 grid grid-cols-2 sm:grid-cols-4 mt-6 pt-6 border-emerald-800/40 border-t">
					{[1, 2, 3, 4].map((i) => (
						<div
							key={i}
							className="space-y-2 bg-emerald-800/30 p-3 sm:p-4 rounded-2xl"
						>
							<div className="bg-emerald-700/50 rounded w-16 h-3" />
							<div className="bg-emerald-700/70 rounded-md w-10 h-6" />
						</div>
					))}
				</div>
			</div>

			{/* Main Content Layout Skeleton */}
			<div className="gap-6 grid grid-cols-1 md:grid-cols-12">
				{/* Sidebar Skeleton */}
				<aside className="space-y-3 md:col-span-4 lg:col-span-3">
					<div className="space-y-3 bg-white shadow-xs p-4 border border-gray-100 rounded-2xl">
						<div className="bg-gray-200 mb-4 rounded w-24 h-3" />
						{[1, 2, 3, 4, 5, 6, 7].map((i) => (
							<div
								key={i}
								className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
							>
								<div className="bg-gray-200 rounded-md w-5 h-5 shrink-0" />
								<div className="bg-gray-200 rounded w-24 h-4" />
							</div>
						))}
					</div>
				</aside>

				{/* Main Content Card Skeleton */}
				<main className="md:col-span-8 lg:col-span-9">
					<div className="space-y-6 bg-white shadow-xs p-5 sm:p-7 border border-gray-100 rounded-3xl min-h-125">
						{/* Title Header */}
						<div className="flex justify-between items-center pb-4 border-gray-100 border-b">
							<div className="space-y-2">
								<div className="bg-gray-200 rounded-lg w-36 sm:w-48 h-6" />
								<div className="bg-gray-100 rounded-md w-56 sm:w-80 h-4" />
							</div>
							<div className="bg-gray-200 rounded w-20 h-4" />
						</div>

						{/* Detail Cards */}
						<div className="gap-4 grid grid-cols-1 sm:grid-cols-2">
							{[1, 2, 3, 4].map((i) => (
								<div
									key={i}
									className="space-y-2 bg-gray-50/80 p-4 border border-gray-100 rounded-2xl"
								>
									<div className="bg-gray-200 rounded w-20 h-3" />
									<div className="bg-gray-300 rounded w-32 h-5" />
								</div>
							))}
						</div>

						{/* Additional content block placeholder */}
						<div className="space-y-3 pt-4">
							<div className="bg-gray-200 rounded w-28 h-4" />
							<div className="bg-gray-50 border border-gray-100 rounded-2xl w-full h-24" />
						</div>
					</div>
				</main>
			</div>
		</div>
	);
}
