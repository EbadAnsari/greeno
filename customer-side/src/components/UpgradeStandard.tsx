import { motion } from "framer-motion";

export function UpgradeStandard() {
	const list = [
		{
			icon: "speed",
			title: "Freshness Meter",
			description: "Live quality score for every single batch.",
		},
		{
			icon: "update",
			title: "Expected Life",
			description: "We tell you exactly how long it stays fresh.",
		},
		{
			icon: "local_shipping",
			title: "Morning Rush",
			description: "Order by 6 PM, delivery by 9 AM.",
		},
		{
			icon: "package_2",
			title: "Premium Box",
			description: "Eco-friendly, reusable luxury packaging.",
		},
	];

	return (
		<section className="px-6 pb-14">
			<motion.h2
				initial={{ opacity: 0, y: 18 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ margin: "1000px 0px 0px 0px" }}
				transition={{ duration: 0.5, ease: "easeOut" }}
				className="mb-8 font-heading font-extrabold text-gray-900 text-2xl tracking-tight"
			>
				The Upgrade Standard
			</motion.h2>

			<div className="gap-4 sm:gap-6 grid grid-cols-2">
				{list.map(({ description, icon, title }, index) => (
					<motion.div
						key={title}
						initial={{ opacity: 0, y: 22, scale: 0.96 }}
						whileInView={{ opacity: 1, y: 0, scale: 1 }}
						whileHover={{ y: -4, transition: { duration: 0.2 } }}
						viewport={{
							margin: "1000px 0px 0px 0px",
						}}
						transition={{
							duration: 0.45,
							delay: index * 0.08,
							ease: [0.22, 1, 0.36, 1],
						}}
						className="flex flex-col gap-3 bg-white hover:bg-emerald-50/20 premium-shadow hover:shadow-lg p-6 sm:p-8 border border-gray-100 hover:border-emerald-200/80 rounded-4xl transition-colors duration-200 cursor-default"
					>
						<motion.span
							whileHover={{
								scale: 1.12,
								rotate: index % 2 === 0 ? 5 : -5,
							}}
							transition={{
								type: "spring",
								stiffness: 350,
								damping: 15,
							}}
							className={`inline-block font-light text-4xl material-symbols-outlined origin-center ${
								index % 2 ? "text-[#2e7d32]" : "text-[#ff9800]"
							}`}
						>
							{icon}
						</motion.span>
						<h4 className="font-heading font-extrabold text-gray-900 text-base sm:text-lg">
							{title}
						</h4>
						<p className="font-medium text-gray-500 text-xs sm:text-sm leading-relaxed">
							{description}
						</p>
					</motion.div>
				))}
			</div>
		</section>
	);
}
