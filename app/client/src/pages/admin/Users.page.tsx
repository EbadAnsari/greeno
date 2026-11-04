import {
	AdminFilterBar,
	UserBlockDialog,
	UserTable,
} from "@/src/components/admin";
import { Profile } from "@shared/types";
import { useAdminUser } from "@stores/admin";
import { useMemo, useState } from "react";

const USER_STATUSES = [
	{ label: "Active", value: "active" },
	{ label: "Blocked", value: "blocked" },
];

export default function UsersPage() {
	const { profile: users, actionLoading, toggleUserBlock } = useAdminUser();

	const [search, setSearch] = useState("");
	const [status, setStatus] = useState("");

	// Block confirmation modal
	const [selectedUser, setSelectedUser] = useState<Profile.Profile | null>(
		null,
	);
	const [dialogOpen, setDialogOpen] = useState(false);

	const activeCount = users.filter((u) => !u.isBlocked).length;
	const blockedCount = users.filter((u) => !!u.isBlocked).length;

	const filteredUsers = useMemo(() => {
		return users.filter((u) => {
			const matchesSearch =
				!search ||
				u.fullName?.toLowerCase().includes(search.toLowerCase()) ||
				u.email?.toLowerCase().includes(search.toLowerCase()) ||
				u.mobileNumber?.includes(search) ||
				u.uid?.toLowerCase().includes(search.toLowerCase());

			let matchesStatus = true;
			if (status === "active") {
				matchesStatus = !u.isBlocked;
			} else if (status === "blocked") {
				matchesStatus = !!u.isBlocked;
			}

			return matchesSearch && matchesStatus;
		});
	}, [users, search, status]);

	const handleOpenBlockDialog = (u: Profile.Profile) => {
		setSelectedUser(u);
		setDialogOpen(true);
	};

	const handleConfirmToggleBlock = async () => {
		if (!selectedUser) return;
		try {
			await toggleUserBlock(selectedUser.uid, !selectedUser.isBlocked);
			setDialogOpen(false);
			setSelectedUser(null);
		} catch (err) {
			console.error("Failed to toggle block status", err);
		}
	};

	return (
		<>
			{/* Quick Filter Tabs */}
			<div className="flex items-center gap-2 pb-1 overflow-x-auto no-scrollbar">
				<button
					onClick={() => setStatus("")}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						!status
							? "bg-slate-900 text-white shadow-xs"
							: "bg-white text-slate-600 hover:bg-slate-50 ring-1 ring-slate-100"
					}`}
				>
					All Customers ({users.length})
				</button>
				<button
					onClick={() => setStatus("active")}
					className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
						status === "active"
							? "bg-emerald-600 text-white shadow-xs"
							: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15"
					}`}
				>
					Active ({activeCount})
				</button>
				{blockedCount > 0 && (
					<button
						onClick={() => setStatus("blocked")}
						className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
							status === "blocked"
								? "bg-rose-600 text-white shadow-xs"
								: "bg-rose-50 text-rose-700 hover:bg-rose-100/80 ring-1 ring-rose-600/15"
						}`}
					>
						Blocked ({blockedCount})
					</button>
				)}
			</div>

			<AdminFilterBar
				searchPlaceholder="Search customers by name, phone or email..."
				searchValue={search}
				onSearchChange={setSearch}
				statusFilter={status}
				onStatusChange={setStatus}
				statuses={USER_STATUSES}
			/>

			<UserTable
				users={filteredUsers}
				onToggleBlock={handleOpenBlockDialog}
				actionLoading={actionLoading}
			/>

			<UserBlockDialog
				user={selectedUser}
				isOpen={dialogOpen}
				isLoading={actionLoading}
				onClose={() => setDialogOpen(false)}
				onConfirm={handleConfirmToggleBlock}
			/>
		</>
	);
}
