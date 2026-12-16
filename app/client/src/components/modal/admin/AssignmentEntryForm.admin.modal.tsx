import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { ModalLayout, useModal } from "@modal";
import { AssignmentSchema, AssignmentType, VehicleType } from "@shared/types";
import { useAdminAssignment, useAdminVehicle } from "@stores/admin";
import { Truck } from "lucide-react";
import { useForm } from "react-hook-form";

const CATEGORY_LABELS: Record<VehicleType.Category, string> = {
	[VehicleType.Category.TwoWheeler]: "2-Wheeler",
	[VehicleType.Category.FourWheeler]: "4-Wheeler",
};

export function AssignmentEntryFormModal() {
	const { event } = useModal();
	const { createAssignment } = useAdminAssignment();
	const { getAvailableVehicle } = useAdminVehicle();

	const availableVehicles = getAvailableVehicle();

	const {
		handleSubmit,
		setError,
		setValue,
		watch,
		formState: { errors, isSubmitting },
	} = useForm<AssignmentSchema.Types.Create>({
		resolver: zodResolver(AssignmentSchema.Create),
		defaultValues: {
			deliveryVehicle: availableVehicles.at(0),
			type: AssignmentType.Type.Delivery,
		},
	});

	const selectedType = watch("type");
	const selectedVehicleId = watch("deliveryVehicle")?.vid ?? "";
	const hasAvailableVehicles = availableVehicles.length > 0;

	async function onSubmit(assignmentPayload: AssignmentSchema.Types.Create) {
		try {
			console.log(assignmentPayload);
			await createAssignment({
				assignment: assignmentPayload,
			});
			event.onClose();
		} catch (err: any) {
			setError("root", {
				message: err?.message || "Failed to create assignment.",
			});
		}
	}

	if (!hasAvailableVehicles)
		return (
			<ModalLayout
				title="Add Assignment"
				subtitle="Assign one of more orders to a vehicle"
			>
				<div className="flex flex-col items-center gap-3 pt-6 pb-2 text-center">
					<div className="flex justify-center items-center bg-amber-50 border border-amber-200 rounded-2xl w-12 h-12 text-amber-600">
						<Truck className="w-6 h-6" />
					</div>
					<div className="space-y-1">
						<h4 className="font-bold text-gray-900 text-sm">
							No Vehicle Available
						</h4>
						<p className="max-w-xs text-gray-500 text-xs leading-relaxed">
							There are currently no available vehicles to assign.
							Please add a vehicle or mark an existing vehicle as
							available first.
						</p>
					</div>
					<div className="flex justify-end pt-4 border-gray-100 border-t w-full">
						<Button
							type="button"
							onClick={() => event.onClose()}
							className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all cursor-pointer"
						>
							Close
						</Button>
					</div>
				</div>
			</ModalLayout>
		);

	return (
		<ModalLayout
			title="Add Assignment"
			subtitle="Assign one of more orders to a vehicle"
		>
			{/* Body */}
			{!hasAvailableVehicles ? (
				<div className="flex flex-col items-center gap-3 pt-6 pb-2 text-center">
					<div className="flex justify-center items-center bg-amber-50 border border-amber-200 rounded-2xl w-12 h-12 text-amber-600">
						<Truck className="w-6 h-6" />
					</div>
					<div className="space-y-1">
						<h4 className="font-bold text-gray-900 text-sm">
							No Vehicle Available
						</h4>
						<p className="max-w-xs text-gray-500 text-xs leading-relaxed">
							There are currently no available vehicles to assign.
							Please add a vehicle or mark an existing vehicle as
							available first.
						</p>
					</div>
					<div className="flex justify-end pt-4 border-gray-100 border-t w-full">
						<Button
							type="button"
							onClick={() => event.onClose()}
							className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all cursor-pointer"
						>
							Close
						</Button>
					</div>
				</div>
			) : (
				<form
					onSubmit={handleSubmit(onSubmit)}
					className="flex flex-col flex-1 gap-4 pt-4 overflow-y-auto"
				>
					<Input
						type="select"
						options={Object.values(AssignmentType.Type).map(
							(assignmentType) => ({
								label: assignmentType
									.replaceAll("-", " ")
									.toUpperCase(),
								value: assignmentType,
							}),
						)}
						label="Assignment Type"
						value={selectedType}
						onChange={(e) =>
							setValue(
								"type",
								e.target.value as AssignmentType.Type,
								{ shouldValidate: true },
							)
						}
						error={errors.type?.message}
						required
					/>
					<Input
						type="select"
						options={availableVehicles.map((vehicle) => ({
							label: `${vehicle.vehicleDetails.numberPlate} (${CATEGORY_LABELS[vehicle.category]}) - ${vehicle.availability.toUpperCase()}`,
							value: vehicle.vid,
						}))}
						label="Select Vehicle"
						value={selectedVehicleId}
						onChange={(e) => {
							const vehicle = availableVehicles.find(
								(v) => v.vid === e.target.value,
							);

							if (vehicle)
								setValue("deliveryVehicle", vehicle, {
									shouldValidate: true,
								});
							else
								setError("deliveryVehicle", {
									message: "Vehicle not found",
								});
						}}
						error={
							errors.deliveryVehicle?.vid?.message ??
							errors.deliveryVehicle?.message
						}
						required
					/>

					{errors.root && (
						<p className="text-rose-600 text-xs">
							{errors.root.message}
						</p>
					)}

					{/* Footer Actions */}
					<div className="flex justify-end items-center gap-3 pt-4 border-gray-100 border-t shrink-0">
						<Button
							type="button"
							onClick={() => event.onClose()}
							disabled={isSubmitting}
							className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all cursor-pointer"
						>
							Cancel
						</Button>
						<Button
							type="submit"
							loading={isSubmitting}
							className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 shadow-sm hover:shadow px-5 py-2 rounded-xl font-semibold text-white text-sm transition-all cursor-pointer"
						>
							<span>Assign Orders</span>
						</Button>
					</div>
				</form>
			)}
		</ModalLayout>
	);
}
