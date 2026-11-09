import { Profile } from "@shared/types";
import { AlertOctagon, CheckCircle2 } from "lucide-react";
import React from "react";

interface UserBlockDialogProps {
	user: Profile.Profile | null;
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

	const isCurrentlyBlocked = !!user.details.isBlocked;

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/50 backdrop-blur-sm p-4 animate-in duration-200 fade-in">
			<div className="relative bg-white shadow-2xl p-6 rounded-2xl ring-1 ring-slate-100 w-full max-w-md overflow-hidden">
				<div className="flex items-start gap-4">
					<div
						className={`p-3 rounded-xl shrink-0 ${
							isCurrentlyBlocked
								? "bg-emerald-50 text-emerald-600"
								: "bg-rose-50 text-rose-600"
						}`}
					>
						{isCurrentlyBlocked ? (
							<CheckCircle2 className="w-6 h-6" />
						) : (
							<AlertOctagon className="w-6 h-6" />
						)}
					</div>
					<div className="flex-1">
						<h3 className="font-bold text-slate-900 text-lg">
							{isCurrentlyBlocked
								? "Unblock Customer"
								: "Block Customer"}
						</h3>
						<p className="mt-1 text-slate-500 text-sm">
							{isCurrentlyBlocked
								? `Restore full account access for ${user.details.fullName || "this user"}? They will be able to place new orders.`
								: `Are you sure you want to block ${user.details.fullName || "this user"}? They will be restricted from logging in and ordering.`}
						</p>
					</div>
				</div>

				<div className="flex justify-end items-center gap-3 mt-6">
					<button
						type="button"
						onClick={onClose}
						disabled={isLoading}
						className="bg-slate-50 hover:bg-slate-100 px-4 py-2 rounded-xl ring-1 ring-slate-200/60 font-medium text-slate-600 hover:text-slate-900 text-sm transition-all"
					>
						Cancel
					</button>
					<button
						type="button"
						onClick={onConfirm}
						disabled={isLoading}
						className={`px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-sm hover:shadow flex items-center gap-2 transition-all disabled:opacity-50 ${
							isCurrentlyBlocked
								? "bg-emerald-600 hover:bg-emerald-700"
								: "bg-rose-600 hover:bg-rose-700"
						}`}
					>
						{isLoading ? (
							<div className="border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin" />
						) : null}
						<span>
							{isCurrentlyBlocked
								? "Unblock Account"
								: "Block Account"}
						</span>
					</button>
				</div>
			</div>
		</div>
	);
};
