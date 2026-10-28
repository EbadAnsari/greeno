import {
	AdminFilterBar,
	AdminLayout,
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
	const [selectedUser, setSelectedUser] = useState<Profile | null>(null);
	const [dialogOpen, setDialogOpen] = useState(false);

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

	const handleOpenBlockDialog = (u: Profile) => {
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
		<AdminLayout title="Customer Directory">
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
		</AdminLayout>
	);
}
