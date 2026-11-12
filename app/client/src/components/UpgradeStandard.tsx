import { DynamicIcon, IconName } from "./icons/DynamicIcon";

export function UpgradeStandard() {
	const list: { icon: IconName; title: string; description: string }[] = [
		{
			icon: "gauge",
			title: "Freshness Meter",
			description: "Live quality score for every single batch.",
		},
		{
			icon: "clock",
			title: "Expected Life",
			description: "We tell you exactly how long it stays fresh.",
		},
		{
			icon: "truck",
			title: "Morning Rush",
			description: "Order by 6 PM, delivery by 9 AM.",
		},
		{
			icon: "package",
			title: "Premium Box",
			description: "Eco-friendly, reusable luxury packaging.",
		},
	];

	return (
		<section className="px-6 pb-14">
			<h2 className="mb-8 font-heading font-extrabold text-gray-900 text-2xl tracking-tight">
				The Upgrade Standard
			</h2>

			<div className="gap-4 sm:gap-6 grid grid-cols-2">
				{list.map(({ description, icon, title }, index) => (
					<div
						key={title}
						className="flex flex-col gap-3 bg-white hover:bg-emerald-50/20 premium-shadow hover:shadow-lg p-6 sm:p-8 border border-gray-100 hover:border-emerald-200/80 rounded-4xl transition-colors duration-200 cursor-default"
					>
						<span
							className={`inline-block font-light text-4xl origin-center ${
								index % 2 ? "text-[#2e7d32]" : "text-[#ff9800]"
							}`}
						>
							<DynamicIcon name={icon} />
						</span>
						<h4 className="font-heading font-extrabold text-gray-900 text-base sm:text-lg">
							{title}
						</h4>
						<p className="font-medium text-gray-500 text-xs sm:text-sm leading-relaxed">
							{description}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
