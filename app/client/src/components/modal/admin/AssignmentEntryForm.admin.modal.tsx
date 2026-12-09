import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import { AssignmentSchema, AssignmentType, VehicleType } from "@shared/types";
import { useAdminAssignment, useAdminVehicle } from "@stores/admin";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";

const CATEGORY_LABELS: Record<VehicleType.Category, string> = {
	[VehicleType.Category.TwoWheeler]: "2-Wheeler",
	[VehicleType.Category.FourWheeler]: "4-Wheeler",
};

export function AssignmentEntryFormModal() {
	const { event } = useModal();
	const { createAssignment } = useAdminAssignment();
	const { vehicles } = useAdminVehicle();

	const {
		handleSubmit,
		setError,
		setValue,
		watch,
		formState: { errors, isSubmitting },
	} = useForm<AssignmentSchema.Types.Create>({
		resolver: zodResolver(AssignmentSchema.Create),
		defaultValues: {
			deliveryVehicle: vehicles.at(0),
			type: AssignmentType.Type.Delivery,
		},
	});

	const selectedVehicleId = watch("deliveryVehicle")?.vid ?? "";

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

	return (
		<div className="relative flex flex-col bg-white shadow-2xl p-6 sm:p-7 border border-gray-100 rounded-3xl w-full max-w-md max-h-[90vh] animate-scale-up">
			{/* Header */}
			<div className="flex justify-between items-center pb-4 border-gray-100 border-b shrink-0">
				<div>
					<h3 className="font-extrabold text-gray-900 text-lg">
						Add Assignment
					</h3>
					<p className="font-medium text-gray-500 text-xs">
						Assign one or more orders to a vehicle
					</p>
				</div>
				<button
					type="button"
					onClick={() => event.onClose()}
					className="flex justify-center items-center hover:bg-gray-100 rounded-full w-8 h-8 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer"
				>
					<X className="w-5 h-5" />
				</button>
			</div>

			{/* Form Body */}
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
					label="Select Vehicle"
					value={AssignmentType.Type.Delivery}
					onChange={(e) => {
						const vehicle = vehicles.find(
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
				<Input
					type="select"
					options={vehicles.map((vehicle) => ({
						label: `${vehicle.vehicleDetails.numberPlate} (${CATEGORY_LABELS[vehicle.category]}) - ${vehicle.availability.toUpperCase()}`,
						value: vehicle.vid,
					}))}
					label="Select Vehicle"
					value={selectedVehicleId}
					onChange={(e) => {
						const vehicle = vehicles.find(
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
		</div>
	);
}
