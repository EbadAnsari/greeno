import { Profile } from "@shared/types";
import { Check, Mail, Phone, Shield, ShieldAlert, User, UserX } from "lucide-react";
import React from "react";

interface UserTableProps {
	users: Profile[];
	onToggleBlock: (user: Profile) => void;
	actionLoading: boolean;
}

export const UserTable: React.FC<UserTableProps> = ({
	users,
	onToggleBlock,
	actionLoading,
}) => {
	if (users.length === 0) {
		return (
			<div className="bg-white ring-1 ring-slate-100 rounded-2xl p-12 text-center shadow-xs">
				<User className="w-12 h-12 mx-auto text-slate-300 mb-3" />
				<h3 className="font-semibold text-slate-800 text-base">
					No customers found
				</h3>
				<p className="text-sm text-slate-500 mt-1">
					Customer profiles will appear as users register and log in.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] ring-1 ring-slate-100 rounded-2xl overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="border-b border-slate-100 bg-slate-50/80 text-xs font-semibold text-slate-500 uppercase tracking-wider">
							<th className="py-3.5 px-4 sm:px-6">Customer</th>
							<th className="py-3.5 px-4">Contact</th>
							<th className="py-3.5 px-4">Health Goal</th>
							<th className="py-3.5 px-4">Role</th>
							<th className="py-3.5 px-4">Account Status</th>
							<th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-100 text-sm">
						{users.map((user) => {
							const isBlocked = !!user.isBlocked;

							return (
								<tr
									key={user.uid}
									className="hover:bg-slate-50/70 transition-colors duration-150"
								>
									{/* Customer Name & Avatar */}
									<td className="py-3.5 px-4 sm:px-6">
										<div className="flex items-center gap-3">
											{user.photoURL ? (
												<img
													src={user.photoURL}
													alt={user.fullName}
													className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200/60"
												/>
											) : (
												<div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-sm ring-1 ring-emerald-600/10">
													{user.fullName ? user.fullName[0].toUpperCase() : "U"}
												</div>
											)}
											<div>
												<div className="font-bold text-slate-900">
													{user.fullName || "Anonymous Customer"}
												</div>
												<div className="text-xs text-slate-400 font-mono">
													UID: {user.uid.slice(-6)}
												</div>
											</div>
										</div>
									</td>

									{/* Contact Info */}
									<td className="py-3.5 px-4">
										{user.mobileNumber && (
											<div className="text-xs text-slate-800 flex items-center gap-1.5 font-medium">
												<Phone className="w-3.5 h-3.5 text-slate-400" />
												{user.mobileNumber}
											</div>
										)}
										{user.email && (
											<div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
												<Mail className="w-3.5 h-3.5 text-slate-400" />
												{user.email}
											</div>
										)}
									</td>

									{/* Health Goal */}
									<td className="py-3.5 px-4 text-slate-500 text-xs whitespace-nowrap">
										{user.primaryHealthGoal ? (
											<span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-medium text-xs ring-1 ring-inset ring-emerald-600/15">
												{user.primaryHealthGoal}
											</span>
										) : (
											<span className="text-slate-300">—</span>
										)}
									</td>

									{/* Role */}
									<td className="py-3.5 px-4 whitespace-nowrap">
										{user.admin ? (
											<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
												<Shield className="w-3 h-3 text-emerald-600" />
												Admin
											</span>
										) : (
											<span className="text-xs font-medium text-slate-500">
												Customer
											</span>
										)}
									</td>

									{/* Status */}
									<td className="py-3.5 px-4 whitespace-nowrap">
										{isBlocked ? (
											<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/15">
												<ShieldAlert className="w-3 h-3 text-rose-600" />
												Blocked
											</span>
										) : (
											<span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/15">
												<Check className="w-3 h-3 text-emerald-600" />
												Active
											</span>
										)}
									</td>

									{/* Actions */}
									<td className="py-3.5 px-4 sm:px-6 text-right whitespace-nowrap">
										<button
											onClick={() => onToggleBlock(user)}
											disabled={actionLoading || user.admin}
											title={user.admin ? "Cannot block admin" : isBlocked ? "Unblock User" : "Block User"}
											className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all disabled:opacity-40 cursor-pointer ${
												isBlocked
													? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80 ring-1 ring-emerald-600/15"
													: "bg-rose-50 text-rose-600 hover:bg-rose-100/80 ring-1 ring-rose-600/15"
											}`}
										>
											{isBlocked ? "Unblock" : "Block"}
										</button>
									</td>
								</tr>
							);
						})}
					</tbody>
				</table>
			</div>
		</div>
	);
};
