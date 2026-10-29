import { AdminProfileForm } from "@components/admin";
import { useAdminProfile } from "@stores/admin";
import { useProfile } from "@stores/client";
import { useState } from "react";

export default function ProfilePage() {
	const { profile } = useProfile();
	const { updateAdminProfile, actionLoading } = useAdminProfile();
	const [message, setMessage] = useState<string | null>(null);

	const handleSave = async (data: any) => {
		try {
			await updateAdminProfile(data);
			setMessage("Profile updated successfully!");
			setTimeout(() => setMessage(null), 3500);
		} catch (err: any) {
			console.error("Failed to update profile", err);
		}
	};

	return (
		<div className="space-y-4">
			{message && (
				<div className="flex items-center gap-2 bg-emerald-50 shadow-xs p-3.5 rounded-xl ring-1 ring-emerald-600/15 font-semibold text-emerald-700 text-sm animate-in fade-in">
					<span>✓</span>
					<span>{message}</span>
				</div>
			)}

			<AdminProfileForm
				profile={profile}
				isSaving={actionLoading}
				onSave={handleSave}
			/>
		</div>
	);
}
