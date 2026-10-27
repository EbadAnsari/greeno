import { ComponentType } from "react";
import { create } from "zustand";

type ModalStoreState = {
	status: boolean;
	type: string | null;
	map: Record<string, ComponentType<any>>;
	state: Record<string, any>;

	register(type: string, component: ComponentType<any>): void;

	open(type: string, state?: Record<string, any>): void;
	close(cb?: () => void): void;
};

export const useModal = create<ModalStoreState>((set, get) => {
	return {
		map: {},
		state: {},
		type: null,
		status: false,

		register(type, component) {
			set({
				map: {
					...get().map,
					[type]: component,
				},
			});
		},

		open(type, state) {
			set({ status: true, type, state });
		},
		close(cb = () => {}) {
			cb();
			set({ status: false, type: null, state: {} });
		},
	};
});
