import { Button } from "@components/ui/Button";
import { Profile } from "@shared/types";
import { useProfile } from "@stores";
import { clientProfileCollection } from "@stores/client";
import { serverTimestamp } from "firebase/firestore";
import { useState } from "react";
import { Link } from "react-router-dom";

export function ProfileSetupPage() {
	const { user, profile, createProfile } = useProfile();

	const [fullName, setFullName] = useState(profile?.details.fullName || "");
	const [email, setEmail] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	async function handleSubmit() {
		setError("");

		const trimmedName = fullName.trim();
		if (!trimmedName) {
			setError("Please enter your name to continue.");
			return;
		}

		setLoading(true);
		try {
			if (!user) throw new Error("No authenticated user found");
			else if (!user.phoneNumber)
				throw new Error("Phone Number not found");

			await createProfile(clientProfileCollection, {
				uid: user.uid,
				role: Profile.Role.User,
				details: {
					fullName: fullName,
					mobileNumber: user?.phoneNumber,
					email,
					emailVerified: false,
					isBlocked: false,
				},
				createdAt: serverTimestamp(),
			});
		} catch (err: any) {
			console.error(err);
			setError(
				err?.message || "Failed to save profile. Please try again.",
			);
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="flex justify-center items-center px-4 py-8 min-h-[calc(100vh-14rem)]">
			<div className="relative bg-white shadow-slate-100/80 shadow-xl p-8 sm:p-10 border border-slate-100 rounded-3xl w-full max-w-md">
				{/* Header */}
				<div className="mb-8 text-center">
					<div className="inline-flex justify-center items-center bg-emerald-50 mb-3 rounded-2xl w-12 h-12 text-[#2e7d32] text-xl">
						👋
					</div>
					<h1 className="font-heading font-bold text-slate-900 text-xl">
						Complete Your Profile
					</h1>
					<p className="mt-1.5 font-medium text-slate-500 text-xs">
						Welcome to Upgrade Mandi! What should we call you?
					</p>
				</div>

				{/* Error Alert */}
				{error && (
					<div className="flex items-start gap-2.5 bg-rose-50 mb-6 p-3.5 border border-rose-200 rounded-2xl font-medium text-rose-800 text-xs">
						<span className="text-base leading-none">⚠️</span>
						<span className="flex-1">{error}</span>
					</div>
				)}

				{/* Form */}
				<div className="space-y-4">
					<div>
						<label className="block mb-1.5 font-bold text-slate-700 text-xs">
							Your Full Name{" "}
							<span className="text-rose-500">*</span>
						</label>
						<input
							type="text"
							required
							autoFocus
							value={fullName}
							onChange={(e) => {
								setError("");
								setFullName(e.target.value);
							}}
							placeholder="e.g. Priya Sharma"
							className="bg-slate-50/70 focus:bg-white px-4 py-3.5 border border-slate-200 focus:border-[#2e7d32] rounded-2xl outline-none focus:ring-[#2e7d32]/20 focus:ring-2 w-full placeholder:font-normal font-semibold text-slate-900 placeholder:text-slate-400 text-sm transition-all"
						/>
					</div>

					<div>
						<label className="block mb-1.5 font-bold text-slate-700 text-xs">
							Email Address{" "}
							<span className="font-normal text-slate-400">
								(Optional)
							</span>
						</label>
						<input
							type="email"
							value={email}
							onChange={(e) => setEmail(e.target.value)}
							placeholder="e.g. priya@example.com"
							className="bg-slate-50/70 focus:bg-white px-4 py-3.5 border border-slate-200 focus:border-[#2e7d32] rounded-2xl outline-none focus:ring-[#2e7d32]/20 focus:ring-2 w-full placeholder:font-normal font-semibold text-slate-900 placeholder:text-slate-400 text-sm transition-all"
						/>
					</div>

					<Button
						loading={loading}
						disabled={!fullName.trim() && !email.trim()}
						onClick={handleSubmit}
						className="flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256828] disabled:opacity-50 shadow-[#2e7d32]/20 shadow-md mt-2 px-4 py-3.5 rounded-2xl w-full font-bold text-white text-sm active:scale-[0.99] transition-all cursor-pointer disabled:cursor-not-allowed"
					>
						Save Profile
					</Button>
				</div>

				{/* Bottom back to store */}
				<div className="mt-8 pt-6 border-slate-100 border-t text-center">
					<Link
						to="/"
						className="font-semibold text-slate-500 hover:text-slate-800 text-xs transition-colors"
					>
						← Skip to Store
					</Link>
				</div>
			</div>
		</div>
	);
}
