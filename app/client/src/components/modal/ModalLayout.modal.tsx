import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { useModal } from "@modal";
import { X } from "lucide-react";
import { PropsWithChildren, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

export interface ModalLayoutProps extends PropsWithChildren {
	title?: string;
	subtitle?: string;
	icon?: IconName;
	footer?: ReactNode;
	onClose?: () => void;
	closeDisabled?: boolean;
	className?: string;
	overlayClassName?: string;
	bodyClassName?: string;
	footerClassName?: string;
}

export function ModalLayout({
	title,
	subtitle,
	icon,
	footer,
	onClose,
	closeDisabled = false,
	className,
	overlayClassName,
	bodyClassName,
	footerClassName,
	children,
}: Readonly<ModalLayoutProps>) {
	const { event } = useModal();
	const handleClose = onClose ?? (() => event.onClose());

	return (
		<div
			className={twMerge(
				"z-40 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 w-screen h-screen animate-fade-in",
				overlayClassName,
			)}
		>
			<div
				onClick={event.onClose}
				className="top-0 left-0 absolute w-full h-full"
			></div>
			<div
				className={twMerge(
					"relative flex flex-col bg-white shadow-2xl p-6 pb-4 border border-gray-100 rounded-3xl w-full max-w-md max-h-[90vh] animate-scale-up",
					className,
				)}
			>
				{/* Header */}
				{title && (
					<div className="flex justify-between items-center gap-3 pb-4 border-gray-100 border-b shrink-0">
						<div className="flex items-center gap-3 min-w-0">
							{icon && (
								<div className="flex justify-center items-center bg-emerald-50 rounded-full w-10 h-10 text-primary">
									<DynamicIcon name={icon} />
								</div>
							)}
							<div className="min-w-0">
								<h3 className="font-extrabold text-gray-900 text-lg truncate">
									{title}
								</h3>
								{subtitle && (
									<p className="font-medium text-gray-500 text-xs truncate">
										{subtitle}
									</p>
								)}
							</div>
						</div>

						<button
							type="button"
							onClick={handleClose}
							disabled={closeDisabled}
							aria-label="Close modal"
							className="flex justify-center items-center hover:bg-gray-100 disabled:opacity-50 rounded-full w-8 h-8 text-gray-400 hover:text-gray-700 transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
						>
							<X className="w-5 h-5" />
						</button>
					</div>
				)}

				{/* Body */}
				<div
					className={twMerge(
						"flex-1 overflow-y-auto",
						title ? "pt-4" : "",
						bodyClassName,
					)}
				>
					{children}
				</div>

				{/* Footer */}
				{footer && (
					<div
						className={twMerge(
							"flex justify-end items-center gap-3 pt-4 border-gray-100 border-t shrink-0",
							footerClassName,
						)}
					>
						{footer}
					</div>
				)}
			</div>
		</div>
	);
}
