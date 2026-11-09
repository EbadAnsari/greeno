import { DynamicIcon } from "@components/icons/DynamicIcon";
import { useModal } from "@modal";
import { Button, VariantColors } from "../ui/Button";

export function AlertModal() {
	const { event, config } = useModal();
	if (config.type !== "alert") return null;
	const { title, variant, description, icon, successButtonLabel } = config;

	return (
		<div className="relative bg-white shadow-2xl p-6 sm:p-8 border border-gray-100 rounded-[2.5rem] w-full max-w-md animate-scale-up">
			<div className="flex justify-between items-start mb-4">
				<div className="flex items-center gap-3">
					{icon && (
						<div
							className={`p-2.5 rounded-2xl ring-1 shrink-0 ${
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
					<span className="text-[20px] material-symbols-outlined">
						close
					</span>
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
		</div>
	);
}
