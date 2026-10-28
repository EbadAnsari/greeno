import { FirestoreWrapper } from "@fb/firestore.utils";
import { AdminService } from "@services";
import { Collections, Profile } from "@shared/types";
import { create } from "zustand";

export const adminUserCollection = new FirestoreWrapper(Collections.Profile);

export interface AdminUserStoreState {
	users: Profile[];
	loading: boolean;
	error: string | null;
	actionLoading: boolean;

	initUserListener(): () => void;
	toggleUserBlock(uid: string, isBlocked: boolean): Promise<void>;
}

export const useAdminUser = create<AdminUserStoreState>((set) => ({
	users: [],
	loading: true,
	error: null,
	actionLoading: false,

	initUserListener() {
		set({ loading: true });
		return adminUserCollection.onSnapshot((snapshot) => {
			const userArray = snapshot.docs.map((doc) => doc.data());
			set({
				users: userArray,
				loading: false,
				error: null,
			});
		});
	},

	async toggleUserBlock(uid, isBlocked) {
		set({ actionLoading: true, error: null });
		try {
			await AdminService.toggleUserBlock({ uid, isBlocked });
		} catch (err: any) {
			const msg = err.message || "Failed to update user block status";
			set({ error: msg });
			throw err;
		} finally {
			set({ actionLoading: false });
		}
	},
}));
