import { AppRoute } from "@/src/routes/route";
import { useProfile } from "@/src/stores/index.store";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function Edit() {
	const navigate = useNavigate();
	const { profile, updateUserProfile } = useProfile();
	const [fullName, setFullName] = useState(profile?.fullName || "");
	const [mobileNumber, setMobileNumber] = useState(
		profile?.mobileNumber || "",
	);
	const [email, setEmail] = useState(profile?.email || "");
	const [dateOfBirth, setDateOfBirth] = useState(profile?.dateOfBirth || "");
	const [primaryHealthGoal, setPrimaryHealthGoal] = useState(
		profile?.primaryHealthGoal || "",
	);

	const [errors, setErrors] = useState<{ [key: string]: string }>({});
	const [isSaving, setIsSaving] = useState(false);

	const validate = () => {
		const errs: { [key: string]: string } = {};

		if (!fullName.trim() && !email.trim()) {
			errs.fullName = "Full name or email is required";
		}

		if (mobileNumber.trim()) {
			const cleanMobile = mobileNumber.replace(/\D/g, "");
			if (cleanMobile.length !== 10) {
				errs.mobileNumber = "Enter a valid 10-digit mobile number";
			}
		}

		if (email.trim() && !/\S+@\S+\.\S+/.test(email.trim())) {
			errs.email = "Enter a valid email address";
		}

		setErrors(errs);
		return Object.keys(errs).length === 0;
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!validate()) return;

		setIsSaving(true);
		try {
			await updateUserProfile({
				fullName: fullName.trim() || undefined,
				mobileNumber: mobileNumber.trim() || undefined,
				email: email.trim() || undefined,
				dateOfBirth: dateOfBirth.trim() || undefined,
				primaryHealthGoal: primaryHealthGoal.trim() || undefined,
			});
			navigate(AppRoute.app.profile.index);
		} catch (err: any) {
			console.error("Failed to update profile:", err);
			setErrors({
				form:
					err?.message ||
					"Failed to update profile. Please try again.",
			});
		} finally {
			setIsSaving(false);
		}
	};

	return (
		<div className="space-y-5 animate-fade-in">
			{/* Top Bar */}
			<div className="flex items-center gap-3 pb-3 border-gray-100 border-b">
				<Link
					to={AppRoute.app.profile.index}
					className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-600 transition-colors"
				>
					<span className="text-xl material-symbols-outlined">
						arrow_back
					</span>
				</Link>
				<div>
					<h2 className="font-heading font-extrabold text-gray-900 text-base">
						Edit Personal Profile
					</h2>
					<p className="font-medium text-gray-500 text-xs">
						Manage your details and health goals
					</p>
				</div>
			</div>

			<form onSubmit={handleSubmit} className="space-y-4">
				{/* Full Name */}
				<div>
					<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
						Full Name
					</label>
					<input
						type="text"
						value={fullName}
						onChange={(e) => setFullName(e.target.value)}
						placeholder="e.g. Priya Sharma"
						className="bg-gray-50 px-4 py-3 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					/>
					{errors.fullName && (
						<p className="mt-1 font-bold text-[10px] text-rose-500">
							{errors.fullName}
						</p>
					)}
				</div>

				{/* Mobile Number */}
				<div>
					<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
						Mobile Number
					</label>
					<div className="relative">
						<span className="top-3 left-3.5 absolute font-extrabold text-gray-400 text-xs">
							+91
						</span>
						<input
							type="tel"
							maxLength={10}
							value={mobileNumber}
							onChange={(e) => setMobileNumber(e.target.value)}
							placeholder="9876543210"
							className="bg-gray-50 py-3 pr-4 pl-12 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
						/>
					</div>
					{errors.mobileNumber && (
						<p className="mt-1 font-bold text-[10px] text-rose-500">
							{errors.mobileNumber}
						</p>
					)}
				</div>

				{/* Email Address */}
				<div>
					<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
						Email Address
					</label>
					<input
						type="email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						placeholder="name@example.com"
						className="bg-gray-50 px-4 py-3 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					/>
					{errors.email && (
						<p className="mt-1 font-bold text-[10px] text-rose-500">
							{errors.email}
						</p>
					)}
				</div>

				{/* Date of Birth */}
				<div>
					<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
						Date of Birth (Optional)
					</label>
					<input
						type="date"
						value={dateOfBirth}
						onChange={(e) => setDateOfBirth(e.target.value)}
						className="bg-gray-50 px-4 py-3 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					/>
				</div>

				{/* Primary Health Goal */}
				<div>
					<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
						Primary Health Goal (Optional)
					</label>
					<select
						value={primaryHealthGoal}
						onChange={(e) => setPrimaryHealthGoal(e.target.value)}
						className="bg-gray-50 px-4 py-3 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					>
						<option value="">Select a Health Goal</option>
						<option value="Iron & Hemoglobin Boost">
							Iron & Hemoglobin Boost
						</option>
						<option value="Weight Loss & Fiber">
							Weight Loss & Fiber
						</option>
						<option value="Diabetic Care & Low GI">
							Diabetic Care & Low GI
						</option>
						<option value="Glowing Skin & Antioxidants">
							Glowing Skin & Antioxidants
						</option>
						<option value="General Family Nutrition">
							General Family Nutrition
						</option>
					</select>
				</div>

				<div className="flex items-center gap-2 pt-2">
					<Link
						to={AppRoute.app.profile.index}
						type="button"
						className="bg-gray-100 py-3 rounded-2xl w-1/3 font-extrabold text-gray-700 text-xs"
					>
						Cancel
					</Link>
					<button
						type="submit"
						disabled={isSaving}
						className="flex-1 bg-[#2e7d32] hover:bg-[#256828] shadow-md py-3.5 rounded-2xl font-extrabold text-white text-xs transition-colors"
					>
						{isSaving ? "Saving Changes..." : "Save Profile"}
					</button>
				</div>
			</form>
		</div>
	);
}
