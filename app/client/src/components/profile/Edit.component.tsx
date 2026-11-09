import { Input } from "@components/ui/Input.ui";
import { AppRoutes } from "@routes";
import { useClientProfile } from "@stores/client";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function Edit() {
	const navigate = useNavigate();
	const { profile, updateClientProfile } = useClientProfile();
	const [fullName, setFullName] = useState(profile.details.fullName || "");
	const [mobileNumber, setMobileNumber] = useState(
		profile.details.mobileNumber || "",
	);
	const [email, setEmail] = useState(profile.details.email || "");
	const [dateOfBirth, setDateOfBirth] = useState(
		profile.details.dateOfBirth || "",
	);
	const [primaryHealthGoal, setPrimaryHealthGoal] = useState(
		profile.primaryHealthGoal || "",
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
			await updateClientProfile({
				"details.fullName": fullName.trim() || undefined,
				"details.mobileNumber": mobileNumber.trim() || undefined,
				"details.email": email.trim() || undefined,
				"details.dateOfBirth": dateOfBirth.trim() || undefined,
				primaryHealthGoal: primaryHealthGoal.trim() || undefined,
			});
			navigate(AppRoutes.app.profile.index);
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
					to={AppRoutes.app.profile.index}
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
					<Input
						type="text"
						value={fullName}
						label="Full Name"
						onChange={(e) => setFullName(e.target.value)}
						placeholder="e.g. Priya Sharma"
						error={errors.fullName}
					/>
				</div>

				{/* Mobile Number */}
				<div>
					<Input
						type="tel"
						label="Mobile Number"
						prefix="phone"
						maxLength={10}
						value={mobileNumber}
						onChange={(e) => setMobileNumber(e.target.value)}
						placeholder="9876543210"
						error={errors.mobileNumber}
						// className="bg-gray-50 py-3 pr-4 pl-12 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					/>
				</div>

				{/* Email Address */}
				<div>
					<Input
						type="email"
						value={email}
						prefix="at-sign"
						label="Email"
						onChange={(e) => setEmail(e.target.value)}
						placeholder="name@example.com"
						error={errors.email}
						// className="bg-gray-50 px-4 py-3 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					/>
				</div>

				{/* Date of Birth */}
				<div>
					<Input
						type="date"
						label="date of Birth (Optional)"
						prefix="calendar-heart"
						value={dateOfBirth}
						onChange={(e) => setDateOfBirth(e.target.value)}
						// className="bg-gray-50 px-4 py-3 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					/>
				</div>

				{/* Primary Health Goal */}
				<div>
					<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
						Primary Health Goal (Optional)
					</label>
					<Input
						type="select"
						value={primaryHealthGoal}
						options={[
							{
								label: "Iron & Hemoglobin Boost",
								value: "Iron & Hemoglobin Boost",
							},
							{
								label: "Weight Loss & Fiber",
								value: "Weight Loss & Fiber",
							},
							{
								label: "Diabetic Care & Low GI",
								value: "Diabetic Care & Low GI",
							},
							{
								label: "Glowing Skin & Antioxidants",
								value: "Glowing Skin & Antioxidants",
							},
							{
								label: "General Family Nutrition",
								value: "General Family Nutrition",
							},
						]}
						onChange={(e) => setPrimaryHealthGoal(e.target.value)}
						// className="bg-gray-50 px-4 py-3 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none w-full font-semibold text-gray-900 text-xs"
					/>
				</div>

				<div className="flex justify-center items-center gap-2 pt-2">
					<Link
						to={AppRoutes.app.profile.index}
						type="button"
						className="bg-gray-100 py-3 rounded-2xl w-1/2 font-extrabold text-gray-700 text-xs text-center"
					>
						Cancel
					</Link>
					<button
						type="submit"
						disabled={isSaving}
						className="flex-1 bg-[#2e7d32] hover:bg-[#256828] shadow-md py-3.5 rounded-2xl w-1/2 font-extrabold text-white text-xs transition-colors"
					>
						{isSaving ? "Saving Changes..." : "Save Profile"}
					</button>
				</div>
			</form>
		</div>
	);
}
