import { ComponentType } from "react";
import { create } from "zustand";

export interface GenericModalType {
	title: string;
	content: string;
}

interface ModalStoreState {
	type: string | GenericModalType | null;
	map: Map<string, ComponentType<any>>;
	state: Record<string, any>;

	initModal<T extends string>(modals: Record<T, ComponentType<any>>): void;

	open(type: string | GenericModalType, state?: Record<string, any>): void;

	close(cb?: () => void): void;
}

export const useModal = create<ModalStoreState>((set) => {
	return {
		map: new Map(),
		state: {},
		type: null,

		initModal(modals) {
			set({
				map: new Map(Object.entries(modals)),
			});
		},

		open(type, state) {
			if (typeof type === "string") set({ type, state });
			else set({ type });
		},

		close(cb = () => {}) {
			cb();
			set({ type: null, state: {} });
		},
	};
});
