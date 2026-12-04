import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import { Vehicle, VehicleSchema, VehicleType } from "@shared/types";
import { useAdminVehicle } from "@stores/admin";
import { X } from "lucide-react";
import { useForm } from "react-hook-form";

const CATEGORY_OPTIONS = [
	{ label: "2-Wheeler", value: VehicleType.Category.TwoWheeler },
	{ label: "4-Wheeler", value: VehicleType.Category.FourWheeler },
];

const AVAILABILITY_OPTIONS = [
	{ label: "Available", value: VehicleType.Availability.Available },
	{ label: "Unavailable", value: VehicleType.Availability.Unavailable },
	{ label: "On Delivery", value: VehicleType.Availability.OnDelivery },
];

interface VehicleEntryFormModalProps {
	vehicle?: Vehicle;
}

export function VehicleEntryFormModal({
	vehicle,
}: Readonly<VehicleEntryFormModalProps>) {
	const { event } = useModal();
	const { createVehicle, updateVehicle } = useAdminVehicle();
	const isEdit = Boolean(vehicle?.vid);

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
		setError,
	} = useForm<VehicleSchema.Types.Create | VehicleSchema.Types.Update>({
		resolver: zodResolver(
			vehicle?.vid ? VehicleSchema.Update : VehicleSchema.Create,
		),
		defaultValues: {
			vid: vehicle?.vid,
			vehicleDetails: {
				numberPlate: vehicle?.vehicleDetails?.numberPlate ?? "",
			},
			category: vehicle?.category ?? VehicleType.Category.TwoWheeler,
			availability:
				vehicle?.availability ?? VehicleType.Availability.Available,
		},
	});

	async function onSubmit(
		data: VehicleSchema.Types.Create | VehicleSchema.Types.Update,
	) {
		console.log(data);
		try {
			if (isEdit && vehicle?.vid)
				await updateVehicle(data as VehicleSchema.Types.Update);
			else await createVehicle(data as VehicleSchema.Types.Create);

			event.onClose();
		} catch (err: any) {
			setError("root", {
				message:
					err?.message || "Failed to save vehicle. Please try again.",
			});
		}
	}

	return (
		<div className="bg-white shadow-xl rounded-2xl ring-1 ring-slate-200 w-full max-w-md overflow-hidden">
			<div className="flex justify-between items-center px-6 py-4 border-slate-100 border-b">
				<h2 className="font-semibold text-slate-900 text-base">
					{isEdit ? "Edit Vehicle" : "Add New Vehicle"}
				</h2>
				<button
					type="button"
					onClick={() => event.onClose()}
					disabled={isSubmitting}
					className="hover:bg-slate-100 p-1 rounded-lg text-slate-400 hover:text-slate-600"
				>
					<X className="w-5 h-5" />
				</button>
			</div>

			<form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-6">
				<Input
					type="text"
					label="Number Plate"
					placeholder="e.g. MH 12 AB 1234"
					{...register("vehicleDetails.numberPlate")}
					error={errors.vehicleDetails?.numberPlate?.message}
				/>

				<Input
					type="select"
					label="Category"
					options={CATEGORY_OPTIONS}
					{...register("category")}
					error={errors.category?.message}
				/>

				<Input
					type="select"
					options={AVAILABILITY_OPTIONS}
					label="Availability"
					{...register("availability")}
					error={errors.availability?.message}
				/>

				<div className="flex justify-end items-center gap-3 pt-2">
					<Button
						type="button"
						variant="ghost"
						onClick={() => event.onClose()}
						disabled={isSubmitting}
					>
						Cancel
					</Button>
					<Button
						type="submit"
						variant="primary"
						disabled={isSubmitting}
					>
						{isSubmitting
							? "Saving..."
							: isEdit
								? "Save Changes"
								: "Create Vehicle"}
					</Button>
				</div>
			</form>
		</div>
	);
}
