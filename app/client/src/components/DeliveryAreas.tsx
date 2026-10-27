import { NAGPUR_AREAS } from "../data/mockData";

export function DeliveryAreas() {
	const activeAreas = NAGPUR_AREAS.filter((a) => a.isAvailable);

	return (
		<section className="mt-36 mb-20 px-6">
			<h2 className="mb-6 font-heading font-extrabold text-gray-900 text-2xl tracking-tight">
				Now Serving Nagpur
			</h2>

			<div className="flex flex-wrap gap-2.5 sm:gap-3">
				{activeAreas.map((area) => (
					<div
						key={area.name}
						className="flex items-center gap-1.5 bg-white hover:bg-green-50/50 premium-shadow px-5 py-3 border border-gray-100 rounded-full font-bold text-gray-700 hover:text-[#2e7d32] text-xs sm:text-sm transition-colors card-interaction"
					>
						<span className="bg-green-500 rounded-full w-1.5 h-1.5"></span>
						<span>{area.name}</span>
					</div>
				))}
			</div>
		</section>
	);
}
