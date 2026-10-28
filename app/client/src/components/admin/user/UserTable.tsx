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
			<div className="bg-card/40 border border-border/60 rounded-2xl p-12 text-center">
				<User className="w-12 h-12 mx-auto text-muted-foreground/50 mb-3" />
				<h3 className="font-semibold text-foreground text-base">
					No customers found
				</h3>
				<p className="text-sm text-muted-foreground mt-1">
					Customer profiles will appear as users register and log in.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-card/70 border border-border/60 rounded-2xl shadow-sm backdrop-blur-md overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="border-b border-border/60 bg-muted/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
							<th className="py-3.5 px-4 sm:px-6">Customer</th>
							<th className="py-3.5 px-4">Contact</th>
							<th className="py-3.5 px-4">Health Goal</th>
							<th className="py-3.5 px-4">Role</th>
							<th className="py-3.5 px-4">Account Status</th>
							<th className="py-3.5 px-4 sm:px-6 text-right">Actions</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-border/40 text-sm">
						{users.map((user) => {
							const isBlocked = !!user.isBlocked;

							return (
								<tr
									key={user.uid}
									className="hover:bg-muted/30 transition-colors duration-150"
								>
									{/* Customer Name & Avatar */}
									<td className="py-3.5 px-4 sm:px-6">
										<div className="flex items-center gap-3">
											{user.photoURL ? (
												<img
													src={user.photoURL}
													alt={user.fullName}
													className="w-10 h-10 rounded-full object-cover border border-border"
												/>
											) : (
												<div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
													{user.fullName ? user.fullName[0].toUpperCase() : "U"}
												</div>
											)}
											<div>
												<div className="font-semibold text-foreground">
													{user.fullName || "Anonymous Customer"}
												</div>
												<div className="text-xs text-muted-foreground font-mono">
													UID: {user.uid.slice(-6)}
												</div>
											</div>
										</div>
									</td>

									{/* Contact Info */}
									<td className="py-3.5 px-4">
										{user.mobileNumber && (
											<div className="text-xs text-foreground flex items-center gap-1.5 font-medium">
												<Phone className="w-3.5 h-3.5 text-muted-foreground" />
												{user.mobileNumber}
											</div>
										)}
										{user.email && (
											<div className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
												<Mail className="w-3.5 h-3.5" />
												{user.email}
											</div>
										)}
									</td>

									{/* Health Goal */}
									<td className="py-3.5 px-4 text-muted-foreground text-xs whitespace-nowrap">
										{user.primaryHealthGoal ? (
											<span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/20">
												{user.primaryHealthGoal}
											</span>
										) : (
											<span className="text-muted-foreground/60">—</span>
										)}
									</td>

									{/* Role */}
									<td className="py-3.5 px-4 whitespace-nowrap">
										{user.admin ? (
											<span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
												<Shield className="w-3 h-3" />
												Admin
											</span>
										) : (
											<span className="text-xs font-medium text-muted-foreground">
												Customer
											</span>
										)}
									</td>

									{/* Status */}
									<td className="py-3.5 px-4 whitespace-nowrap">
										{isBlocked ? (
											<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-500 border border-rose-500/20">
												<ShieldAlert className="w-3 h-3" />
												Blocked
											</span>
										) : (
											<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
												<Check className="w-3 h-3" />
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
											className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all disabled:opacity-40 ${
												isBlocked
													? "border-emerald-500/30 text-emerald-500 hover:bg-emerald-500/10"
													: "border-rose-500/30 text-rose-500 hover:bg-rose-500/10"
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
