import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { ModalLayout, useModal } from "@modal";
import { Assignment, DeliveryBoyProfile, Profile } from "@shared/types";
import { deliveryBoyProfileCollection } from "@stores";
import { useAdminAssignment, useAdminUser } from "@stores/admin";
import {
	buildDeliveryBoyOptions,
	filterDeliveryBoyOptions,
} from "@utils/admin/deliveryBoyEligibility.utils";
import { AlertCircle, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
	DeliveryBoyEmptyState,
	DeliveryBoyOptionItem,
} from "./assign-delivery-boy";

interface AssignDeliveryBoyToAssignmentModalProps {
	aid: Assignment["aid"];
}

export function AssignDeliveryBoyToAssignmentModal({
	aid,
}: Readonly<AssignDeliveryBoyToAssignmentModalProps>) {
	const { event } = useModal();
	const toast = useToast();
	const { getAssignmentById, assignDeliveryBoy } = useAdminAssignment();
	const { users } = useAdminUser();

	const assignment = getAssignmentById(aid);
	const cachedBoys = users[Profile.Role.DeliveryBoy] ?? [];
	const [deliveryBoys, setDeliveryBoys] =
		useState<DeliveryBoyProfile[]>(cachedBoys);
	const [loadingBoys, setLoadingBoys] = useState(cachedBoys.length === 0);
	const [selectedUid, setSelectedUid] = useState<string>("");
	const [searchQuery, setSearchQuery] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		deliveryBoyProfileCollection.constraint = null;
		const unsub = deliveryBoyProfileCollection.onSnapshot((snapshot) => {
			setDeliveryBoys(snapshot.docs.map((doc) => doc.data()));
			setLoadingBoys(false);
		});
		return () => unsub();
	}, []);

	const vehicleCategory = assignment?.deliveryVehicle?.category;

	const boysWithStatus = useMemo(
		() => buildDeliveryBoyOptions(deliveryBoys, vehicleCategory),
		[deliveryBoys, vehicleCategory],
	);

	const eligibleCount = useMemo(
		() => boysWithStatus.filter((entry) => entry.isEligible).length,
		[boysWithStatus],
	);

	const filteredBoys = useMemo(
		() => filterDeliveryBoyOptions(boysWithStatus, searchQuery),
		[boysWithStatus, searchQuery],
	);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!selectedUid) {
			setError("Please select an eligible delivery boy to assign.");
			return;
		}

		setSubmitting(true);
		setError(null);
		try {
			await assignDeliveryBoy({ aid, uid: selectedUid });
			toast.success("Delivery boy assigned successfully.");
			event.onClose();
		} catch (err: any) {
			setError(err?.message || "Failed to assign delivery boy.");
		} finally {
			setSubmitting(false);
		}
	};

	if (loadingBoys || deliveryBoys.length === 0)
		return (
			<DeliveryBoyEmptyState
				loading={loadingBoys}
				onClose={() => event.onClose()}
			/>
		);

	return (
		<ModalLayout
			title="Assign Delivery Boy"
			subtitle="Select an online & available delivery boy for this assignment"
		>
			<form
				onSubmit={handleSubmit}
				className="flex flex-col flex-1 gap-4 overflow-hidden"
			>
				{eligibleCount === 0 && (
					<div className="flex items-start gap-2 bg-amber-50 p-3 border border-amber-200 rounded-xl text-amber-800 text-xs">
						<AlertCircle className="mt-0.5 w-4 h-4 shrink-0" />
						<span>
							No delivery boys currently meet all requirements
							(online, available, and{" "}
							{vehicleCategory ?? "matching"} license). Showing
							all {deliveryBoys.length} delivery{" "}
							{deliveryBoys.length === 1 ? "boy" : "boys"} below.
						</span>
					</div>
				)}

				<div className="relative">
					<Search className="top-1/2 left-3 absolute w-4 h-4 text-gray-400 -translate-y-1/2" />
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => setSearchQuery(e.target.value)}
						placeholder="Search by name, phone, or license..."
						className="py-2 pr-3 pl-9 border border-gray-200 focus:border-emerald-500 rounded-xl focus:outline-none w-full text-sm"
					/>
				</div>

				<div className="flex-1 space-y-2 pr-1 max-h-72 overflow-y-auto">
					{filteredBoys.length === 0 ? (
						<p className="py-6 text-gray-500 text-xs text-center">
							No matching delivery boys found.
						</p>
					) : (
						filteredBoys.map((option) => (
							<DeliveryBoyOptionItem
								key={option.boy.uid}
								option={option}
								isSelected={selectedUid === option.boy.uid}
								onSelect={(uid) => {
									setSelectedUid(uid);
									setError(null);
								}}
							/>
						))
					)}
				</div>

				{error && <p className="text-rose-600 text-xs">{error}</p>}

				<div className="flex justify-end items-center gap-3 pt-4 border-gray-100 border-t shrink-0">
					<Button
						type="button"
						variant="secondary"
						onClick={() => event.onClose()}
						disabled={submitting}
					>
						Cancel
					</Button>
					<Button
						type="submit"
						variant="primary"
						loading={submitting}
						disabled={!selectedUid || submitting}
					>
						Assign Delivery Boy
					</Button>
				</div>
			</form>
		</ModalLayout>
	);
}
