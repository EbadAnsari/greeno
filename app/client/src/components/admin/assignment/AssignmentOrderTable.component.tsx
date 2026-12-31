import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { PaginationConfig, Table } from "@components/ui/Table";
import { ModalType, useModal } from "@modal";
import { AppRoutes } from "@routes";
import { Assignment, AssignmentType, OrderType } from "@shared/types";
import { useAdminAssignment, useAdminOrder } from "@stores/admin";
import { ChevronRight, Package, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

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

export interface AssignmentOrderTableProps {
	aid: Assignment["aid"];
	orders: Assignment["orders"];
	canUnassign?: boolean;
	pagination?: PaginationConfig;
}

export function AssignmentOrderTable({
	aid,
	orders,
	canUnassign,
	pagination,
}: Readonly<AssignmentOrderTableProps>) {
	const { getAssignmentById, removeOrderFromAssignment } =
		useAdminAssignment();
	const { getOrderByOid } = useAdminOrder();
	const { modal } = useModal();
	const toast = useToast();

	const assignment = getAssignmentById(aid);
	const isAssignmentLocked =
		assignment?.status === AssignmentType.Status.OutForDelivery ||
		assignment?.status === AssignmentType.Status.Delivered ||
		assignment?.status === AssignmentType.Status.Failed;
	const allowUnassign = canUnassign ?? !isAssignmentLocked;

	function handleRemoveOrderFromAssignment(
		order: Assignment["orders"][number],
	) {
		modal(
			{
				type: ModalType.Prompt,
				title: "Unassign Order",
				description: `Remove order #${order.oid} from this assignment? Its status will be reverted to preparing.`,
				icon: "trash-2",
				successButtonLabel: "Unassign Order",
				variant: "danger",
			},
			{
				async onConfirm() {
					try {
						await removeOrderFromAssignment({
							aid,
							oids: [order.oid],
						});
						toast.success("Order unassigned from assignment.");
					} catch (err: any) {
						toast.error(
							err?.message || "Failed to unassign order.",
						);
					}
				},
			},
		);
	}

	if (orders.length === 0)
		return (
			<div className="bg-white shadow-xs p-12 rounded-2xl ring-1 ring-slate-100 text-center">
				<Package className="mx-auto mb-3 w-12 h-12 text-slate-300" />
				<h3 className="font-semibold text-slate-800 text-base">
					No orders assigned yet
				</h3>
				<p className="mt-1 text-slate-500 text-sm">
					Click &ldquo;Add Order&rdquo; to assign orders to this
					assignment.
				</p>
			</div>
		);

	return (
		<Table
			heading={[
				"Order ID",
				"Order Details",
				"Order Status",
				<div key="order-actions" className="text-right">
					Order Actions
				</div>,
			]}
			items={orders}
			rowStructure={[
				({ item }) => (
					<span className="font-mono font-medium text-slate-900 text-xs">
						{item.oid}
					</span>
				),
				({ item }) => {
					const fullOrder = getOrderByOid(item.oid);
					const itemCount = fullOrder?.items?.length;

					return (
						<div className="space-y-0.5">
							<p className="font-medium text-slate-900">
								₹{item.price?.totalAmount ?? 0}
								{itemCount !== undefined && (
									<>
										{" "}
										&middot; {itemCount}{" "}
										{itemCount === 1 ? "item" : "items"}
									</>
								)}
							</p>
							<p className="text-slate-500 text-xs">
								Slot: {item.delivery?.deliverySlot ?? "N/A"}
							</p>
						</div>
					);
				},
				({ item }) => (
					<span
						className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
							ORDER_STATUS_STYLES[item.status] ??
							"bg-slate-50 text-slate-700 ring-slate-600/20"
						}`}
					>
						{item.status.toUpperCase()}
					</span>
				),
				({ item }) => (
					<div className="flex justify-end items-center gap-3">
						<Button
							onClick={() =>
								handleRemoveOrderFromAssignment(item)
							}
							size="sm"
							variant="danger"
							className="w-auto"
							disabled={!allowUnassign}
							title={
								allowUnassign
									? "Unassign order"
									: "Orders cannot be unassigned in the current assignment status"
							}
						>
							<Trash2 className="w-3.5 h-3.5" />
							Unassign
						</Button>

						<Link
							to={AppRoutes.admin.orders.detail(item.oid)}
							className="inline-flex items-center gap-1 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-xs transition-all"
							title="View order details"
						>
							<span>View</span>
							<ChevronRight className="w-3.5 h-3.5" />
						</Link>
					</div>
				),
			]}
			pagination={pagination}
		/>
	);
}
