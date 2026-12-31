export function BasketBuilderSkeleton() {
	return (
		<div
			aria-busy="true"
			aria-label="Loading basket builder"
			className="space-y-5 mx-auto animate-pulse"
		>
			{/* Hero Banner Skeleton */}
			<div className="relative flex justify-between items-center gap-2 bg-linear-to-r from-[#F0F7E6] via-[#EBF5DD] to-[#F4FAEC] px-3.5 py-2.5 border border-[#E0EBD2] rounded-2xl overflow-hidden">
				<div className="flex-1 space-y-2 min-w-0">
					<div className="flex items-center gap-1.5">
						<div className="bg-[#cde5a8] rounded-md w-36 sm:w-44 h-5.5 sm:h-6" />
						<div className="bg-[#cde5a8] rounded-full w-4 h-4 shrink-0" />
					</div>
					<div className="bg-[#dfeccf] rounded w-52 max-w-full h-3 sm:h-3.5" />
				</div>

				<div className="bg-[#dcebc9] rounded-xl w-24 min-[390px]:w-28 aspect-4/3 shrink-0" />
			</div>

			{/* Basket Category Cards Skeleton */}
			<div className="gap-1.5 sm:gap-2.5 md:gap-3 grid grid-cols-5">
				{[1, 2, 3, 4, 5].map((item) => (
					<div
						key={item}
						className="flex flex-col justify-between items-center bg-white px-1.5 sm:px-2.5 py-1.5 sm:py-2 border border-[#E6EBE2] rounded-xl min-h-15 sm:min-h-20 md:min-h-22"
					>
						<div className="flex justify-center items-center w-full max-h-8 sm:max-h-11 md:max-h-12 aspect-4/3 overflow-hidden">
							<div className="bg-secondary-subtle rounded-lg w-full max-w-10 sm:max-w-14 md:max-w-16 h-full" />
						</div>
						<div className="bg-gray-200 mt-1 rounded-sm w-10 sm:w-14 h-2.5 sm:h-3" />
					</div>
				))}
			</div>

			{/* Set Your Budget Card Skeleton */}
			<section className="bg-white shadow-[0_2px_5px_#233b1710] p-3.5 sm:p-4 border border-[#e6ebe2] rounded-2xl">
				<div className="flex flex-wrap justify-between items-baseline gap-2 mb-3">
					<div className="flex items-center gap-2">
						<div className="bg-[#cde5a8] rounded-full w-6 h-6 shrink-0" />
						<div className="bg-gray-200 rounded-md w-40 sm:w-48 h-5" />
					</div>
					<div className="bg-gray-100 rounded w-44 h-3" />
				</div>

				<div className="flex flex-wrap items-center gap-2">
					{[1, 2, 3, 4, 5, 6, 7].map((pill) => (
						<div
							key={pill}
							className="flex-1 bg-secondary-subtle border border-secondary-border rounded-full min-w-20 sm:min-w-24 h-7.5 sm:h-9"
						/>
					))}
				</div>
			</section>

			{/* Budget Overview Card Skeleton */}
			<section className="bg-white shadow-[0_2px_5px_#233b1710] p-3.5 sm:p-4 border border-[#e6ebe2] rounded-2xl">
				<div className="flex justify-between items-center gap-2">
					<div className="flex items-center gap-2">
						<div className="bg-[#cde5a8] rounded-md w-5 h-5 shrink-0" />
						<div className="bg-gray-200 rounded-md w-32 sm:w-36 h-5" />
					</div>
					<div className="bg-gray-200 rounded-md w-20 sm:w-24 h-5" />
				</div>

				<div className="bg-[#dfe7da] my-2.5 rounded-full h-2.5 overflow-hidden">
					<div className="bg-[#cde5a8] rounded-full w-1/3 h-full" />
				</div>

				<div className="flex flex-wrap justify-between items-center gap-3 mt-2.5">
					<div className="flex items-center gap-3">
						<div className="bg-gray-100 rounded w-28 h-3.5" />
						<div className="bg-[#dfeccf] rounded w-24 h-3.5" />
					</div>
					<div className="bg-[#cde5a8] rounded-xl w-32 sm:w-36 h-9" />
				</div>
			</section>

			{/* PLP Header Bar Skeleton */}
			<section className="flex flex-wrap justify-between items-center gap-2 my-4">
				<div className="space-y-1.5">
					<div className="bg-gray-200 rounded-md w-28 sm:w-32 h-6 lg:h-7" />
					<div className="bg-gray-100 rounded w-16 h-3.5" />
				</div>

				<div className="flex items-center gap-3">
					<div className="bg-gray-100 border border-gray-200/80 rounded-xl w-22 sm:w-26 h-8 sm:h-9" />
					<div className="bg-gray-100 border border-gray-200/80 rounded-xl w-18 sm:w-22 h-8 sm:h-9" />
				</div>
			</section>

			{/* Basket Product Grid Skeleton */}
			<div className="gap-3 sm:gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
				{[1, 2, 3, 4, 5, 6].map((card) => (
					<div
						key={card}
						className="flex items-center gap-3.5 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] p-3 border border-[#EAEFE4] rounded-xl sm:rounded-2xl min-w-0"
					>
						<div className="bg-gray-100 rounded-xl w-22 sm:w-24 h-20 sm:h-22 shrink-0" />

						<div className="flex flex-col flex-1 justify-between min-w-0 min-h-20">
							<div className="flex justify-between items-start gap-2">
								<div className="flex-1 space-y-1.5 min-w-0">
									<div className="bg-gray-200 rounded w-3/4 h-4" />
									<div className="bg-gray-100 rounded w-14 h-3" />
								</div>
								<div className="bg-gray-100 rounded-full w-5 h-5 shrink-0" />
							</div>

							<div className="flex justify-between items-center gap-2 mt-2">
								<div className="flex items-baseline gap-1.5">
									<div className="bg-gray-200 rounded w-12 h-4.5" />
									<div className="bg-gray-100 rounded w-8 h-3" />
								</div>
								<div className="bg-[#e8f4dc] border border-[#cde5a8] rounded-full w-16 h-7 shrink-0" />
							</div>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}
