import { Profile } from "@shared/types";
import { Check, Mail, Phone, Shield, User } from "lucide-react";
import React, { useState } from "react";

interface AdminProfileFormProps {
	profile: Profile | null;
	isSaving: boolean;
	onSave: (data: Partial<Profile>) => Promise<void>;
}

export const AdminProfileForm: React.FC<AdminProfileFormProps> = ({
	profile,
	isSaving,
	onSave,
}) => {
	const [fullName, setFullName] = useState(profile?.fullName || "");
	const [email, setEmail] = useState(profile?.email || "");
	const [mobileNumber, setMobileNumber] = useState(
		profile?.mobileNumber || "",
	);
	const [photoURL, setPhotoURL] = useState(profile?.photoURL || "");
	const [primaryHealthGoal, setPrimaryHealthGoal] = useState(
		profile?.primaryHealthGoal || "",
	);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		await onSave({
			fullName,
			email: email || undefined,
			mobileNumber,
			photoURL: photoURL || undefined,
			primaryHealthGoal: primaryHealthGoal || undefined,
		});
	};

	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] ring-1 ring-slate-100 rounded-2xl p-6 max-w-2xl">
			<div className="flex items-center gap-4 pb-6 border-b border-slate-100">
				{photoURL ? (
					<img
						src={photoURL}
						alt={fullName}
						className="w-16 h-16 rounded-2xl object-cover ring-1 ring-slate-200/60 shadow-xs"
					/>
				) : (
					<div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15 flex items-center justify-center font-bold text-xl">
						{fullName ? fullName[0].toUpperCase() : "A"}
					</div>
				)}
				<div>
					<h3 className="text-lg font-bold text-slate-900">
						{fullName || "Admin Profile"}
					</h3>
					<div className="flex items-center gap-2 mt-1">
						<span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/15">
							<Shield className="w-3 h-3 text-emerald-600" />
							Administrator Access
						</span>
					</div>
				</div>
			</div>

			<form onSubmit={handleSubmit} className="mt-6 space-y-4">
				<div className="space-y-1.5">
					<label className="text-xs font-semibold text-slate-600">
						Full Name *
					</label>
					<input
						required
						type="text"
						value={fullName}
						onChange={(e) => setFullName(e.target.value)}
						className="w-full bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
					/>
				</div>

				<div className="space-y-1.5">
					<label className="text-xs font-semibold text-slate-600">
						Mobile Phone Number *
					</label>
					<input
						required
						type="tel"
						value={mobileNumber}
						onChange={(e) => setMobileNumber(e.target.value)}
						className="w-full bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
					/>
				</div>

				<div className="space-y-1.5">
					<label className="text-xs font-semibold text-slate-600">
						Email Address
					</label>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="w-full bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
					/>
				</div>

				<div className="space-y-1.5">
					<label className="text-xs font-semibold text-slate-600">
						Avatar Image URL
					</label>
					<input
						type="url"
						value={photoURL}
						onChange={(e) => setPhotoURL(e.target.value)}
						placeholder="https://..."
						className="w-full bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
					/>
				</div>

				<div className="space-y-1.5">
					<label className="text-xs font-semibold text-slate-600">
						Health Focus / Note
					</label>
					<input
						type="text"
						value={primaryHealthGoal}
						onChange={(e) => setPrimaryHealthGoal(e.target.value)}
						placeholder="e.g. Organic Nutrition"
						className="w-full bg-slate-50/70 hover:bg-slate-50 focus:bg-white ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 rounded-xl px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all"
					/>
				</div>

				<div className="pt-4 border-t border-slate-100 flex items-center justify-end">
					<button
						type="submit"
						disabled={isSaving}
						className="px-5 py-2 rounded-xl text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm hover:shadow shadow-emerald-600/20 flex items-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
					>
						{isSaving ? (
							<div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
						) : (
							<Check className="w-4 h-4" />
						)}
						<span>Save Changes</span>
					</button>
				</div>
			</form>
		</div>
	);
};
