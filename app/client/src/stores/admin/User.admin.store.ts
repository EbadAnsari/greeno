import { AdminService } from "@services";
import {
	AdminProfile,
	ChangeUserRolePayload,
	DeliveryBoyProfile,
	Profile,
	UserProfile,
} from "@shared/types";
import { fetchUsers } from "@utils/admin/fetchUsers.admin";
import { debounce } from "@utils/debounce.utils";
import { create } from "zustand";

export interface AdminUserStoreState {
	users: {
		[Profile.Role.Admin]: AdminProfile[];
		[Profile.Role.DeliveryBoy]: DeliveryBoyProfile[];
		[Profile.Role.User]: UserProfile[];
	};

	loading: boolean;

	filter:
		| { userType: Profile.Role; query: string }
		| { userType?: undefined; query?: undefined };
	setFilter(filter: AdminUserStoreState["filter"]): void;

	initProfile(filter: AdminUserStoreState["filter"]): void;
	toggleUserBlock(uid: string, isBlocked: boolean): Promise<void>;
	changeUserRole(payload: ChangeUserRolePayload): Promise<void>;
}

export const useAdminUser = create<AdminUserStoreState>((set, get) => {
	const subscribe = Object.values(Profile.Role).map(
		(role) => (search: string, limit: number) =>
			debounce(async (search: string, limit: number) => {
				set({ loading: true });

				const users = await fetchUsers(role, search, limit);

				set({
					users: {
						...get().users,
						[role]: users,
					},
					loading: false,
				});
			}, 500)(search, limit),
	);

	return {
		users: {
			admin: [],
			"delivery-boy": [],
			user: [],
		},
		loading: true,

		filter: {},

		setFilter(filter) {
			set({ filter });
		},

		initProfile(filter) {
			subscribe.map((subscribe) => subscribe(filter.query ?? "", 30));
		},

		async changeUserRole(payload) {
			set({ loading: true });
			await AdminService.Profile.chanegUserRole(payload);
			set({ loading: false });
		},

		async toggleUserBlock(uid: string, isBlocked: boolean) {
			set({ loading: true });
			await AdminService.User.toggleBlock({ uid, isBlocked });
			set({ loading: false });
		},
	};
});
