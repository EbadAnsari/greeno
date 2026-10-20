import { ComponentType } from "react";
import { create } from "zustand";

type ModalStoreState = {
	status: boolean;
	type: string | null;
	map: Record<string, ComponentType<any>>;
	state: any;

	register(type: string, component: ComponentType<any>): void;

	open(type: string): void;
	close(cb?: () => void): void;
};

export const useModal = create<ModalStoreState>((set, get) => {
	return {
		status: false,
		type: null,
		map: {},
		state: {},

		register(type, component) {
			set({
				map: {
					...get().map,
					[type]: component,
				},
			});
		},

		open(type) {
			set({ status: true, type });
		},
		close(cb = () => {}) {
			cb();
			set({ type: null, status: false });
		},
	};
});
