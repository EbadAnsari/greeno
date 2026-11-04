import { Profile } from "@shared/types";
import { Check, Shield } from "lucide-react";
import React, { useState } from "react";

interface AdminProfileFormProps {
	profile: Profile.Admin | null;
	isSaving: boolean;
	onSave: (data: Partial<Profile.Admin>) => Promise<void>;
}

export function AdminProfileForm({
	profile,
	isSaving,
	onSave,
}: AdminProfileFormProps) {
	const [fullName, setFullName] = useState(profile?.fullName || "");
	const [email, setEmail] = useState(profile?.email || "");
	const [mobileNumber, setMobileNumber] = useState(
		profile?.mobileNumber || "",
	);
	const [photoURL, setPhotoURL] = useState(profile?.photoURL || "");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		await onSave({
			fullName,
			email: email || undefined,
			mobileNumber,
			photoURL: photoURL || undefined,
		});
	};

	return (
		<div className="bg-white shadow-[0_1px_3px_0_rgba(0,0,0,0.03),0_1px_2px_-1px_rgba(0,0,0,0.02)] p-6 rounded-2xl ring-1 ring-slate-100 max-w-2xl">
			<div className="flex items-center gap-4 pb-6 border-slate-100 border-b">
				{photoURL ? (
					<img
						src={photoURL}
						alt={fullName}
						className="shadow-xs rounded-2xl ring-1 ring-slate-200/60 w-16 h-16 object-cover"
					/>
				) : (
					<div className="flex justify-center items-center bg-emerald-50 rounded-2xl ring-1 ring-emerald-600/15 w-16 h-16 font-bold text-emerald-700 text-xl">
						{fullName ? fullName[0].toUpperCase() : "A"}
					</div>
				)}
				<div>
					<h3 className="font-bold text-slate-900 text-lg">
						{fullName || "Admin ClientProfile"}
					</h3>
					<div className="flex items-center gap-2 mt-1">
						<span className="inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-0.5 rounded-full ring-1 ring-emerald-600/15 font-semibold text-emerald-700 text-xs">
							<Shield className="w-3 h-3 text-emerald-600" />
							Administrator Access
						</span>
					</div>
				</div>
			</div>

			<form onSubmit={handleSubmit} className="space-y-4 mt-6">
				<div className="space-y-1.5">
					<label className="font-semibold text-slate-600 text-xs">
						Full Name *
					</label>
					<input
						required
						type="text"
						value={fullName}
						onChange={(e) => setFullName(e.target.value)}
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white px-3.5 py-2 rounded-xl outline-none ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 w-full text-slate-800 placeholder:text-slate-400 text-sm transition-all"
					/>
				</div>

				<div className="space-y-1.5">
					<label className="font-semibold text-slate-600 text-xs">
						Mobile Phone Number *
					</label>
					<input
						required
						type="tel"
						value={mobileNumber}
						onChange={(e) => setMobileNumber(e.target.value)}
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white px-3.5 py-2 rounded-xl outline-none ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 w-full text-slate-800 placeholder:text-slate-400 text-sm transition-all"
					/>
				</div>

				<div className="space-y-1.5">
					<label className="font-semibold text-slate-600 text-xs">
						Email Address
					</label>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white px-3.5 py-2 rounded-xl outline-none ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 w-full text-slate-800 placeholder:text-slate-400 text-sm transition-all"
					/>
				</div>

				<div className="space-y-1.5">
					<label className="font-semibold text-slate-600 text-xs">
						Avatar Image URL
					</label>
					<input
						type="url"
						value={photoURL}
						onChange={(e) => setPhotoURL(e.target.value)}
						placeholder="https://..."
						className="bg-slate-50/70 hover:bg-slate-50 focus:bg-white px-3.5 py-2 rounded-xl outline-none ring-1 ring-slate-200/60 focus:ring-2 focus:ring-emerald-500/20 w-full text-slate-800 placeholder:text-slate-400 text-sm transition-all"
					/>
				</div>

				<div className="flex justify-end items-center pt-4 border-slate-100 border-t">
					<button
						type="submit"
						disabled={isSaving}
						className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 shadow-emerald-600/20 shadow-sm hover:shadow px-5 py-2 rounded-xl font-semibold text-white text-sm transition-all cursor-pointer"
					>
						{isSaving ? (
							<div className="border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin" />
						) : (
							<Check className="w-4 h-4" />
						)}
						<span>Save Changes</span>
					</button>
				</div>
			</form>
		</div>
	);
}
