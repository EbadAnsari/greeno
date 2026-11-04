import { AdminService } from "@services";
import { Profile } from "@shared/types";
import { create } from "zustand";

export interface AdminUserStoreState {
	profile: Profile.Profile[];
	loading: boolean;
	error: string | null;
	actionLoading: boolean;

	initProfile(profile: Profile.Profile[]): void;
	toggleUserBlock(uid: string, isBlocked: boolean): Promise<void>;
	getUserByUid(uid: string): Profile.Profile | undefined;
}

export const useAdminUser = create<AdminUserStoreState>((set, get) => ({
	profile: [],
	loading: true,
	error: null,
	actionLoading: false,

	initProfile(profile) {
		set({ loading: true, profile, error: null });
	},

	async toggleUserBlock(uid: string, isBlocked: boolean) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.toggleUserBlock({ uid, isBlocked });
			// Optimistically or reactively update local user state if needed
			set((state) => ({
				profile: state.profile.map((u) =>
					u.uid === uid ? { ...u, isBlocked } : u,
				),
			}));
		} catch (err: any) {
			const msg = err.message || "Failed to toggle user block status";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},

	getUserByUid(uid: string) {
		return get().profile.find((u) => u.uid === uid);
	},
}));
