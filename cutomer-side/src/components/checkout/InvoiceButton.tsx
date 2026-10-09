import { Order } from "@shared/types";
import React, { useState } from "react";
import { useProfile } from "../../stores/useProfile.store";

interface InvoiceButtonProps {
	order: Order;
	className?: string;
	variant?: "primary" | "secondary" | "outline";
	buttonText?: string;
}

export const InvoiceButton: React.FC<InvoiceButtonProps> = ({
	order,
	className = "",
	variant = "secondary",
	buttonText = "DOWNLOAD INVOICE PDF",
}) => {
	const { profile } = useProfile();
	const [isGenerating, setIsGenerating] = useState(false);
	const [isDownloaded, setIsDownloaded] = useState(false);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const handleDownloadInvoice = async (e: React.MouseEvent) => {
		e.stopPropagation();
		if (isGenerating) return;

		setIsGenerating(true);
		setErrorMessage(null);

		try {
			// Short delay for UI loading feedback
			// await new Promise((resolve) => setTimeout(resolve, 600));

			// if (profile) generateInvoicePDF(order, profile);

			setIsGenerating(false);
			setIsDownloaded(true);

			// setTimeout(() => {
			// 	setIsDownloaded(false);
			// }, 3500);
		} catch (err) {
			console.error("Invoice generation error:", err);
			setIsGenerating(false);
			setErrorMessage("Could not generate invoice. Please try again.");
			// setTimeout(() => {
			// 	setErrorMessage(null);
			// }, 3500);
		}
	};

	const getVariantStyles = () => {
		if (variant === "primary") {
			return "bg-[#2e7d32] hover:bg-[#256628] text-white border border-[#2e7d32]";
		}
		if (variant === "outline") {
			return "bg-white hover:bg-gray-50 text-gray-800 border border-gray-200";
		}
		// secondary (default)
		return "bg-emerald-50 hover:bg-emerald-100 text-[#2e7d32] border border-emerald-200/80";
	};

	return (
		<div className="inline-block w-full">
			<button
				type="button"
				onClick={handleDownloadInvoice}
				disabled={isGenerating}
				className={`w-full py-3 px-4 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs card-interaction ${getVariantStyles()} ${className}`}
			>
				{isGenerating ? (
					<>
						<span className="border-2 border-current border-t-transparent rounded-full w-4 h-4 animate-spin shrink-0" />
						<span>Generating Invoice...</span>
					</>
				) : isDownloaded ? (
					<>
						<span className="text-emerald-600 text-base material-symbols-outlined">
							check_circle
						</span>
						<span className="font-extrabold text-emerald-700">
							Invoice Downloaded ✓
						</span>
					</>
				) : (
					<>
						<span className="text-base material-symbols-outlined">
							picture_as_pdf
						</span>
						<span>{buttonText}</span>
					</>
				)}
			</button>
			{errorMessage && (
				<p className="mt-1 font-medium text-[11px] text-red-500 text-center">
					{errorMessage}
				</p>
			)}
		</div>
	);
};
