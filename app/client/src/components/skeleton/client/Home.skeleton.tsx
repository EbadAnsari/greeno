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
				"relative flex justify-between items-center gap-2.5 bg-linear-to-br from-[#F4FAED] to-[#EAF3DD] p-3 border border-[#E2ECD5] rounded-[14px] min-h-26 overflow-hidden",
				className,
			)}
		>
			<div className="z-10 relative flex-1 pr-1 min-w-0">
				<div className="flex items-center gap-1.5 mb-0.5">
					{hasIcon && (
						<div className="bg-[#cde5a8] rounded-md w-3.5 h-3.5 shrink-0" />
					)}
					<div className="bg-[#cde5a8] rounded-md w-32 sm:w-40 h-4 min-[390px]:h-4.5" />
				</div>

				{hasSubtitle && (
					<div className="bg-[#d9edc0] rounded-sm w-44 sm:w-56 h-3" />
				)}

				{hasFeatureBadges && (
					<div className="flex flex-wrap items-center gap-2 mt-1.5">
						{[1, 2, 3].map((badge) => (
							<div
								key={badge}
								className="flex items-center gap-1"
							>
								<div className="bg-[#cde5a8] rounded-full w-3 h-3 shrink-0" />
								<div className="bg-[#d9edc0] rounded-sm w-14 h-2.5" />
							</div>
						))}
					</div>
				)}

				<div className="bg-[#dfeccf] mt-1 rounded-sm w-44 sm:w-60 h-2.5" />

				<div className="mt-2.5">
					<div
						className={twMerge(
							"bg-[#589C23]/25 rounded-full h-6.5",
							actionWidthClass,
						)}
					/>
				</div>
			</div>

			<div className="z-10 relative flex justify-end items-center w-28.5 min-[360px]:w-32 min-[390px]:w-35.5 shrink-0">
				<div className="bg-[#dcebc9] rounded-xl w-full max-w-35.5 h-20 min-[390px]:h-22" />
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
			<div className="flex items-center gap-1.5 mb-1.5">
				<div className="bg-[#dfeccf] rounded w-4 h-4 shrink-0" />
				<div
					className={twMerge(
						"bg-gray-200 rounded-md h-4.5",
						titleWidthClass,
					)}
				/>
			</div>

			<div className="gap-3 sm:gap-4 grid grid-flow-col auto-cols-[calc((100%-0.75rem)/4)] md:auto-cols-[calc((100%-3rem)/4)] pb-2 overflow-hidden">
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
			<div className="flex items-center gap-2 mb-1.5">
				<span className="bg-[#4B8B20]/40 rounded-full w-0.75 h-3.75" />
				<div className="bg-gray-200 rounded-md w-36 h-4.5" />
			</div>

			<div className="gap-1.5 grid grid-cols-5">
				{[1, 2, 3, 4, 5].map((item) => (
					<div
						key={item}
						className="flex flex-col justify-between items-center bg-[#FAFDF8] px-1 py-1.5 border border-[#EDF2E7] rounded-xl min-h-17"
					>
						<div className="flex justify-center items-center w-full max-h-11 aspect-4/3 overflow-hidden">
							<div className="bg-secondary-subtle rounded-lg w-full max-w-12 h-full max-h-10" />
						</div>
						<div className="bg-gray-200 mt-1 rounded-sm w-10 sm:w-14 h-2.5 min-[380px]:h-3" />
					</div>
				))}
			</div>
		</section>
	);
}

function SupportBannerSkeleton() {
	return (
		<section>
			<div className="space-y-1.5 bg-[#FAFDF8] px-2.5 py-2 border border-[#EAEFE4] rounded-xl">
				<div className="flex min-[375px]:flex-row flex-col min-[375px]:justify-between min-[375px]:items-center gap-2">
					<div className="flex items-center gap-2 min-w-0">
						<div className="bg-[#dfeccf] rounded-md w-5 h-5 shrink-0" />
						<div className="space-y-1 min-w-0">
							<div className="bg-gray-200 rounded-sm w-28 h-3.5" />
							<div className="bg-gray-100 rounded-sm w-44 max-w-full h-2.5" />
						</div>
					</div>

					<div className="flex items-center gap-1.5 pl-7 min-[375px]:pl-0 shrink-0">
						<div className="bg-white border border-[#D4E2C4] rounded-full w-22 h-7" />
						<div className="bg-white border border-[#D4E2C4] rounded-full w-16 h-7" />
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
				className="flex-row-reverse *:first:flex-none *:flex-1 *:last:flex-2"
			/>

			{/* Support Banner */}
			<SupportBannerSkeleton />
		</div>
	);
}
