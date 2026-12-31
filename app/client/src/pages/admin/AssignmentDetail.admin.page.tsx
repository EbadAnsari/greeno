import { AssignmentOrderTable } from "@components/admin";
import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import {
	AddOrderToAssignmentModal,
	AssignDeliveryBoyToAssignmentModal,
	ModalType,
	useModal,
} from "@modal";
import { AssignmentType, VehicleType } from "@shared/types";
import { usePage } from "@stores";
import { useAdminAssignment } from "@stores/admin";
import { Bike, Car, Loader2, Package, User } from "lucide-react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function AssignmentDetailPage() {
	const { aid } = useParams<{ aid: string }>();
	const { setTitle } = usePage();
	const { modal } = useModal();
	const toast = useToast();
	const { getAssignmentById, removeDeliveryBoy, loading } =
		useAdminAssignment();

	useEffect(() => {
		setTitle("Assignment Details");
	}, [setTitle]);

	if (!aid) return "404 id";

	if (loading) {
		return (
			<div className="flex justify-center items-center py-16 text-gray-500">
				<Loader2 className="mr-2 w-5 h-5 animate-spin" />
				Loading assigned orders...
			</div>
		);
	}

	const assignment = getAssignmentById(aid);
	if (!assignment) {
		return (
			<div className="bg-white py-16 border border-gray-300 border-dashed rounded-xl text-center">
				<Package className="mx-auto mb-3 w-10 h-10 text-gray-400" />
				<p className="font-medium text-gray-900 text-sm">
					Assignment not found
				</p>
				<p className="mt-1 text-gray-500 text-xs">
					The assignment &ldquo;{aid}&rdquo; may have been removed.
				</p>
			</div>
		);
	}

	const vehicle = assignment.deliveryVehicle;
	const deliveryBoy = assignment.deliveryBoy;
	const isTwoWheeler = vehicle?.category === VehicleType.Category.TwoWheeler;
	const canAddOrders =
		assignment.status !== AssignmentType.Status.OutForDelivery &&
		assignment.status !== AssignmentType.Status.Delivered &&
		assignment.status !== AssignmentType.Status.Failed;
	const canAssignDeliveryBoy =
		!deliveryBoy && assignment.status === AssignmentType.Status.Unassigned;
	const canRemoveDeliveryBoy =
		Boolean(deliveryBoy) &&
		assignment.status === AssignmentType.Status.Assigned;

	return (
		<div className="space-y-6">
			{/* Top Bar */}
			<div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
				<div className="flex items-center gap-3">
					<div>
						<h1 className="font-semibold text-gray-900 text-xl">
							{vehicle?.vehicleDetails?.numberPlate ??
								"Vehicle Assignment"}
						</h1>
						<p className="text-gray-500 text-xs">
							Assignment ID:{" "}
							<span className="font-mono">{aid}</span>
						</p>
					</div>
				</div>

				<div className="flex flex-wrap items-center gap-3">
					{vehicle && (
						<div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg w-fit text-gray-700 text-sm">
							{isTwoWheeler ? (
								<Bike className="w-4 h-4 text-emerald-600" />
							) : (
								<Car className="w-4 h-4 text-emerald-600" />
							)}
							<span>
								{vehicle.category ===
								VehicleType.Category.TwoWheeler
									? "2-Wheeler"
									: "4-Wheeler"}
							</span>
							<span className="text-gray-300">|</span>
							<span className="capitalize">
								{vehicle.availability}
							</span>
						</div>
					)}

					{deliveryBoy && (
						<div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg w-fit text-gray-700 text-sm">
							<User className="w-4 h-4 text-emerald-600" />
							<span className="font-medium text-gray-900">
								{deliveryBoy.details.fullName}
							</span>
							{deliveryBoy.details.mobileNumber && (
								<>
									<span className="text-gray-300">|</span>
									<span className="font-mono text-gray-500 text-xs">
										{deliveryBoy.details.mobileNumber}
									</span>
								</>
							)}
						</div>
					)}

					{deliveryBoy ? (
						<Button
							variant="danger"
							prefix="user-minus"
							className="w-auto"
							disabled={!canRemoveDeliveryBoy}
							onClick={() =>
								modal(
									{
										type: ModalType.Prompt,
										title: "Remove Delivery Driver",
										description: `Unassign ${deliveryBoy.details.fullName} from this assignment?`,
										icon: "user-minus",
										successButtonLabel: "Remove Driver",
										variant: "danger",
									},
									{
										async onConfirm() {
											try {
												await removeDeliveryBoy({
													aid,
												});
												toast.success(
													"Delivery driver removed.",
												);
											} catch (err: any) {
												toast.error(
													err?.message ||
														"Failed to remove delivery driver.",
												);
											}
										},
									},
								)
							}
						>
							Remove Delivery Boy
						</Button>
					) : (
						<Button
							variant="secondary"
							prefix="user-plus"
							className="w-auto"
							disabled={!canAssignDeliveryBoy}
							onClick={() =>
								modal({
									type: ModalType.Modal,
									name: (
										<AssignDeliveryBoyToAssignmentModal
											aid={aid}
										/>
									),
								})
							}
						>
							Add Delivery Boy
						</Button>
					)}

					<Button
						variant="primary"
						prefix="plus"
						className="w-auto"
						disabled={!canAddOrders}
						onClick={() =>
							modal({
								type: ModalType.Modal,
								name: <AddOrderToAssignmentModal aid={aid} />,
							})
						}
					>
						Add Order
					</Button>
				</div>
			</div>

			{/* Orders Table */}
			<AssignmentOrderTable
				aid={aid}
				orders={assignment.orders}
				canUnassign={canAddOrders}
			/>
		</div>
	);
}
