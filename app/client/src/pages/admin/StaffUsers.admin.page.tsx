import { AdminFilterBar, UserTable } from "@/src/components/admin";
import { useModal } from "@modal";
import { DeliveryBoyType, Profile } from "@shared/types";
import { useAdminUser } from "@stores/admin";
import { useMemo, useState } from "react";

const ROLE_OPTIONS = [
	{ label: "All Roles", value: "" },
	{ label: "Admins", value: Profile.Role.Admin },
	{ label: "Delivery Boys", value: Profile.Role.DeliveryBoy },
	{ label: "Customers", value: Profile.Role.User },
];

export default function StaffUsersPage() {
	const { profile: users, changeUserRole, toggleUserBlock } = useAdminUser();

	const { modal } = useModal();

	const [search, setSearch] = useState("");
	const [roleFilter, setRoleFilter] = useState<string>("all-staff");
	const [statusFilter, setStatusFilter] = useState<string>("");

	// Modals
	const [selectedUser, setSelectedUser] = useState<Profile.Profile | null>(
		null,
	);
	const [roleModalOpen, setRoleModalOpen] = useState(false);
	const [blockDialogOpen, setBlockDialogOpen] = useState(false);

	const adminCount = users.filter(
		(u) => u.role === Profile.Role.Admin,
	).length;
	const deliveryCount = users.filter(
		(u) => u.role === Profile.Role.DeliveryBoy,
	).length;
	const clientCount = users.filter(
		(u) => u.role === Profile.Role.User,
	).length;

	const filteredUsers = useMemo(() => {
		return users.filter((u) => {
			// Tab filtering
			if (roleFilter === "all-staff") {
				if (
					u.role !== Profile.Role.Admin &&
					u.role !== Profile.Role.DeliveryBoy
				) {
					return false;
				}
			} else if (roleFilter && u.role !== roleFilter) {
				return false;
			}

			// Status filtering
			if (statusFilter === "blocked" && !u.details?.isBlocked)
				return false;
			if (statusFilter === "active" && !!u.details?.isBlocked)
				return false;

			// Search filtering
			if (search) {
				const q = search.toLowerCase();
				const matchName = u.details?.fullName
					?.toLowerCase()
					.includes(q);
				const matchEmail = u.details?.email?.toLowerCase().includes(q);
				const matchPhone = u.details?.mobileNumber?.includes(q);
				const matchUid = u.uid?.toLowerCase().includes(q);
				return matchName || matchEmail || matchPhone || matchUid;
			}

			return true;
		});
	}, [users, roleFilter, statusFilter, search]);

	const handleEditRole = (user: Profile.Profile) => {
		setSelectedUser(user);
		setRoleModalOpen(true);
	};

	async function handleSaveRole(payload: {
		targetUid: string;
		secret: string;
		roleToSet: Profile.Role;
		vehicleDetails?: DeliveryBoyType.VehicleDetails;
	}) {
		if (
			payload.roleToSet === Profile.Role.DeliveryBoy &&
			payload.vehicleDetails
		) {
			await changeUserRole({
				targetUid: payload.targetUid,
				secret: payload.secret,
				roleToSet: Profile.Role.DeliveryBoy,
				vehicleDetails: payload.vehicleDetails,
			});
		} else if (
			payload.roleToSet === Profile.Role.Admin ||
			payload.roleToSet === Profile.Role.User
		) {
			await changeUserRole({
				targetUid: payload.targetUid,
				secret: payload.secret,
				roleToSet: payload.roleToSet,
			});
		}
	}

	const handleConfirmToggleBlock = async () => {
		if (!selectedUser) return;
		try {
			await toggleUserBlock(
				selectedUser.uid,
				!selectedUser.details?.isBlocked,
			);
			setBlockDialogOpen(false);
			setSelectedUser(null);
		} catch (err) {
			console.error("Failed to toggle block status", err);
		}
	};

	return (
		<div className="space-y-6">
			{/* Header info */}
			<div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-4">
				<div>
					<h1 className="font-bold text-slate-900 text-xl tracking-tight">
						Staff & Role Management
					</h1>
					<p className="mt-1 text-slate-500 text-sm">
						Promote, edit, or adjust roles for Admins, Delivery
						Boys, and Customers.
					</p>
				</div>
			</div>

			{/* Filter Tabs */}
			<div className="flex items-center gap-2 py-1 overflow-x-auto no-scrollbar">
				<button
					onClick={() => setRoleFilter("all-staff")}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						roleFilter === "all-staff"
							? "bg-slate-900 text-white shadow-xs"
							: "bg-white text-slate-600 hover:bg-slate-50 ring-1 ring-slate-100"
					}`}
				>
					Staff Members ({adminCount + deliveryCount})
				</button>
				<button
					onClick={() => setRoleFilter(Profile.Role.Admin)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						roleFilter === Profile.Role.Admin
							? "bg-purple-600 text-white shadow-xs"
							: "bg-purple-50 text-purple-700 hover:bg-purple-100/80 ring-1 ring-purple-600/15"
					}`}
				>
					Admins ({adminCount})
				</button>
				<button
					onClick={() => setRoleFilter(Profile.Role.DeliveryBoy)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						roleFilter === Profile.Role.DeliveryBoy
							? "bg-blue-600 text-white shadow-xs"
							: "bg-blue-50 text-blue-700 hover:bg-blue-100/80 ring-1 ring-blue-600/15"
					}`}
				>
					Delivery Boys ({deliveryCount})
				</button>
				<button
					onClick={() => setRoleFilter(Profile.Role.User)}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						roleFilter === Profile.Role.User
							? "bg-emerald-600 text-white shadow-xs"
							: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15"
					}`}
				>
					All Customers ({clientCount})
				</button>
			</div>

			{/* Search Bar */}
			<AdminFilterBar
				searchPlaceholder="Search staff by name, phone, email, or UID..."
				searchValue={search}
				onSearchChange={setSearch}
				statusFilter={statusFilter}
				onStatusChange={setStatusFilter}
				statuses={[
					{ label: "Active", value: "active" },
					{ label: "Blocked", value: "blocked" },
				]}
			/>

			<UserTable filteredUsers={filteredUsers} />
		</div>
	);
}
