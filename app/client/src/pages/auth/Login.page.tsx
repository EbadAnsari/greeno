import { Button } from "@/src/components/ui/Button";
import { AppRoute } from "@/src/pages/routes/route";
import { useProfile } from "@/src/stores/index.store";
import { PhoneNumber } from "@fb/auth.utils";
import { MouseEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export function LoginPage() {
	const navigate = useNavigate();

	const { loginWithOtp } = useProfile();

	const [phoneDigits, setPhoneDigits] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	function handleClick(e: MouseEvent<HTMLButtonElement>) {
		e.preventDefault();
		setError("");

		const cleanNumber = phoneDigits?.replace(/\D/g, "");
		if (cleanNumber?.length !== 10) {
			setError("Please enter a valid 10-digit mobile number.");
			return;
		}

		setLoading(true);
		const formattedPhone: PhoneNumber = `+91${cleanNumber}`;

		loginWithOtp(formattedPhone)
			.then(() => {
				navigate(AppRoute.auth.otp, {
					state: { phoneNumber: formattedPhone },
				});
			})
			.catch((error) => {
				console.error("Login OTP error:", error);
				const code = error?.code || "";
				if (code === "auth/invalid-phone-number") {
					setError(
						"Invalid phone number format. Please check and try again.",
					);
				} else if (code === "auth/too-many-requests") {
					setError(
						"Too many attempts. Please try again after some time.",
					);
				} else if (
					code === "auth/quota-exceeded" ||
					code === "auth/billing-not-enabled"
				) {
					setError(
						"SMS quota reached or phone billing inactive. Please check configuration.",
					);
				} else {
					setError(
						error?.message ||
							"Failed to send OTP code. Please try again.",
					);
				}
			})
			.finally(() => {
				setLoading(false);
			});
	}

	return (
		<div className="flex justify-center items-center px-4 py-8 min-h-[calc(100vh-14rem)]">
			<div
				id="recaptcha-container"
				className="hidden"
				aria-hidden="true"
			/>
			{/* Clean, focused auth card */}
			<div className="relative bg-white shadow-slate-100/80 shadow-xl p-8 sm:p-10 border border-slate-100 rounded-3xl w-full max-w-md">
				{/* Top Brand Logo / Header */}
				<div className="mb-8 text-center">
					<Link to="/" className="group inline-block mb-3">
						<span className="font-heading font-black text-slate-900 text-2xl tracking-tight">
							UPGRADE{" "}
							<span className="font-serif font-normal text-[#2e7d32] italic">
								MANDI
							</span>
						</span>
					</Link>
					<h1 className="font-heading font-bold text-slate-900 text-xl">
						Login / Register
					</h1>
					<p className="mt-1.5 font-medium text-slate-500 text-xs">
						Enter your 10-digit phone number to receive a
						verification OTP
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
				<form className="space-y-5">
					<div>
						<label className="block mb-1.5 font-bold text-slate-700 text-xs">
							Mobile Number
						</label>
						<div className="flex bg-slate-50/50 focus-within:bg-white border border-slate-200 focus-within:border-[#2e7d32] rounded-2xl focus-within:ring-[#2e7d32]/20 focus-within:ring-2 overflow-hidden transition-all">
							<span className="inline-flex items-center bg-slate-100/80 px-4 border-slate-200 border-r font-bold text-slate-600 text-xs">
								🇮🇳 +91
							</span>
							<input
								type="tel"
								inputMode="numeric"
								pattern="[0-9]*"
								maxLength={10}
								autoFocus
								value={phoneDigits ?? ""}
								onChange={(e) => {
									setError("");
									setPhoneDigits(
										e.target.value.replace(/\D/g, ""),
									);
								}}
								placeholder="Enter 10-digit number"
								className="flex-1 bg-transparent px-4 py-3.5 outline-none placeholder:font-normal font-semibold text-slate-900 placeholder:text-slate-400 text-sm tracking-wider"
							/>
						</div>
					</div>

					<Button
						onClick={handleClick}
						disabled={phoneDigits?.length !== 10}
						loading={loading}
						className="flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256828] disabled:opacity-50 shadow-[#2e7d32]/20 shadow-md px-4 py-3.5 rounded-2xl w-full font-bold text-white text-sm active:scale-[0.99] transition-all cursor-pointer disabled:cursor-not-allowed"
					>
						Send OTP
					</Button>
				</form>

				{/* Bottom back to store */}
				<div className="mt-8 pt-6 border-slate-100 border-t text-center">
					<Link
						to="/"
						className="font-semibold text-slate-500 hover:text-slate-800 text-xs transition-colors"
					>
						← Back to Store
					</Link>
				</div>
			</div>
		</div>
	);
}
