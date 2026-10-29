import {
	AlertCircle,
	AlertTriangle,
	CheckCircle2,
	Info,
	X,
} from "lucide-react";
import { create } from "zustand";

export type ToastStatus = "success" | "danger" | "warn" | "info" | "sucess";

export interface ToastItem {
	id: string;
	message: string;
	status: ToastStatus;
	duration: number;
}

interface ToastStore {
	toasts: ToastItem[];

	show(message: string, status?: ToastStatus, duration?: number): void;

	success(message: string, duration?: number): void;
	danger(message: string, duration?: number): void;
	error(message: string, duration?: number): void;
	warn(message: string, duration?: number): void;
	info(message: string, duration?: number): void;

	dismiss(id: string): void;
	clear(): void;
}

export const useToast = create<ToastStore>((set, get) => ({
	toasts: [],
	toastMessage: null,
	status: null,

	show(message: string, status: ToastStatus = "info", duration = 3500) {
		const normalizedStatus: ToastStatus =
			status === "sucess" ? "success" : status;
		const id = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
		const newToast: ToastItem = {
			id,
			message,
			status: normalizedStatus,
			duration,
		};

		set((state) => ({
			toasts: [...state.toasts, newToast],
			toastMessage: message,
			status: normalizedStatus,
		}));

		if (duration > 0) {
			setTimeout(() => {
				get().dismiss(id);
			}, duration);
		}
	},

	success(message: string, duration = 3500) {
		get().show(message, "success", duration);
	},

	danger(message: string, duration = 4000) {
		get().show(message, "danger", duration);
	},

	error(message: string, duration = 4000) {
		get().show(message, "danger", duration);
	},

	warn(message: string, duration = 3500) {
		get().show(message, "warn", duration);
	},

	info(message: string, duration = 3500) {
		get().show(message, "info", duration);
	},

	dismiss(id: string) {
		set((state) => {
			const updated = state.toasts.filter((t) => t.id !== id);
			const latest = updated[updated.length - 1];
			return {
				toasts: updated,
				toastMessage: latest?.message ?? null,
				status: latest?.status ?? null,
			};
		});
	},

	clear() {
		set({ toasts: [] });
	},
}));

const statusStyles: Record<
	string,
	{
		container: string;
		icon: string;
		iconComponent: typeof CheckCircle2;
	}
> = {
	success: {
		container:
			"bg-emerald-950/90 text-emerald-100 border border-emerald-500/30 shadow-emerald-900/30",
		icon: "text-emerald-400",
		iconComponent: CheckCircle2,
	},
	sucess: {
		container:
			"bg-emerald-950/90 text-emerald-100 border border-emerald-500/30 shadow-emerald-900/30",
		icon: "text-emerald-400",
		iconComponent: CheckCircle2,
	},
	danger: {
		container:
			"bg-rose-950/90 text-rose-100 border border-rose-500/30 shadow-rose-900/30",
		icon: "text-rose-400",
		iconComponent: AlertCircle,
	},
	warn: {
		container:
			"bg-amber-950/90 text-amber-100 border border-amber-500/30 shadow-amber-900/30",
		icon: "text-amber-400",
		iconComponent: AlertTriangle,
	},
	info: {
		container:
			"bg-slate-900/90 text-slate-100 border border-slate-700/50 shadow-black/40",
		icon: "text-blue-400",
		iconComponent: Info,
	},
};

export default function Toast() {
	const toasts = useToast((state) => state.toasts);
	const dismiss = useToast((state) => state.dismiss);

	if (toasts.length === 0) return null;

	return (
		<aside
			aria-live="polite"
			aria-atomic="false"
			className="top-5 left-1/2 z-50 fixed flex flex-col items-center gap-2.5 px-4 w-full max-w-md -translate-x-1/2 pointer-events-none"
		>
			{toasts.map((toast) => {
				const style = statusStyles[toast.status] || statusStyles.info;
				const IconComponent = style.iconComponent;

				return (
					<div
						key={toast.id}
						role="alert"
						className={`pointer-events-auto flex items-center justify-between gap-3 w-full sm:w-auto min-w-[280px] max-w-full px-4 py-3 rounded-2xl shadow-xl backdrop-blur-md text-sm font-medium transition-all duration-200 animate-in fade-in slide-in-from-top-3 ${style.container}`}
					>
						<div className="flex items-center gap-2.5 min-w-0">
							<IconComponent
								className={`w-5 h-5 shrink-0 ${style.icon}`}
							/>
							<span className="truncate leading-snug">
								{toast.message}
							</span>
						</div>

						<button
							type="button"
							onClick={() => dismiss(toast.id)}
							aria-label="Dismiss notification"
							className="hover:bg-white/10 -mr-1 p-1 rounded-lg text-white/60 hover:text-white transition-colors shrink-0"
						>
							<X className="w-4 h-4" />
						</button>
					</div>
				);
			})}
		</aside>
	);
}
