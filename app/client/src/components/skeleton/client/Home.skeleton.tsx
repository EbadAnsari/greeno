import { scrollToTop } from "@skeleton";
import { twMerge } from "tailwind-merge";

interface BannerSkeletonProps {
	hasIcon?: boolean;
	hasSubtitle?: boolean;
	hasFeatureBadges?: boolean;
	actionWidthClass?: string;
	className?: string;
}

function BannerSkeleton({
	hasIcon = true,
	hasSubtitle = false,
	hasFeatureBadges = false,
	actionWidthClass = "w-24",
	className = "",
}: BannerSkeletonProps) {
	return (
		<section
			className={twMerge(
				"relative flex justify-between items-center gap-2.5 sm:gap-5 md:gap-4 lg:gap-6 xl:gap-8 bg-linear-to-br from-[#F4FAED] via-[#EEF7E2] to-[#E5F1D4] p-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4 lg:px-8 lg:py-4 border border-[#E2ECD5] rounded-[14px] sm:rounded-2xl min-h-26 sm:min-h-32 md:min-h-34 lg:min-h-36 overflow-hidden",
				className,
			)}
		>
			<div className="z-10 relative flex-1 sm:flex-initial pr-1 sm:pr-0 sm:max-w-xs md:max-w-sm lg:max-w-md min-w-0">
				<div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
					{hasIcon && (
						<div className="bg-[#cde5a8] rounded-md sm:rounded-lg w-3.5 sm:w-7 md:w-7.5 h-3.5 sm:h-7 md:h-7.5 shrink-0" />
					)}
					<div className="bg-[#cde5a8] rounded-md w-32 sm:w-44 md:w-48 h-4 min-[390px]:h-4.5 sm:h-5 md:h-6" />
				</div>

				{hasSubtitle && (
					<div className="bg-[#d9edc0] sm:mt-1 rounded-sm w-44 sm:w-56 md:w-52 h-3 sm:h-3.5 md:h-4" />
				)}

				{hasFeatureBadges && (
					<div className="flex flex-wrap items-center gap-2 sm:gap-2.5 md:gap-3 mt-1.5">
						{[1, 2, 3].map((badge) => (
							<div
								key={badge}
								className="flex items-center gap-1"
							>
								<div className="bg-[#cde5a8] rounded-full w-3 sm:w-3.5 h-3 sm:h-3.5 shrink-0" />
								<div className="bg-[#d9edc0] rounded-sm w-14 sm:w-18 h-2.5 sm:h-3" />
							</div>
						))}
					</div>
				)}

				<div className="bg-[#dfeccf] mt-1 sm:mt-1.5 rounded-sm w-44 sm:w-56 md:w-48 h-2.5 sm:h-3 md:h-3.5" />

				<div className="mt-2.5 sm:mt-3 md:mt-3.5">
					<div
						className={twMerge(
							"bg-[#589C23]/25 rounded-full h-6.5 sm:h-8 md:h-9 sm:w-32 md:w-36",
							actionWidthClass,
						)}
					/>
				</div>
			</div>

			<div className="hidden md:flex flex-1 justify-center items-center self-stretch min-w-0">
				<div className="bg-[#e3f0d3]/60 rounded-full w-3/4 h-16" />
			</div>

			<div className="z-10 relative flex justify-end sm:justify-center items-center w-28.5 min-[360px]:w-32 min-[390px]:w-35.5 sm:w-40 md:w-38 lg:w-44 xl:w-48 shrink-0">
				<div className="bg-[#dcebc9] rounded-xl sm:rounded-2xl w-full max-w-35.5 sm:max-w-38 md:max-w-38 lg:max-w-44 h-20 min-[390px]:h-22 sm:h-24 md:h-26 lg:h-28" />
			</div>
		</section>
	);
}

function ProductSectionSkeleton({
	titleWidthClass = "w-36",
	className = "",
}: {
	titleWidthClass?: string;
	className?: string;
}) {
	return (
		<section className={className}>
			<div className="flex justify-between items-center gap-3 mb-2.5 sm:mb-3.5 md:mb-4">
				<div className="flex items-center gap-2 sm:gap-2.5 md:gap-3">
					<div className="bg-[#dfeccf] rounded-lg md:rounded-xl w-4 sm:w-8 md:w-9 h-4 sm:h-8 md:h-9 shrink-0" />
					<div className="space-y-1">
						<div
							className={twMerge(
								"bg-gray-200 rounded-md h-4.5 sm:h-5 md:h-6",
								titleWidthClass,
							)}
						/>
						<div className="bg-gray-100 rounded-sm w-44 sm:w-56 h-3 sm:h-3.5" />
					</div>
				</div>
			</div>

			<div className="gap-2.5 sm:gap-3 md:gap-3.5 xl:gap-4 grid grid-flow-col auto-cols-[calc((100%-1.25rem)/3.25)] min-[480px]:auto-cols-[calc((100%-1.875rem)/4)] sm:auto-cols-[calc((100%-2.25rem)/4)] md:auto-cols-[calc((100%-3.5rem)/5)] lg:auto-cols-[calc((100%-4.375rem)/6)] xl:auto-cols-[calc((100%-5rem)/6)] pb-1 overflow-hidden">
				{[1, 2, 3, 4, 5, 6].map((item) => (
					<article
						key={item}
						className="flex flex-col justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] p-1.5 border border-[#EAEFE4] rounded-xl w-24 min-[385px]:w-auto min-[385px]:min-w-0 shrink-0"
					>
						<div>
							<div className="flex items-center mb-0.5">
								<div className="bg-[#E8F4DC] rounded-sm w-11 h-3.5" />
							</div>
							<div className="bg-gray-100 rounded-md w-full aspect-4/3" />
						</div>

						<div className="mt-1">
							<div className="bg-gray-200 rounded w-4/5 h-3.5" />
							<div className="bg-gray-100 mt-1 rounded w-1/2 h-2.5" />

							<div className="flex items-baseline gap-1 mt-1 mb-1">
								<div className="bg-gray-200 rounded w-9 h-3.5" />
								<div className="bg-gray-100 rounded w-6 h-2.5" />
							</div>

							<div className="bg-secondary-subtle border border-secondary-border rounded-lg w-full h-6.5" />
						</div>
					</article>
				))}
			</div>
		</section>
	);
}

