import { Button } from "@components/ui/Button";
import { useModal } from "@modal";
import { MapPin } from "lucide-react";

interface AddressModalHeaderProps {}

export function AddressModalHeader({}: Readonly<AddressModalHeaderProps>) {
	const { event } = useModal();

	return (
		<div className="flex justify-between items-center pb-3 border-gray-100 border-b">
			<div className="flex items-center gap-3">
				<div className="flex justify-center items-center bg-emerald-50 rounded-full w-10 h-10 text-[#2e7d32]">
					<MapPin className="w-5 h-5" />
				</div>
				<div>
					<h3 className="font-extrabold text-gray-900 text-lg">
						Delivery Address
					</h3>
					<p className="font-medium text-gray-500 text-xs">
						Nagpur Farm-to-Door Logistics Network
					</p>
				</div>
			</div>
			<Button
				onClick={event.onClose}
				variant="ghost"
				prefix="x"
				className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 p-2 rounded-full w-max aspect-square text-gray-500 transition-colors cursor-pointer"
			>
				{/* <X size={16} /> */}
			</Button>
		</div>
	);
}
