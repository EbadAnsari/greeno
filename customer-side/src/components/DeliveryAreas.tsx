import { NAGPUR_AREAS } from "../data/mockData";

interface DeliveryAreasProps {
	onSelectArea: (areaName: string) => void;
	onRequestAreaModal: () => void;
}

export function DeliveryAreas({
	onSelectArea,
	onRequestAreaModal,
}: DeliveryAreasProps) {
	const activeAreas = NAGPUR_AREAS.filter((a) => a.isAvailable);

	return (
		<section className="mt-36 mb-20 px-6">
			<h2 className="mb-6 font-heading font-extrabold text-gray-900 text-2xl tracking-tight">
				Now Serving Nagpur
			</h2>

			<div className="flex flex-wrap gap-2.5 sm:gap-3">
				{activeAreas.map((area) => (
					<button
						key={area.name}
						onClick={() => onSelectArea(area.name)}
						className="flex items-center gap-1.5 bg-white hover:bg-green-50/50 premium-shadow px-5 py-3 border border-gray-100 rounded-full font-bold text-gray-700 hover:text-[#2e7d32] text-xs sm:text-sm transition-colors card-interaction"
					>
						<span className="bg-green-500 rounded-full w-1.5 h-1.5"></span>
						<span>{area.name}</span>
					</button>
				))}
			</div>

			<div className="flex items-center gap-3.5 bg-[#2e7d32]/5 mt-7 p-5 sm:p-6 border border-[#2e7d32]/10 rounded-4xl">
				<span className="text-[#2e7d32] text-2xl material-symbols-outlined shrink-0">
					location_on
				</span>
				<p className="font-medium text-gray-600 text-xs sm:text-sm leading-relaxed">
					Expanding to Besa and Manish Nagar soon!{" "}
					<button
						onClick={onRequestAreaModal}
						className="inline-flex items-center gap-0.5 ml-1 focus:outline-none font-extrabold text-[#2e7d32] hover:underline"
					>
						<span>Request area</span>
						<span className="text-[14px] material-symbols-outlined">
							chevron_right
						</span>
					</button>
				</p>
			</div>
		</section>
	);
}
