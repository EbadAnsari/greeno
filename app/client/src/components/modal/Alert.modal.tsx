import { DynamicIcon } from "@components/icons/DynamicIcon";
import { ModalLayout, ModalType, useModal } from "@modal";
import { X } from "lucide-react";
import { Button, VariantColors } from "../ui/Button";

export function AlertModal() {
	const { event, config } = useModal();
	if (config.type !== ModalType.Alert) return null;
	const { title, variant, description, icon, successButtonLabel } = config;

	return (
		<ModalLayout>
			<div className="flex justify-between items-start mb-4">
				<div className="flex items-center gap-3">
					{icon && (
						<div
							className={`p-2.5 rounded-2xl shrink-0 ${
								VariantColors[variant]
							}`}
						>
							<DynamicIcon name={icon} className="w-5 h-5" />
						</div>
					)}
					<h3 className="font-heading font-extrabold text-gray-900 text-xl">
						{title}
					</h3>
				</div>
				<button
					onClick={event.onClose}
					className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-500 transition-colors shrink-0"
				>
					<X className="w-5 h-5" />
				</button>
			</div>

			<div className="mb-5 max-h-72 overflow-y-auto font-medium text-gray-600 text-sm leading-relaxed whitespace-pre-line">
				{description}
			</div>

			<div className="flex justify-end gap-2.5">
				<Button
					type="button"
					onClick={event.onClose}
					variant={variant}
					className="px-5 py-2 text-sm"
				>
					{successButtonLabel}
				</Button>
			</div>
		</ModalLayout>
	);
}
