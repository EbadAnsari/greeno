import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { deliveryAssignmentCollection } from "@services";
import { Order, OrderType, VehicleType } from "@shared/types";
import { usePage } from "@stores";
import { useAdminAssignment, useAdminOrder } from "@stores/admin";
import { deleteDoc } from "firebase/firestore";
import {
	Bike,
	Car,
	ChevronRight,
	Loader2,
	Package,
	Trash2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const ORDER_STATUS_STYLES: Record<OrderType.Status, string> = {
	[OrderType.Status.Placed]: "bg-blue-50 text-blue-700 ring-blue-600/20",
	[OrderType.Status.Preparing]:
		"bg-amber-50 text-amber-700 ring-amber-600/20",
	[OrderType.Status.Shipped]:
		"bg-indigo-50 text-indigo-700 ring-indigo-600/20",
	[OrderType.Status.OutForDelivery]:
		"bg-purple-50 text-purple-700 ring-purple-600/20",
	[OrderType.Status.Delivered]:
		"bg-emerald-50 text-emerald-700 ring-emerald-600/20",
	[OrderType.Status.Cancelled]: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

export default function AssignmentDetailPage() {
	const { aid } = useParams<{ aid: string }>();
	const { setTitle } = usePage();
	const navigate = useNavigate();
	const { orders } = useAdminOrder();
	const { getAssignmentById, assignmentOperationLoading } =
		useAdminAssignment();

	const [deletingAid, setDeletingAid] = useState<string | null>(null);

	useEffect(() => {
		setTitle("Assignment Details");
	}, [setTitle]);

	const orderMap = useMemo(() => {
		const map = new Map<string, Order>();
		for (const order of orders) {
			map.set(order.oid, order);
		}
		return map;
	}, [orders]);

	if (!aid) return "404 id";
	const assignment = getAssignmentById(aid);

	if (!assignment) return "404 object";

	console.log(assignment);

	const handleRemoveAssignment = async (targetAid: string) => {
		setDeletingAid(targetAid);
		try {
			await deleteDoc(deliveryAssignmentCollection.doc(targetAid));
			if (targetAid === aid && assignment.orders.length <= 1) {
				navigate("/admin/delivery-assignment");
			}
		} finally {
			setDeletingAid(null);
		}
	};

	const vehicle = assignment.deliveryVehicle;
	const isTwoWheeler = vehicle?.category === VehicleType.Category.TwoWheeler;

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

				{vehicle && (
					<div className="flex items-center gap-2 bg-white px-3 py-2 border border-gray-200 rounded-lg text-gray-700 text-sm">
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
			</div>

			{/* Orders Table */}
			{assignmentOperationLoading ? (
				<div className="flex justify-center items-center py-16 text-gray-500">
					<Loader2 className="mr-2 w-5 h-5 animate-spin" />
					Loading assigned orders...
				</div>
			) : !assignment ? (
				<div className="bg-white py-16 border border-gray-300 border-dashed rounded-xl text-center">
					<Package className="mx-auto mb-3 w-10 h-10 text-gray-400" />
					<p className="font-medium text-gray-900 text-sm">
						Assignment not found
					</p>
					<p className="mt-1 text-gray-500 text-xs">
						The assignment &ldquo;{aid}&rdquo; may have been
						removed.
					</p>
				</div>
			) : (
				<div className="bg-white shadow-sm border border-gray-200 rounded-xl overflow-hidden">
					<div className="overflow-x-auto">
						<table className="divide-y divide-gray-200 min-w-full text-sm text-left">
							<thead className="bg-gray-50 font-semibold text-gray-500 text-xs uppercase tracking-wider">
								<tr>
									<th className="px-4 py-3">Order ID</th>
									<th className="px-4 py-3">Order Details</th>
									<th className="px-4 py-3">Order Status</th>
									<th className="px-4 py-3 text-right">
										Order Actions
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-100">
								{assignment.orders.map((order) => {
									// const order = orderMap.get(order.oid);
									const itemCount =
										assignment.orders.length ?? 0;

									return (
										<tr
											key={assignment.aid}
											className="hover:bg-gray-50/75"
										>
											<td className="px-4 py-3 font-mono font-medium text-gray-900 text-xs whitespace-nowrap">
												{order.oid}
											</td>
											<td className="px-4 py-3 text-gray-600">
												{order ? (
													<div className="space-y-0.5">
														<p className="font-medium text-gray-900">
															₹
															{order.price
																?.totalAmount ??
																0}{" "}
															&middot; {itemCount}{" "}
															{itemCount === 1
																? "item"
																: "items"}
														</p>
														<p className="text-gray-500 text-xs">
															Slot:{" "}
															{order.delivery
																?.deliverySlot ??
																"N/A"}
														</p>
													</div>
												) : (
													<span className="text-gray-400 text-xs">
														Order details
														unavailable
													</span>
												)}
											</td>
											<td className="px-4 py-3 whitespace-nowrap">
												{order ? (
													<span
														className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
															ORDER_STATUS_STYLES[
																order.status
															]
														}`}
													>
														{order.status.toUpperCase()}
													</span>
												) : (
													<span className="inline-flex items-center bg-gray-100 px-2.5 py-0.5 rounded-full font-medium text-gray-600 text-xs">
														{assignment.status}
													</span>
												)}
											</td>
											<td className="px-4 py-3 text-right whitespace-nowrap">
												<div className="inline-flex items-center gap-4 w-fit">
													<Button
														variant="danger"
														disabled={
															deletingAid ===
															assignment.aid
														}
														onClick={() =>
															handleRemoveAssignment(
																assignment.aid,
															)
														}
														className="inline-flex items-center gap-1 bg-rose-50 hover:bg-rose-100 disabled:opacity-50 px-2.5 py-1 border border-rose-200 rounded-md font-medium text-rose-700 text-xs"
													>
														{deletingAid ===
														assignment.aid ? (
															<Loader2 className="w-3 h-3 animate-spin" />
														) : (
															<Trash2 className="w-3 h-3" />
														)}
														Unassign
													</Button>
													<Link
														to={AppRoutes.admin.orders.detail(
															order.oid,
														)}
														className="flex justify-center items-center hover:bg-zinc-100 rounded-full size-7"
													>
														<ChevronRight className="size-4" />
													</Link>
												</div>
											</td>
										</tr>
									);
								})}
							</tbody>
						</table>
					</div>
				</div>
			)}
		</div>
	);
}
