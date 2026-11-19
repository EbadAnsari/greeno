import { create } from "zustand";

interface LayoutStore {
	title: string;
	description?: string;
	sideBar: boolean;

	setTitle(title: string): void;
	toggleSideBar(sideBar?: boolean): void;
}

export const usePage = create<LayoutStore>((set, get) => ({
	title: "",
	description: undefined,
	sideBar: false,

	setTitle(title) {
		set({ title });
	},
	toggleSideBar(sideBar) {
		set({
			sideBar:
				sideBar && typeof sideBar === "boolean"
					? sideBar
					: !get().sideBar,
		});
	},
}));