function CategoryBannerSkeleton() {
	return (
		<section>
			<div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 mb-2 sm:mb-3 md:mb-3.5">
				<span className="bg-[#4B8B20]/40 rounded-full w-0.75 sm:w-1 h-4 sm:h-5 md:h-6 lg:h-6.5" />
				<div className="bg-gray-200 rounded-md w-36 sm:w-44 md:w-48 h-4.5 sm:h-5 md:h-6" />
			</div>

			<div className="gap-1.5 sm:gap-3 md:gap-4 lg:gap-5 grid grid-cols-5">
				{[1, 2, 3, 4, 5].map((item) => (
					<div
						key={item}
						className="flex flex-col justify-between items-center bg-[#FAFDF8] px-1 sm:px-2.5 md:px-3.5 lg:px-4 py-1.5 sm:py-3 md:py-3.5 lg:py-4 border border-[#EDF2E7] rounded-xl sm:rounded-2xl min-h-17 sm:min-h-28 md:min-h-34 lg:min-h-38"
					>
						<div className="flex justify-center items-center w-full max-h-11 sm:max-h-16 md:max-h-20 lg:max-h-24 aspect-4/3 overflow-hidden">
							<div className="bg-secondary-subtle rounded-lg sm:rounded-xl w-full max-w-12 sm:max-w-22 md:max-w-28 lg:max-w-32 h-full max-h-10 sm:max-h-15 md:max-h-18 lg:max-h-22" />
						</div>
						<div className="bg-gray-200 mt-1 sm:mt-2 md:mt-2.5 rounded-sm w-10 sm:w-16 md:w-20 h-2.5 min-[380px]:h-3 sm:h-3.5 md:h-4" />
					</div>
				))}
			</div>
		</section>
	);
}

function SupportBannerSkeleton() {
	return (
		<section>
			<div className="bg-[#FAFDF8] px-2.5 sm:px-5 md:px-7 lg:px-8 py-2 sm:py-3.5 md:py-4 lg:py-4.5 border border-[#EAEFE4] rounded-xl sm:rounded-2xl">
				<div className="flex min-[375px]:flex-row flex-col min-[375px]:justify-between min-[375px]:items-center gap-2 sm:gap-4 md:gap-6">
					<div className="flex items-center gap-2 sm:gap-3 md:gap-3.5 min-w-0">
						<div className="bg-[#dfeccf] rounded-md sm:rounded-xl md:rounded-2xl w-5 sm:w-9.5 md:w-11 lg:w-11.5 h-5 sm:h-9.5 md:h-11 lg:h-11.5 shrink-0" />
						<div className="space-y-1 sm:space-y-1.5 min-w-0">
							<div className="bg-gray-200 rounded-sm w-28 sm:w-40 md:w-48 h-3.5 sm:h-4.5 md:h-5" />
							<div className="bg-gray-100 rounded-sm w-44 sm:w-56 md:w-64 max-w-full h-2.5 sm:h-3 md:h-3.5" />
						</div>
					</div>

					<div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 pl-7 min-[375px]:pl-0 shrink-0">
						<div className="bg-white border border-[#D4E2C4] rounded-full w-22 sm:w-28 md:w-32 h-7 sm:h-9 md:h-10" />
						<div className="bg-white border border-[#D4E2C4] rounded-full w-16 sm:w-22 md:w-24 h-7 sm:h-9 md:h-10" />
					</div>
				</div>
			</div>
		</section>
	);
}

export function HomeSkeleton() {
	scrollToTop();

	return (
		<div
			aria-busy="true"
			aria-label="Loading home page"
			className="space-y-6 animate-pulse"
		>
			{/* Catering Solutions Banner */}
			<BannerSkeleton hasIcon hasSubtitle actionWidthClass="w-20" />

			{/* Great Deals Today Product Strip */}
			<ProductSectionSkeleton
				titleWidthClass="w-36"
				className="md:my-16"
			/>

			{/* Shop by Category */}
			<CategoryBannerSkeleton />

			{/* Build Your Basket Banner */}
			<BannerSkeleton hasIcon actionWidthClass="w-28" />

			{/* Ready to Cook Product Strip */}
			<ProductSectionSkeleton
				titleWidthClass="w-32"
				className="md:my-16"
			/>

			{/* Bulk Order Banner */}
			<BannerSkeleton
				hasIcon={false}
				hasFeatureBadges
				actionWidthClass="w-32"
				className="flex-row-reverse *:first:pl-1 *:first:pr-0 sm:*:first:pl-0 *:last:justify-start sm:*:last:justify-center"
			/>

			{/* Support Banner */}
			<SupportBannerSkeleton />
		</div>
	);
}
