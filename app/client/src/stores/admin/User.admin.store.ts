import { AdminService } from "@services";
import { Profile } from "@shared/types";
import { create } from "zustand";

export interface AdminUserStoreState {
	profile: Profile.Profile[];
	error: string | null;
	loading: boolean;

	initProfile(profile: Profile.Profile[]): void;
	toggleUserBlock(uid: string, isBlocked: boolean): Promise<void>;
	changeUserRole(
		payload: Parameters<typeof AdminService.Profile.chanegUserRole>[0],
	): Promise<void>;
	getUserByUid(uid: string): Profile.Profile | undefined;
}

export const useAdminUser = create<AdminUserStoreState>((set, get) => ({
	profile: [],
	loading: true,
	error: null,

	initProfile(profile) {
		set({ loading: true, profile, error: null });
	},

	async changeUserRole(payload) {
		set({ loading: true, error: null });
		try {
			await AdminService.Profile.chanegUserRole(payload);
		} catch (err: any) {
			const msg = err.message || "Failed to update user role";
			set({ error: msg });
			throw err;
		} finally {
			set({ loading: false });
		}
	},

	async toggleUserBlock(uid: string, isBlocked: boolean) {
		set({ loading: true, error: null });
		try {
			await AdminService.User.toggleBlock({ uid, isBlocked });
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
			set({ loading: false });
		}
	},

	getUserByUid(uid: string) {
		return get().profile.find((u) => u.uid === uid);
	},
}));
