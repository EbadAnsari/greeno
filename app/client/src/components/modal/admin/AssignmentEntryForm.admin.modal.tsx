import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import { AssignmentSchema, AssignmentType, VehicleType } from "@shared/types";
import {
	useAdminAssignment,
	useAdminOrder,
	useAdminVehicle,
} from "@stores/admin";
import { X } from "lucide-react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";

const CATEGORY_LABELS: Record<VehicleType.Category, string> = {
	[VehicleType.Category.TwoWheeler]: "2-Wheeler",
	[VehicleType.Category.FourWheeler]: "4-Wheeler",
};

export function AssignmentEntryFormModal() {
	const { event } = useModal();
	const { assignments, addAssignment } = useAdminAssignment();
	const { vehicles } = useAdminVehicle();
	const { orders } = useAdminOrder();

	const {
		handleSubmit,
		setError,
		setValue,
		watch,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: zodResolver(AssignmentSchema.Create),
		defaultValues: {
			orders: [],
			status: AssignmentType.Status.Unassigned,
			deliveryVehicle: vehicles.at(0),
		},
	});

	const selectedOrders = watch("orders") ?? [];
	const selectedVehicleId = watch("deliveryVehicle")?.vid ?? "";

	const assignedOrderIds = useMemo(
		() =>
			new Set(
				assignments.flatMap((a) => a.orders?.map((o) => o.oid) ?? []),
			),
		[assignments],
	);

	const unassignedOrders = useMemo(
		() => orders.filter((o) => !assignedOrderIds.has(o.oid)),
		[orders, assignedOrderIds],
	);

	async function onSubmit(assignmentPayload: AssignmentSchema.Types.Create) {
		try {
			console.log(assignmentPayload);
			await addAssignment({
				assignmentPayload,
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
				<div>
					<label className="block mb-1.5 font-medium text-gray-700 text-sm">
						Select Orders
					</label>
					<div className="space-y-1.5 max-h-44 overflow-y-auto">
						{unassignedOrders.length === 0 ? (
							<p className="py-4 border border-gray-300 rounded-lg h-full text-gray-500 text-xs text-center">
								No unassigned orders available.
							</p>
						) : (
							unassignedOrders.map((order) => {
								const isChecked = selectedOrders.some(
									(o) => o.oid === order.oid,
								);
								return (
									<label
										key={order.oid}
										className="flex items-center gap-2 hover:bg-gray-50 p-1.5 rounded text-sm cursor-pointer"
									>
										<Input
											type="checkbox"
											checked={isChecked}
											error={errors.orders?.message}
											onChange={(e) => {
												const next = e.target.checked
													? [
															...selectedOrders,
															{
																oid: order.oid,
																price: order.price,
																status: order.status,
																delivery:
																	order.delivery,
															},
														]
													: selectedOrders.filter(
															(o) =>
																o.oid !==
																order.oid,
														);
												setValue("orders", next, {
													shouldValidate: true,
												});
											}}
											className="border-gray-300 rounded focus:ring-emerald-500 text-emerald-600"
										/>
										<span className="font-mono text-gray-800 text-xs">
											{order.oid}
										</span>
										<span className="ml-auto text-gray-500 text-xs">
											₹{order.price?.totalAmount ?? 0} ·{" "}
											{order.status}
										</span>
									</label>
								);
							})
						)}
					</div>
				</div>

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
					// className="px-3 py-2 border border-gray-300 focus:border-emerald-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 w-full text-sm"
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
