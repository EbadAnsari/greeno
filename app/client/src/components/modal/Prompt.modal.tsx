import { DynamicIcon } from "@components/icons/DynamicIcon";
import { Button, VariantTokens } from "@components/ui/Button";
import { ModalType, useModal } from "@modal";

export default function PromptModal() {
	const { event, config, loading } = useModal();
	if (config.type !== ModalType.Prompt) return null;
	const { title, description, icon, variant, successButtonLabel } = config;

	return (
		<div className="relative bg-white shadow-2xl p-6 rounded-2xl ring-1 ring-slate-100 w-full max-w-md overflow-hidden">
			<div className="flex items-start gap-4">
				<div
					className={`p-3 rounded-xl shrink-0 ${
						VariantTokens[variant].subtle
					}`}
				>
					<DynamicIcon name={icon} />
				</div>
				<div className="flex-1">
					<h3 className="font-bold text-slate-900 text-lg">
						{title}
					</h3>
					<p className="mt-1 text-slate-500 text-sm">{description}</p>
				</div>
			</div>

			<div className="flex justify-end items-center gap-3 mt-6">
				<Button
					variant="ghost"
					onClick={event.onClose}
					// className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all"
				>
					Cancel
				</Button>
				<Button
					variant={variant}
					onClick={event.onConfirm}
					loading={loading}
					// className={`px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-sm hover:shadow flex items-center gap-2 transition-all disabled:opacity-50 ${
					// 	isCurrentlyBlocked
					// 		? "bg-emerald-600 hover:bg-emerald-700"
					// 		: "bg-rose-600 hover:bg-rose-700"
					// }`}
				>
					{/* {isLoading ? (
						<div className="border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin" />
					) : null} */}
					<span>{successButtonLabel}</span>
				</Button>
			</div>
		</div>
	);
}
