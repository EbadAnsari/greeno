import { AdminLayout, AdminProfileForm } from "@/src/components/admin";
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
		<AdminLayout title="Admin Profile & Settings">
			<div className="space-y-4">
				{message && (
					<div className="bg-emerald-500/10 p-3.5 border border-emerald-500/20 rounded-xl font-semibold text-emerald-500 text-sm animate-in fade-in">
						{message}
					</div>
				)}

				<AdminProfileForm
					profile={profile}
					isSaving={actionLoading}
					onSave={handleSave}
				/>
			</div>
		</AdminLayout>
	);
}
