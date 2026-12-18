import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { ModalLayout, useModal } from "@modal";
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
		<ModalLayout
			title="Custom Budget"
			subtitle="Set your target basket spend"
			icon="wallet"
		>
			<form onSubmit={handleSubmit}>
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
					<Button
						type="button"
						variant="ghost"
						onClick={event.onClose}
					>
						Cancel
					</Button>
					<Button type="submit" variant="primary" tone="solid">
						Save Budget
					</Button>
				</div>
			</form>
		</ModalLayout>
	);
}
