import { scrollToTop } from "@skeleton";

export function ProfileSkeleton() {
	scrollToTop();

	return (
		<div className="mx-auto pt-1 sm:pt-2 pb-8 w-full max-w-162.5 md:max-w-4xl lg:max-w-6xl animate-pulse">
			<div className="flex flex-col gap-3.5 md:gap-5 lg:gap-6 lg:grid lg:grid-cols-12">
				{/* Top Header */}
				<div className="lg:col-span-12">
					<div className="flex justify-between items-start sm:items-center gap-4 md:pb-4 md:border-[#EAEFE4] md:border-b">
						<div className="space-y-1.5 min-w-0">
							<div className="bg-gray-200 rounded-md w-32 sm:w-40 h-5 sm:h-6" />
							<div className="bg-gray-100 rounded-sm w-52 sm:w-64 h-3 sm:h-3.5" />
						</div>
						<div className="bg-[#FAFDF8] border border-[#D4E2C4] rounded-full w-9 md:w-32 h-9 md:h-8.5 shrink-0" />
					</div>
				</div>

				{/* Profile Account Card */}
				<div className="lg:col-span-7">
					<div className="flex items-center gap-3.5 md:gap-4.5 bg-[#FAFDF8] shadow-[0_1px_2px_rgba(20,31,10,0.03)] p-3.5 sm:p-4 md:p-5 border border-[#EAEFE4] rounded-xl sm:rounded-2xl h-full">
						<div className="bg-[#EEF7E2] border border-[#D7E7C2] rounded-full w-14 sm:w-16 md:w-18 h-14 sm:h-16 md:h-18 shrink-0" />
						<div className="flex-1 space-y-2 pl-3.5 md:pl-4.5 border-[#E2ECD5] border-l min-w-0">
							<div className="bg-gray-200 rounded-md w-36 sm:w-44 h-4.5 sm:h-5" />
							<div className="bg-gray-100 rounded-sm w-28 sm:w-40 h-3 sm:h-3.5" />
							<div className="bg-white border border-[#D4E2C4] rounded-full w-24 h-7" />
						</div>
						<div className="bg-gray-200 rounded-full w-4 h-4 shrink-0" />
					</div>
				</div>

				{/* Quick Actions */}
				<div className="lg:col-span-5">
					<div className="flex lg:gap-2.5 lg:grid lg:grid-cols-2 bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] lg:p-3.5 py-2.5 border border-[#EAEFE4] rounded-xl sm:rounded-2xl divide-x lg:divide-x-0 divide-[#EAEFE4] lg:h-full">
						{[1, 2, 3, 4].map((item) => (
							<div
								key={item}
								className="flex lg:flex-row flex-col flex-1 justify-center lg:justify-start items-center gap-1.5 lg:gap-2.5 lg:bg-[#FAFDF8] px-1 lg:px-3 py-0.5 lg:py-2.5 lg:border lg:border-[#EDF2E7] lg:rounded-xl"
							>
								<div className="bg-[#EEF7E2] rounded-md w-5 lg:w-4.5 h-5 lg:h-4.5 shrink-0" />
								<div className="bg-gray-200 rounded w-12 lg:w-18 h-3" />
							</div>
						))}
					</div>
				</div>

				{/* Shopping & Services */}
				<div className="flex flex-col lg:order-1 lg:col-span-7">
					<div className="flex items-center gap-2 sm:gap-2.5 mx-1 mt-0.5 lg:mt-0 mb-2 lg:mb-2.5">
						<div className="bg-[#F2F8EA] border border-[#DDEBCB] rounded-lg w-5 sm:w-7.5 h-5 sm:h-7.5 shrink-0" />
						<div className="bg-gray-200 rounded-md w-36 h-4.5 sm:h-5" />
					</div>
					<div className="flex flex-col flex-1 justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] border border-[#EAEFE4] rounded-xl sm:rounded-2xl divide-y divide-[#EAEFE4]">
						{[1, 2, 3].map((row) => (
							<div
								key={row}
								className="flex flex-1 items-center gap-3 md:gap-3.5 px-3 md:px-4 py-2.5 md:py-3"
							>
								<div className="bg-[#F2F8EA] border border-[#DDEBCB] rounded-lg sm:rounded-xl w-9 sm:w-10 h-9 sm:h-10 shrink-0" />
								<div className="flex-1 space-y-1.5 min-w-0">
									<div className="bg-gray-200 rounded w-32 h-3.5" />
									<div className="bg-gray-100 rounded w-48 max-w-full h-3" />
								</div>
								<div className="bg-gray-100 rounded w-4 h-4 shrink-0" />
							</div>
						))}
					</div>
				</div>

				{/* Offers & Coupons Banner */}
				<div className="lg:order-3 lg:col-span-12">
					<div className="flex items-center gap-2.5 sm:gap-3.5 md:gap-4 bg-linear-to-br from-[#F4FAED] via-[#EEF7E2] to-[#E5F1D4] p-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4 border border-[#E2ECD5] rounded-[14px] sm:rounded-2xl">
						<div className="bg-white/85 border border-[#D4E4BC] rounded-lg sm:rounded-xl w-9 sm:w-10 md:w-11 h-9 sm:h-10 md:h-11 shrink-0" />
						<div className="flex-1 space-y-1.5 min-w-0">
							<div className="bg-[#cde5a8] rounded w-32 h-4" />
							<div className="bg-[#d9edc0] rounded w-44 max-w-full h-3" />
						</div>
						<div className="bg-[#589C23]/25 rounded-full w-24 sm:w-32 h-7 sm:h-8 md:h-9 shrink-0" />
					</div>
				</div>

				{/* Settings & Support */}
				<div className="flex flex-col lg:order-2 lg:col-span-5">
					<div className="flex items-center gap-2 sm:gap-2.5 mx-1 mt-0.5 lg:mt-0 mb-2 lg:mb-2.5">
						<div className="bg-[#F2F8EA] border border-[#DDEBCB] rounded-lg w-5 sm:w-7.5 h-5 sm:h-7.5 shrink-0" />
						<div className="bg-gray-200 rounded-md w-36 h-4.5 sm:h-5" />
					</div>
					<div className="flex flex-col flex-1 justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] border border-[#EAEFE4] rounded-xl sm:rounded-2xl divide-y divide-[#EAEFE4]">
						{[1, 2, 3, 4].map((row) => (
							<div
								key={row}
								className="flex flex-1 items-center gap-3.5 px-3 md:px-4 py-2.5 md:py-3"
							>
								<div className="bg-[#EEF7E2] rounded-md w-4.5 h-4.5 shrink-0" />
								<div className="flex-1 bg-gray-200 rounded h-3.5" />
								<div className="bg-gray-100 rounded w-4 h-4 shrink-0" />
							</div>
						))}
					</div>
				</div>

				{/* Footer Actions */}
				<div className="lg:order-4 lg:col-span-12">
					<div className="flex justify-between items-center mx-1 pt-0.5 md:pt-4 md:border-[#EAEFE4] md:border-t">
						<div className="bg-rose-100 rounded-full w-20 h-4.5" />
						<div className="bg-gray-200 rounded w-20 h-3.5" />
					</div>
				</div>
			</div>
		</div>
	);
}
