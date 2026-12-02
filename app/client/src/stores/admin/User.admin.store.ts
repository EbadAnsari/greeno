import { AdminService } from "@services";
import { ChangeUserRolePayload, FieldPath, Profile } from "@shared/types";
import { debounce } from "@utils/debounce.utils";
import { Unsubscribe } from "firebase/firestore";
import { create } from "zustand";
import { adminProfileCollection } from "./Profile.admin.store";

export interface AdminUserStoreState {
	users: Profile.Profile[];
	error: string | null;
	loading: boolean;

	searchQuery: string | null;
	setSearchQuery(searchQuery: string | null): void;

	initProfile(searchQuery: string | null): Unsubscribe;
	toggleUserBlock(uid: string, isBlocked: boolean): Promise<void>;
	changeUserRole(payload: ChangeUserRolePayload): Promise<void>;
	getUserByUid(uid: string): Profile.Profile | undefined;
}

export const useAdminUser = create<AdminUserStoreState>((set, get) => {
	function getProfileQuery(
		limit: number,
		search?: string | null,
		field?: Exclude<FieldPath<Profile.Profile>, "uid">,
	) {
		if (search && field)
			return adminProfileCollection.query(
				adminProfileCollection.orderBy(field),
				adminProfileCollection.startAt(search),
				adminProfileCollection.endAt(search + "\uf8ff"),
				adminProfileCollection.limit(limit),
			);

		return adminProfileCollection.query(
			adminProfileCollection.orderBy("createdAt", "desc"),
			adminProfileCollection.limit(limit),
		);
	}

	const subscribe = debounce(async (search: string | null, limit: number) => {
		set({ loading: true });
		const srch = search?.trim();

		if (!srch)
			return adminProfileCollection.onSnapshot((snapshot) => {
				set({
					users: snapshot.docs.map((doc) => doc.data()),
					loading: false,
					error: null,
				});
			}, getProfileQuery(limit));

		const snapshots = await Promise.all(
			(
				["details.fullName", "details.mobileNumber"] as Exclude<
					FieldPath<Profile.Profile>,
					"uid"
				>[]
			).map((field) =>
				adminProfileCollection.getDocs(
					getProfileQuery(limit, srch, field),
				),
			),
		);
		const result = snapshots.reduce(
			(prev, curr) => [
				...prev,
				...curr.docs.map(
					(doc) => [doc.id, doc.data()] as [string, Profile.Profile],
				),
			],
			[] as [string, Profile.Profile][],
		);

		set({
			users: [...new Map(result).values()],
			loading: false,
			error: null,
		});
	}, 500);

	return {
		users: [],
		loading: true,
		error: null,

		searchQuery: null,
		setSearchQuery(searchQuery) {
			set({ searchQuery });
		},

		initProfile(searchQuery) {
			return subscribe(searchQuery, 30);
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
					users: state.users.map((u) =>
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
			return get().users.find((u) => u.uid === uid);
		},
	};
});
