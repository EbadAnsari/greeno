import { Button } from "@/src/components/ui/Button";
import { AppRoute } from "@/src/routes/route";
import { useProfile } from "@/src/stores/index.store";
import { PhoneNumber } from "@fb/auth.utils";
import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

export function OtpVerificationPage() {
	const navigate = useNavigate();

	const { verifyOTP, loginWithOtp } = useProfile();

	const [otpCode, setOtpCode] = useState(["", "", "", "", "", ""]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [timer, setTimer] = useState(120);
	const { state }: { state: { phoneNumber: PhoneNumber } } = useLocation();

	const inputRef = useRef<HTMLInputElement[]>([]);

	// Auto-focus input
	useEffect(() => {
		inputRef.current[0]?.focus();
	}, []);

	// Resend countdown timer
	useEffect(() => {
		if (timer <= 0) return;
		const interval = setInterval(() => {
			setTimer((prev) => prev - 1);
		}, 1000);
		return () => clearInterval(interval);
	}, [timer]);

	function resetOTP() {
		setOtpCode(["", "", "", "", "", ""]);
		setLoading(false);
		inputRef.current[0]?.focus();
	}

	function handleChange(index: number, val: string) {
		if (!/^\d?$/.test(val)) return;
		const newDigits = [...otpCode];
		newDigits[index] = val;
		setOtpCode(newDigits);
		if (val && index < 5) inputRef.current[index + 1]?.focus();
		if (newDigits.every((d) => d)) submit(newDigits.join(""));
	}

	function handleKeyDown(index: number, e: KeyboardEvent<HTMLInputElement>) {
		if (e.key === "Backspace" && !otpCode[index] && index > 0) {
			inputRef.current[index - 1]?.focus();
		}
	}

	async function submit(code: string) {
		setError("");
		setLoading(true);

		try {
			await verifyOTP(code);
			navigate(AppRoute.auth.setup);
		} catch (err: any) {
			setError("Invalid OTP. Please try again.");
		} finally {
			resetOTP();
		}
	}

	async function handleResend() {
		if (timer > 0) return;
		setError("");

		try {
			await loginWithOtp(state.phoneNumber);
			setTimer(30);
		} catch (err: any) {
			setError(err?.message || "Failed to resend OTP. Please try again.");
		} finally {
			resetOTP();
		}
	}

	return (
		<div className="flex justify-center items-center px-4 py-8 min-h-[calc(100vh-14rem)]">
			<div className="relative bg-white shadow-slate-100/80 shadow-xl p-8 sm:p-10 border border-slate-100 rounded-3xl w-full max-w-md">
				{/* Top Header */}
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
						Verify OTP
					</h1>
					<p className="mt-1.5 font-medium text-slate-500 text-xs">
						Code sent to{" "}
						<span className="font-bold text-slate-800">
							{state.phoneNumber}
						</span>
					</p>
					<Link
						to={AppRoute.auth.login}
						className="inline-block mt-1 font-bold text-[#2e7d32] text-[11px] hover:underline"
					>
						Change Number
					</Link>
				</div>

				{/* Error Alert */}
				{error && (
					<div className="flex items-start gap-2.5 bg-rose-50 mb-6 p-3.5 border border-rose-200 rounded-2xl font-medium text-rose-800 text-xs">
						<span className="text-base leading-none">⚠️</span>
						<span className="flex-1">{error}</span>
					</div>
				)}

				{/* Form */}
				<div className="space-y-6">
					<div>
						<label className="block mb-2 font-bold text-slate-700 text-xs text-center">
							Enter 6-Digit Code
						</label>
						<div className="flex gap-3">
							{otpCode.map((code, index) => (
								<input
									key={index}
									ref={(el) => {
										inputRef.current[index] = el!;
										return inputRef.current[index];
									}}
									type="text"
									inputMode="numeric"
									maxLength={1}
									value={code}
									onChange={(e) =>
										handleChange(index, e.target.value)
									}
									onKeyDown={(e) => handleKeyDown(index, e)}
									className="bg-slate-50/70 focus:bg-white py-3.5 border border-slate-200 focus:border-[#2e7d32] rounded-2xl outline-none focus:ring-[#2e7d32]/20 focus:ring-2 w-full font-black text-slate-900 text-2xl text-center tracking-[0.4em] transition-all"
								/>
							))}
						</div>
					</div>

					<button
						type="submit"
						disabled={loading || otpCode.length !== 6}
						className="flex justify-center items-center gap-2 bg-[#2e7d32] hover:bg-[#256828] disabled:opacity-50 shadow-[#2e7d32]/20 shadow-md px-4 py-3.5 rounded-2xl w-full font-bold text-white text-sm active:scale-[0.99] transition-all cursor-pointer disabled:cursor-not-allowed"
					>
						{loading ? (
							<>
								<span className="border-2 border-white border-t-transparent rounded-full w-4 h-4 animate-spin" />
								<span>Verifying...</span>
							</>
						) : (
							<span>Verify & Continue</span>
						)}
					</button>
				</div>

				{/* Resend OTP */}
				<div className="mt-6 text-center">
					{timer > 0 ? (
						<p className="font-medium text-slate-400 text-xs">
							Resend code in{" "}
							<span className="font-bold text-slate-600">
								{timer}s
							</span>
						</p>
					) : (
						<Button
							loading={loading}
							onClick={handleResend}
							className="disabled:opacity-50 font-bold text-[#2e7d32] hover:text-[#256828] text-xs hover:underline cursor-pointer"
						>
							Resend Code
						</Button>
					)}
				</div>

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
