import { AppRoutes } from "@routes";
import { Assignment, AssignmentType, VehicleType } from "@shared/types";
import { Bike, ChevronRight, Package, Phone, Truck, User } from "lucide-react";
import { Link } from "react-router-dom";

const CATEGORY_LABELS: Record<VehicleType.Category, string> = {
	[VehicleType.Category.TwoWheeler]: "2-Wheeler",
	[VehicleType.Category.FourWheeler]: "4-Wheeler",
};

const AVAILABILITY_STYLES: Record<VehicleType.Availability, string> = {
	[VehicleType.Availability.Available]:
		"bg-emerald-50 text-emerald-700 ring-emerald-600/20",
	[VehicleType.Availability.Assigned]:
		"bg-violet-50 text-violet-700 ring-violet-600/20",
	[VehicleType.Availability.Unavailable]:
		"bg-rose-50 text-rose-700 ring-rose-600/20",
	[VehicleType.Availability.OnDelivery]:
		"bg-amber-50 text-amber-700 ring-amber-600/20",
};

const STATUS_STYLES: Record<AssignmentType.Status, string> = {
	[AssignmentType.Status.Assigned]:
		"bg-blue-50 text-blue-700 ring-blue-600/20",
	// TODO different unassigned
	[AssignmentType.Status.Unassigned]:
		"bg-indigo-50 text-indigo-700 ring-indigo-600/20",
	[AssignmentType.Status.PickedUp]:
		"bg-lime-50 text-lime-700 ring-lime-600/20",
	[AssignmentType.Status.OutForDelivery]:
		"bg-amber-50 text-amber-700 ring-amber-600/20",
	[AssignmentType.Status.Delivered]:
		"bg-emerald-50 text-emerald-700 ring-emerald-600/20",
	[AssignmentType.Status.Failed]: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

interface AssignmentCardProps {
	assignment: Assignment;
}

export function AssignmentCard({ assignment }: Readonly<AssignmentCardProps>) {
	const vehicle = assignment.deliveryVehicle;
	const deliveryBoy = assignment.deliveryBoy;
	const isTwoWheeler = vehicle?.category === VehicleType.Category.TwoWheeler;
	return (
		<div className="group flex flex-col justify-between bg-white shadow-sm hover:shadow-md p-5 border border-gray-200 hover:border-emerald-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-left transition">
			<div className="space-y-3">
				<div className="flex justify-between items-start gap-2">
					<div className="flex items-center gap-2.5">
						<div className="flex justify-center items-center bg-emerald-50 rounded-lg w-10 h-10 text-emerald-700">
							{isTwoWheeler ? (
								<Bike className="w-5 h-5" />
							) : (
								<Truck className="w-5 h-5" />
							)}
						</div>
						<div>
							<p className="font-semibold text-gray-900">
								{vehicle?.vehicleDetails?.numberPlate ??
									"Unknown Vehicle"}
							</p>
							<p className="text-gray-500 text-xs">
								{vehicle?.category
									? CATEGORY_LABELS[vehicle.category]
									: "Vehicle"}
							</p>
						</div>
					</div>
					<span
						className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
							STATUS_STYLES[assignment.status]
						}`}
					>
						{assignment.status.toUpperCase()}
					</span>
				</div>

				<div className="space-y-1.5 bg-gray-50 p-3 rounded-lg text-gray-600 text-xs">
					<div className="flex justify-between items-center">
						<span className="text-gray-500">Assignment ID</span>
						<span className="font-mono font-medium text-gray-800">
							{assignment.aid}
						</span>
					</div>
					<div className="flex justify-between items-center">
						<span className="text-gray-500">Orders</span>
						<span className="inline-flex items-center gap-1 font-mono font-medium text-gray-800">
							<Package className="w-3.5 h-3.5 text-gray-400" />
							{`${assignment.orders.length} ${assignment.orders?.length === 1 ? "order" : "orders"}`}
						</span>
					</div>
					{vehicle.availability && (
						<div className="flex justify-between items-center">
							<span className="text-gray-500">Vehicle</span>
							<span
								className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${
									AVAILABILITY_STYLES[vehicle.availability]
								}`}
							>
								{vehicle.availability.toUpperCase()}
							</span>
						</div>
					)}
					<div className="flex justify-between items-center pt-1.5 border-gray-200 border-t">
						<span className="text-gray-500">Delivery Boy</span>
						{deliveryBoy ? (
							<div className="flex items-center gap-2 font-medium text-gray-800">
								<span className="inline-flex items-center gap-1">
									<User className="w-3.5 h-3.5 text-gray-400" />
									{deliveryBoy.details.fullName}
								</span>
								{deliveryBoy.details.mobileNumber && (
									<span className="inline-flex items-center gap-1 font-mono text-gray-500">
										<Phone className="w-3 h-3 text-gray-400" />
										{deliveryBoy.details.mobileNumber}
									</span>
								)}
							</div>
						) : (
							<span className="text-gray-400 italic">
								Unassigned
							</span>
						)}
					</div>
				</div>
			</div>
			<Link
				to={AppRoutes.admin.assignment.details(assignment.aid)}
				className="flex justify-end items-center mt-4 ml-auto w-fit font-medium text-emerald-600 group-hover:text-emerald-700 text-xs"
			>
				View assigned orders
				<ChevronRight className="ml-1 w-4 h-4 transition-transform group-hover:translate-x-0.5" />
			</Link>
		</div>
	);
}
