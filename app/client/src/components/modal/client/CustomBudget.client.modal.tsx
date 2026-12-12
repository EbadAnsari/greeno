import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { useModal } from "@modal";
import { Wallet, X } from "lucide-react";
import { FormEvent, useState } from "react";

interface CustomBudgetModalProps {
	initialBudget: number | null;
	onSave: (amount: number) => void;
}

export function CustomBudgetModal({
	initialBudget,
	onSave,
}: CustomBudgetModalProps) {
	const { event } = useModal();
	const [value, setValue] = useState(
		initialBudget ? String(initialBudget) : "",
	);
	const [error, setError] = useState("");

	function handleSubmit(e: FormEvent) {
		e.preventDefault();
		const parsed = Number(value);
		if (!Number.isFinite(parsed) || parsed <= 0) {
			setError("Enter a valid budget amount above ₹0");
			return;
		}
		onSave(Math.round(parsed));
		event.onClose();
	}

	return (
		<form
			onSubmit={handleSubmit}
			className="relative bg-white shadow-2xl p-6 border border-[#e6ebe2] rounded-3xl w-full max-w-sm animate-scale-up"
		>
			<div className="flex justify-between items-center mb-4">
				<div className="flex items-center gap-2.5">
					<div className="flex justify-center items-center bg-[#edf8e5] rounded-full w-10 h-10 text-[#17520e]">
						<Wallet className="w-5 h-5" />
					</div>
					<div>
						<h3 className="font-heading font-extrabold text-[#174c16] text-lg">
							Custom Budget
						</h3>
						<p className="text-[#52604f] text-xs">
							Set your target basket spend
						</p>
					</div>
				</div>
				<button
					type="button"
					onClick={event.onClose}
					aria-label="Close modal"
					className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 text-gray-500 cursor-pointer"
				>
					<X className="w-4 h-4" />
				</button>
			</div>

			<Input
				type="number"
				min={1}
				step={1}
				prefix="indian-rupee"
				placeholder="Amount in ₹ (e.g. 450)"
				value={value}
				error={error}
				onChange={(e) => {
					setValue(e.target.value);
					if (error) setError("");
				}}
				autoFocus
			/>

			<div className="flex justify-end items-center gap-2.5 mt-5">
				<Button type="button" variant="ghost" onClick={event.onClose}>
					Cancel
				</Button>
				<Button type="submit" variant="primary" tone="solid">
					Save Budget
				</Button>
			</div>
		</form>
	);
}
