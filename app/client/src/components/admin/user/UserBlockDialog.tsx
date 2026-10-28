import { AlertOctagon, CheckCircle2, X } from "lucide-react";
import React from "react";
import { Profile } from "@shared/types";

interface UserBlockDialogProps {
	user: Profile | null;
	isOpen: boolean;
	isLoading: boolean;
	onClose: () => void;
	onConfirm: () => void;
}

export const UserBlockDialog: React.FC<UserBlockDialogProps> = ({
	user,
	isOpen,
	isLoading,
	onClose,
	onConfirm,
}) => {
	if (!isOpen || !user) return null;

	const isCurrentlyBlocked = !!user.isBlocked;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
			<div className="bg-card border border-border/80 rounded-2xl max-w-md w-full p-6 shadow-2xl relative overflow-hidden">
				<div className="flex items-start gap-4">
					<div
						className={`p-3 rounded-xl border flex-shrink-0 ${
							isCurrentlyBlocked
								? "bg-emerald-500/10 border-emerald-500/20 text-emerald-500"
								: "bg-rose-500/10 border-rose-500/20 text-rose-500"
						}`}
					>
						{isCurrentlyBlocked ? (
							<CheckCircle2 className="w-6 h-6" />
						) : (
							<AlertOctagon className="w-6 h-6" />
						)}
					</div>
					<div className="flex-1">
						<h3 className="text-lg font-bold text-foreground">
							{isCurrentlyBlocked ? "Unblock Customer" : "Block Customer"}
						</h3>
						<p className="text-sm text-muted-foreground mt-1">
							{isCurrentlyBlocked
								? `Restore full account access for ${user.fullName || "this user"}? They will be able to place new orders.`
								: `Are you sure you want to block ${user.fullName || "this user"}? They will be restricted from logging in and ordering.`}
						</p>
					</div>
				</div>

				<div className="mt-6 flex items-center justify-end gap-3">
					<button
						type="button"
						onClick={onClose}
						disabled={isLoading}
						className="px-4 py-2 rounded-xl text-sm font-medium border border-border hover:bg-muted/60 transition-all text-muted-foreground hover:text-foreground"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={onConfirm}
						disabled={isLoading}
						className={`px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-md flex items-center gap-2 transition-all disabled:opacity-50 ${
							isCurrentlyBlocked
								? "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/20"
								: "bg-rose-500 hover:bg-rose-600 shadow-rose-500/20"
						}`}
					>
						{isLoading ? (
							<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
						) : null}
						<span>{isCurrentlyBlocked ? "Unblock Account" : "Block Account"}</span>
					</button>
				</div>
			</div>
		</div>
	);
};
