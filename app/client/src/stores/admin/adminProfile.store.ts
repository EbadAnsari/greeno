import { AdminService } from "@services";
import { Profile } from "@shared/types";
import { create } from "zustand";

export interface AdminProfileStoreState {
	actionLoading: boolean;
	error: string | null;

	updateAdminProfile(profileData: Partial<Profile>): Promise<void>;
}

export const useAdminProfile = create<AdminProfileStoreState>((set) => ({
	actionLoading: false,
	error: null,

	async updateAdminProfile(profileData) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.updateAdminProfile({
				profile: profileData,
			});
		} catch (err: any) {
			const msg = err.message || "Failed to update admin profile";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},
}));
