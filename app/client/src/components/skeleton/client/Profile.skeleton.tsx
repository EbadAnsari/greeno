import { scrollToTop } from "@skeleton";

export function ProfileSkeleton() {
	scrollToTop();

	return (
		<div className="mx-auto pt-1 sm:pt-2 pb-8 w-full max-w-162.5 md:max-w-4xl lg:max-w-6xl animate-pulse">
			<div className="flex flex-col gap-3.5 md:gap-5 lg:gap-6 lg:grid lg:grid-cols-12">
				{/* Top Header */}
				<div className="lg:col-span-12">
					<div className="flex justify-between items-start sm:items-center gap-4 md:pb-5 md:border-[#e7eee0] md:border-b">
						<div className="space-y-2 min-w-0">
							<div className="bg-[#dfeccf] rounded-lg w-40 h-7.5 md:h-8.5" />
							<div className="bg-gray-200 rounded-md w-60 sm:w-72 h-4" />
						</div>
						<div className="bg-[#f4faed] rounded-full w-11.5 md:w-36 h-11.5 md:h-10.5 shrink-0" />
					</div>
				</div>

				{/* Profile Account Card */}
				<div className="lg:col-span-7">
					<div className="flex items-center gap-3.5 md:gap-5 bg-[linear-gradient(155deg,#f1f9e7_65%,#d9f2b7)] shadow-[0_3px_10px_#00000012] p-3.5 md:p-6 rounded-[17px] h-full">
						<div className="bg-[#d9efb3] border-4 border-white rounded-full w-20.5 max-[380px]:w-16.25 md:w-24 h-20.5 max-[380px]:h-16.25 md:h-24 shrink-0" />
						<div className="flex-1 space-y-2.5 pl-3.5 md:pl-5 border-[#8ba86f]/40 border-l min-w-0">
							<div className="bg-[#cde5a8] rounded-lg w-40 sm:w-52 h-6" />
							<div className="bg-[#d9edc0] rounded-md w-32 sm:w-44 h-4" />
							<div className="bg-white/70 border border-[#287b0b]/20 rounded-[30px] w-28 h-8.5" />
						</div>
						<div className="bg-[#cde5a8] rounded-full w-5 h-5 shrink-0" />
					</div>
				</div>

				{/* Quick Actions */}
				<div className="lg:col-span-5">
					<div className="flex lg:gap-3 lg:grid lg:grid-cols-2 bg-white shadow-[0_3px_10px_#00000012] lg:p-4 py-3 rounded-[17px] divide-x lg:divide-x-0 divide-[#eee] lg:h-full">
						{[1, 2, 3, 4].map((item) => (
							<div
								key={item}
								className="flex lg:flex-row flex-col flex-1 justify-center lg:justify-start items-center gap-1.5 lg:gap-3 lg:bg-[#f7faf2] lg:px-3.5 py-1 lg:py-3 lg:border lg:border-[#e2edd5] lg:rounded-xl"
							>
								<div className="bg-[#edf8dd] rounded-lg w-7.5 lg:w-6 h-7.5 lg:h-6 shrink-0" />
								<div className="bg-gray-200 rounded w-14 lg:w-20 h-3.5" />
							</div>
						))}
					</div>
				</div>

				{/* Shopping & Services */}
				<div className="flex flex-col lg:order-1 lg:col-span-7">
					<div className="flex items-center gap-2.25 mx-1 mt-0.75 lg:mt-0 mb-2 lg:mb-3">
						<div className="bg-[#edf8dd] rounded-md w-6.5 h-6.5 shrink-0" />
						<div className="bg-[#dfeccf] rounded-lg w-44 h-6" />
					</div>
					<div className="flex flex-col flex-1 justify-between bg-white shadow-[0_3px_10px_#00000012] px-3 md:px-4 rounded-[17px] divide-y divide-[#e5e5e5]">
						{[1, 2, 3, 4].map((row) => (
							<div
								key={row}
								className="flex flex-1 items-center gap-3.25 md:gap-4 px-1 py-2.5 md:py-3"
							>
								<div className="bg-[#edf8dd] rounded-[10px] w-12.25 h-10 shrink-0" />
								<div className="flex-1 space-y-1.5 min-w-0">
									<div className="bg-gray-200 rounded w-32 h-4" />
									<div className="bg-gray-100 rounded w-48 max-w-full h-3" />
								</div>
								<div className="bg-gray-100 rounded w-4 h-4 shrink-0" />
							</div>
						))}
					</div>
				</div>

				{/* Offers & Coupons Banner */}
				<div className="lg:order-3 lg:col-span-12">
					<div className="flex items-center gap-2.5 md:gap-4 bg-[linear-gradient(155deg,#f1f9e7_65%,#d9f2b7)] shadow-[0_3px_10px_#00000012] p-3.5 md:p-5 rounded-[17px]">
						<div className="bg-[#edf8dd] rounded-[10px] w-12.25 md:w-14 h-10 md:h-12 shrink-0" />
						<div className="flex-1 space-y-1.5 min-w-0">
							<div className="bg-[#cde5a8] rounded w-36 h-4.5" />
							<div className="bg-[#d9edc0] rounded w-48 max-w-full h-3.5" />
						</div>
						<div className="bg-[#246c0b]/25 rounded-[25px] w-28 sm:w-36 h-9.5 shrink-0" />
					</div>
				</div>

				{/* Settings & Support */}
				<div className="flex flex-col lg:order-2 lg:col-span-5">
					<div className="flex items-center gap-2.25 mx-1 mt-0.75 lg:mt-0 mb-2 lg:mb-3">
						<div className="bg-[#edf8dd] rounded-md w-6.5 h-6.5 shrink-0" />
						<div className="bg-[#dfeccf] rounded-lg w-40 h-6" />
					</div>
					<div className="flex flex-col flex-1 justify-between bg-white shadow-[0_3px_10px_#00000012] px-3 md:px-4 rounded-[17px] divide-y divide-[#e5e5e5]">
						{[1, 2, 3, 4].map((row) => (
							<div
								key={row}
								className="flex flex-1 items-center gap-5 px-2 py-2.5 md:py-3.5"
							>
								<div className="bg-[#edf8dd] rounded-md w-6.5 h-6.5 shrink-0" />
								<div className="flex-1 bg-gray-200 rounded h-4" />
								<div className="bg-gray-100 rounded w-4 h-4 shrink-0" />
							</div>
						))}
					</div>
				</div>

				{/* Footer Actions */}
				<div className="lg:order-4 lg:col-span-12">
					<div className="flex justify-between items-center mx-1 pt-0.5 md:pt-4 md:border-[#e7eee0] md:border-t">
						<div className="bg-rose-100 rounded-lg w-24 h-5" />
						<div className="bg-gray-200 rounded w-24 h-4" />
					</div>
				</div>
			</div>
		</div>
	);
}
