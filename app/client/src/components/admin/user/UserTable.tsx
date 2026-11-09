import { Button } from "@components/ui/Button";
import Table from "@components/ui/Table";
import { useModal } from "@modal";
import { ChangeUserRolePayload, Profile } from "@shared/types";
import { useAdminUser } from "@stores/admin";
import {
	Bike,
	Mail,
	Phone,
	ShieldAlert,
	ShieldCheck,
	Truck,
	User,
	UserCog,
} from "lucide-react";

// 1337

interface UserTableProps {
	filteredUsers: Profile.Profile[];
}

export function UserTable({ filteredUsers }: UserTableProps) {
	const { changeUserRole, toggleUserBlock } = useAdminUser();

	const { modal } = useModal();

	if (filteredUsers.length === 0)
		return (
			<div className="bg-white shadow-xs p-12 rounded-2xl ring-1 ring-slate-100 text-center">
				<User className="mx-auto mb-3 w-12 h-12 text-slate-300" />
				<h3 className="font-semibold text-slate-800 text-base">
					No customers found
				</h3>
				<p className="mt-1 text-slate-500 text-sm">
					Customer profiles will appear as users register and log in.
				</p>
			</div>
		);

	return (
		<Table
			heading={[
				"User",
				"Contact",
				"Role",
				"Staff Details",
				"Status",
				"Actions",
			]}
			items={filteredUsers}
			rowStructure={[
				({ item }) => (
					<div className="flex items-center gap-3">
						{item.details?.photoURL ? (
							<img
								src={item.details.photoURL}
								alt={item.details.fullName}
								className="rounded-full ring-1 ring-slate-200/60 w-10 h-10 object-cover"
							/>
						) : (
							<div className="flex justify-center items-center bg-slate-100 rounded-full ring-1 ring-slate-200 w-10 h-10 font-bold text-slate-700 text-sm">
								{item.details?.fullName
									? item.details.fullName[0].toUpperCase()
									: "U"}
							</div>
						)}
						<div>
							<div className="flex items-center gap-1.5 font-bold text-slate-900">
								{item.details?.fullName || "Unnamed User"}
							</div>
							<div className="font-mono text-slate-400 text-xs">
								UID: {item.uid.slice(-6)}
							</div>
						</div>
					</div>
				),
				({ item }) => (
					<>
						{item.details?.mobileNumber && (
							<div className="flex items-center gap-1.5 font-medium text-slate-800 text-xs">
								<Phone className="w-3.5 h-3.5 text-slate-400" />
								{item.details.mobileNumber}
							</div>
						)}
						{item.details?.email && (
							<div className="flex items-center gap-1.5 mt-0.5 text-slate-500 text-xs">
								<Mail className="w-3.5 h-3.5 text-slate-400" />
								{item.details.email}
							</div>
						)}
					</>
				),
				({ item }) => (
					<>
						{item.role === Profile.Role.Admin && (
							<span className="inline-flex items-center gap-1 bg-purple-50 px-2.5 py-1 rounded-full ring-1 ring-purple-600/20 font-semibold text-purple-700 text-xs">
								<ShieldCheck className="w-3.5 h-3.5" />
								Admin
							</span>
						)}
						{item.role === Profile.Role.DeliveryBoy && (
							<span className="inline-flex items-center gap-1 bg-blue-50 px-2.5 py-1 rounded-full ring-1 ring-blue-600/20 font-semibold text-blue-700 text-xs">
								<Truck className="w-3.5 h-3.5" />
								Delivery Boy
							</span>
						)}
						{item.role === Profile.Role.User && (
							<span className="inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-full ring-1 ring-emerald-600/20 font-semibold text-emerald-700 text-xs">
								<User className="w-3.5 h-3.5" />
								Customer
							</span>
						)}
					</>
				),
				({ item }) => (
					<>
						{item.role === Profile.Role.DeliveryBoy ? (
							<div className="space-y-0.5">
								<div className="flex items-center gap-1 font-medium text-slate-800">
									<Bike className="w-3.5 h-3.5 text-slate-400" />
									{item.vehicleDetails?.vehicleNumber ||
										"No Plate"}
									<span className="text-[10px] text-slate-400 uppercase">
										{item.vehicleDetails?.vehicleType}
									</span>
								</div>
								<div className="text-[11px] text-slate-400">
									DL:{" "}
									{item.vehicleDetails
										?.drivingLicenseNumber || "N/A"}
								</div>
							</div>
						) : item.role === Profile.Role.Admin ? (
							<span className="text-slate-400 italic">
								Full System Access
							</span>
						) : (
							<span className="text-slate-400 italic">
								Standard User
							</span>
						)}
					</>
				),
				({ item }) => (
					<>
						{item.details.isBlocked ? (
							<span className="inline-flex items-center gap-1 bg-rose-50 px-2.5 py-1 rounded-full ring-1 ring-rose-600/20 font-semibold text-rose-700 text-xs">
								<ShieldAlert className="w-3.5 h-3.5" />
								Blocked
							</span>
						) : (
							<span className="inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-full ring-1 ring-emerald-600/20 font-semibold text-emerald-700 text-xs">
								Active
							</span>
						)}
					</>
				),
				({ item }) => (
					<div className="flex justify-end items-center gap-2">
						<button
							onClick={() => {
								modal(
									{
										type: "modal",
										name: "role-change-modal",
									},
									{
										state: {
											user: item,
										},
										async onConfirm(
											payload: ChangeUserRolePayload,
										) {
											console.log(payload);
											if (
												payload.roleToSet ===
													Profile.Role.DeliveryBoy &&
												payload.vehicleDetails
											) {
												await changeUserRole({
													targetUid:
														payload.targetUid,
													secret: payload.secret,
													roleToSet:
														Profile.Role
															.DeliveryBoy,
													vehicleDetails:
														payload.vehicleDetails,
												});
											} else if (
												payload.roleToSet ===
													Profile.Role.Admin ||
												payload.roleToSet ===
													Profile.Role.User
											) {
												await changeUserRole({
													targetUid:
														payload.targetUid,
													secret: payload.secret,
													roleToSet:
														payload.roleToSet,
												});
											}
										},
									},
								);
							}}
							className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg font-medium text-slate-700 text-xs transition-colors"
							title="Edit user role"
						>
							<UserCog className="w-3.5 h-3.5" />
							Edit Role
						</button>
						<Button
							onClick={() => {
								const isBlocked = !!item.details.isBlocked;
								modal(
									{
										type: "prompt",
										title: isBlocked
											? "Unblock Customer"
											: "Block Customer",
										description: isBlocked
											? `Restore full account access for ${item.details.fullName || "this user"}? They will be able to place new orders.`
											: `Are you sure you want to block ${item.details.fullName || "this user"}? They will be restricted from logging in and ordering.`,
										icon: isBlocked
											? "check-circle-2"
											: "alert-octagon",
										successButtonLabel: isBlocked
											? "Unblock Account"
											: "Block Account",
										variant: isBlocked
											? "success"
											: "danger",
									},
									{
										onConfirm() {
											return toggleUserBlock(
												item.uid,
												!item.details?.isBlocked,
											);
										},
									},
								);
							}}
							className={`p-1.5 rounded-lg text-xs font-medium transition-colors ${
								item.details.isBlocked
									? "text-emerald-700 bg-emerald-50 hover:bg-emerald-100"
									: "text-rose-700 bg-rose-50 hover:bg-rose-100"
							}`}
							title={
								item.details.isBlocked
									? "Unblock account"
									: "Block account"
							}
						>
							{item.details.isBlocked ? "Unblock" : "Block"}
						</Button>
					</div>
				),
			]}
		/>
	);
}
