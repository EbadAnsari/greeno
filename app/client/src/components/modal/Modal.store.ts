import { IconName } from "@components/icons/DynamicIcon";
import { Variant } from "@components/ui/Button";
import { ReactNode } from "react";
import { create } from "zustand";

export enum ModalType {
	Alert = "alert",
	Prompt = "prompt",
	Modal = "modal",
	None = "none",
}

interface AlertModalConfig {
	type: ModalType.Alert;
	title: string;
	description: string;
	icon: IconName;
	variant: Extract<
		Variant,
		"primary" | "danger" | "success" | "warning" | "info"
	>;
	successButtonLabel: string;
}

interface PromptModalConfig {
	type: ModalType.Prompt;
	title: string;
	description: string;
	icon: IconName;
	variant: Extract<
		Variant,
		"primary" | "danger" | "success" | "warning" | "info"
	>;
	successButtonLabel: string;
}

export type GenericModalConfig = AlertModalConfig | PromptModalConfig;

interface ModalConfig {
	type: ModalType.Modal;
	name: ReactNode;
}

interface ModalEvent {
	state: Record<string, any>;
	onClose: () => void;
	onConfirm: (data?: any) => void | Promise<void>;
}

interface ModalStoreState {
	loading: boolean;

	event: ModalEvent;
	config:
		| AlertModalConfig
		| PromptModalConfig
		| ModalConfig
		| { type: ModalType.None };

	setState(state: Record<string, any>): void;
	removeState(key: string): void;

	modal(
		config: AlertModalConfig | PromptModalConfig | ModalConfig,
		event?: Partial<ModalEvent>,
	): void;
}

export const useModal = create<ModalStoreState>((set, get) => {
	function beforeClose() {
		set({ loading: true });
	}
	function afterClose() {
		set({
			config: {
				type: ModalType.None,
			},
			event: {
				onClose: () => {},
				onConfirm: () => {},
				state: {},
			},
			loading: false,
		});
	}
	return {
		map: new Map(),
		state: {},
		config: {
			type: ModalType.None,
		},
		event: {
			onClose() {
				afterClose();
			},
			onConfirm() {},
			state: {},
		},
		loading: false,

		setState(state) {
			const event = get().event;
			const eventState = { ...get().event.state, ...state };
			set({ event: { ...event, state: eventState } });
		},

		removeState(key) {
			const event = get().event;
			const state = get().event.state;
			delete state[key];
			set({ event: { ...event, state } });
		},

		modal(config, event) {
			set({
				config,
				event: {
					onClose() {
						event?.onClose?.();
						afterClose();
					},
					async onConfirm(data) {
						beforeClose();
						await event?.onConfirm?.(data);
						afterClose();
					},
					state: event?.state ?? {},
				},
			});
		},
	};
});
