import { Profile } from "@shared/types";
import { Check, Mail, Phone, Shield, ShieldAlert, User } from "lucide-react";

interface UserTableProps {
	users: Profile.Profile[];
	onToggleBlock: (user: Profile.Profile) => void;
	actionLoading: boolean;
}

export function UserTable({
	users,
	onToggleBlock,
	actionLoading,
}: UserTableProps) {
	if (users.length === 0) {
		return (
			<div className="bg-white shadow-xs p-12 rounded-2xl ring-1 ring-slate-100 text-center">
				<User className="mx-auto mb-3 w-12 h-12 text-slate-300" />
				<h3 className="font-semibold text-slate-800 text-base">
					No customers found
				</h3>
				<p className="mt-1 text-slate-500 text-sm">
					Customer profiles will appear as users register and log in.
				</p>
			</div>
		);
	}

	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] rounded-2xl ring-1 ring-slate-100 overflow-hidden">
			<div className="overflow-x-auto">
				<table className="w-full text-left border-collapse">
					<thead>
						<tr className="bg-slate-50/80 border-slate-100 border-b font-semibold text-slate-500 text-xs uppercase tracking-wider">
							<th className="px-4 sm:px-6 py-3.5">Customer</th>
							<th className="px-4 py-3.5">Contact</th>
							<th className="px-4 py-3.5">Health Goal</th>
							<th className="px-4 py-3.5">Role</th>
							<th className="px-4 py-3.5">Account Status</th>
							<th className="px-4 sm:px-6 py-3.5 text-right">
								Actions
							</th>
						</tr>
					</thead>
					<tbody className="divide-y divide-slate-100 text-sm">
						{users.map((user) => {
							const isBlocked =
								user.type === Profile.Type.Client &&
								!!user.isBlocked;

							return (
								<tr
									key={user.uid}
									className="hover:bg-slate-50/70 transition-colors duration-150"
								>
									{/* Customer Name & Avatar */}
									<td className="px-4 sm:px-6 py-3.5">
										<div className="flex items-center gap-3">
											{user.photoURL ? (
												<img
													src={user.photoURL}
													alt={user.fullName}
													className="rounded-full ring-1 ring-slate-200/60 w-10 h-10 object-cover"
												/>
											) : (
												<div className="flex justify-center items-center bg-emerald-50 rounded-full ring-1 ring-emerald-600/10 w-10 h-10 font-bold text-emerald-700 text-sm">
													{user.fullName
														? user.fullName[0].toUpperCase()
														: "U"}
												</div>
											)}
											<div>
												<div className="font-bold text-slate-900">
													{user.fullName ||
														"Anonymous Customer"}
												</div>
												<div className="font-mono text-slate-400 text-xs">
													UID: {user.uid.slice(-6)}
												</div>
											</div>
										</div>
									</td>

									{/* Contact Info */}
									<td className="px-4 py-3.5">
										{user.mobileNumber && (
											<div className="flex items-center gap-1.5 font-medium text-slate-800 text-xs">
												<Phone className="w-3.5 h-3.5 text-slate-400" />
												{user.mobileNumber}
											</div>
										)}
										{user.email && (
											<div className="flex items-center gap-1.5 mt-0.5 text-slate-500 text-xs">
												<Mail className="w-3.5 h-3.5 text-slate-400" />
												{user.email}
											</div>
										)}
									</td>

									{/* Health Goal */}
									<td className="px-4 py-3.5 text-slate-500 text-xs whitespace-nowrap">
										{user.type === Profile.Type.Client &&
										user.primaryHealthGoal ? (
											<span className="bg-emerald-50 px-2.5 py-0.5 rounded-full ring-1 ring-emerald-600/15 ring-inset font-medium text-emerald-700 text-xs">
												{user.primaryHealthGoal}
											</span>
										) : (
											<span className="text-slate-300">
												—
											</span>
										)}
									</td>

									{/* Role */}
									<td className="px-4 py-3.5 whitespace-nowrap">
										{user.type === Profile.Type.Admin ? (
											<span className="inline-flex items-center gap-1 bg-slate-100 px-2.5 py-0.5 rounded-full font-semibold text-slate-700 text-xs">
												<Shield className="w-3 h-3 text-emerald-600" />
												Admin
											</span>
										) : (
											<span className="font-medium text-slate-500 text-xs">
												Customer
											</span>
										)}
									</td>

									{/* Status */}
									<td className="px-4 py-3.5 whitespace-nowrap">
										{isBlocked ? (
											<span className="inline-flex items-center gap-1.5 bg-rose-50 px-2.5 py-0.5 rounded-full ring-1 ring-rose-600/15 ring-inset font-semibold text-rose-700 text-xs">
												<ShieldAlert className="w-3 h-3 text-rose-600" />
												Blocked
											</span>
										) : (
											<span className="inline-flex items-center gap-1.5 bg-emerald-50 px-2.5 py-0.5 rounded-full ring-1 ring-emerald-600/15 ring-inset font-semibold text-emerald-700 text-xs">
												<Check className="w-3 h-3 text-emerald-600" />
												Active
											</span>
										)}
									</td>

									{/* Actions */}
									<td className="px-4 sm:px-6 py-3.5 text-right whitespace-nowrap">
										<button
											onClick={() => onToggleBlock(user)}
											disabled={
												actionLoading ||
												user.type === Profile.Type.Admin
											}
											title={
												user.type === Profile.Type.Admin
													? "Cannot block admin"
													: isBlocked
														? "Unblock User"
														: "Block User"
											}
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
}
