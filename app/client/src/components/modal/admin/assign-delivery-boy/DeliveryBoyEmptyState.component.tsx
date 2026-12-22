import { Button } from "@components/ui/Button";
import { ModalLayout } from "@modal";
import { Loader2, Truck } from "lucide-react";

interface DeliveryBoyEmptyStateProps {
	loading: boolean;
	onClose: () => void;
}

export function DeliveryBoyEmptyState({
	loading,
	onClose,
}: Readonly<DeliveryBoyEmptyStateProps>) {
	return (
		<ModalLayout
			title="Assign Delivery Boy"
			subtitle="Select an online & available delivery boy"
		>
			{loading ? (
				<div className="flex justify-center items-center gap-2 py-10 text-gray-500 text-sm">
					<Loader2 className="w-4 h-4 animate-spin" />
					Loading delivery boys...
				</div>
			) : (
				<div className="flex flex-col items-center gap-3 pt-6 pb-2 text-center">
					<div className="flex justify-center items-center bg-amber-50 border border-amber-200 rounded-2xl w-12 h-12 text-amber-600">
						<Truck className="w-6 h-6" />
					</div>
					<div className="space-y-1">
						<h4 className="font-bold text-gray-900 text-sm">
							No Delivery Boys Found
						</h4>
						<p className="max-w-xs text-gray-500 text-xs leading-relaxed">
							There are currently no registered delivery boy
							profiles in the system.
						</p>
					</div>
					<div className="flex justify-end pt-4 border-gray-100 border-t w-full">
						<Button
							type="button"
							variant="secondary"
							onClick={onClose}
						>
							Close
						</Button>
					</div>
				</div>
			)}
		</ModalLayout>
	);
}
