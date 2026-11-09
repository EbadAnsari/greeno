import { Variant } from "@components/ui/Button";
import { IconName } from "lucide-react/dynamic";
import { ComponentType } from "react";
import { create } from "zustand";

interface AlertModalConfig {
	type: "alert";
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
	type: "prompt";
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
	type: "modal";
	name: string;
}

interface ModalEvent {
	state: Record<string, any>;
	onClose: () => void;
	onConfirm: (data?: any) => void | Promise<void>;
}

interface ModalStoreState {
	map: Map<string, ComponentType<any>>;
	loading: boolean;

	event: ModalEvent;
	config:
		| AlertModalConfig
		| PromptModalConfig
		| ModalConfig
		| { type: "none" };

	initModal<T extends string>(modals: Record<T, ComponentType<any>>): void;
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
				type: "none",
			},
			event: { onClose: () => {}, onConfirm: () => {}, state: {} },
			loading: false,
		});
	}
	return {
		map: new Map(),
		state: {},
		config: {
			type: "none",
		},
		event: { onClose: () => {}, onConfirm: () => {}, state: {} },
		loading: false,

		initModal(modals) {
			set({
				map: new Map(Object.entries(modals)),
			});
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
