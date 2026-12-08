import { Button } from "@components/ui/Button";
import { AppRoutes } from "@routes";
import { PhoneNumber } from "@services";
import { useProfile } from "@stores";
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

	useEffect(() => {
		inputRef.current[0]?.focus();
	}, []);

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
			navigate(AppRoutes.auth.setup);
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
		<main className="flex flex-col bg-[#faf7f0] px-5 pt-4.5 pb-13.75 min-h-dvh text-[#60635b] text-[15px] leading-[1.45]">
			<div className="flex flex-col gap-[clamp(12px,2.3vh,23px)] m-auto w-full max-w-105 min-[600px]:max-w-92.5 text-center">
				<header className="flex justify-between items-center min-h-15">
					<Link
						to={AppRoutes.auth.login}
						aria-label="Back to login"
						className="place-items-center grid bg-[#fcfaf5] shadow-[0_2px_6px_#00000012] rounded-full w-12 h-12 text-[#29451c]"
					>
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2.5"
							strokeLinecap="round"
							strokeLinejoin="round"
						>
							<path d="M19 12H5m7-7-7 7 7 7" />
						</svg>
					</Link>
					<img
						src="/public/company-logo.webp"
						alt="greenO"
						className="w-24 h-auto mix-blend-multiply"
					/>
					<span className="w-12" aria-hidden="true" />
				</header>

				<img
					src="/public/otp-page-banner.webp"
					alt=""
					className="self-center w-[clamp(140px,45vw,175px)] min-[600px]:w-43.75 h-auto mix-blend-multiply"
				/>

				<section>
					<h1 className="m-0 mb-2.5 font-serif font-bold text-[#29451c] text-[clamp(24px,7vw,28px)] leading-[1.15]">
						Verify your number
					</h1>
					<p id="instruction" className="m-0">
						Enter the 6-digit code sent to
					</p>
					<div className="flex flex-wrap justify-center items-center gap-2.5 mt-1 font-bold text-[#29451c] text-[16px]">
						<span id="masked">{state?.phoneNumber}</span>
						<Link
							to={AppRoutes.auth.login}
							className="inline-flex items-center pl-2.5 border-[#c8c7bd] border-l min-h-12 text-[#4f7d26] text-[14px] hover:underline"
						>
							Change
						</Link>
					</div>
				</section>

				<div className="flex flex-col gap-[clamp(14px,2.6vh,24px)]">
					<div className="gap-[clamp(5px,2vw,8px)] grid grid-cols-6 mx-auto w-full max-w-85">
						{otpCode.map((code, index) => (
							<input
								key={index}
								ref={(el) => {
									inputRef.current[index] = el!;
								}}
								type="text"
								inputMode="numeric"
								maxLength={1}
								value={code}
								onChange={(e) =>
									handleChange(index, e.target.value)
								}
								onKeyDown={(e) => handleKeyDown(index, e)}
								aria-label={`Digit ${index + 1}`}
								className={`h-13 w-full rounded-[11px] bg-transparent text-center text-[#29451c] text-[24px] font-semibold outline-none border focus:border-2 focus:border-[#4f7d26] focus:shadow-[0_0_0_2px_#4f7d2622] ${
									error
										? "border-[#a3332c]"
										: "border-[#b8b9ae]"
								}`}
							/>
						))}
					</div>

					{error && (
						<p
							className="m-0 text-[#a3332c] text-[14px]"
							role="status"
							aria-live="polite"
						>
							{error}
						</p>
					)}

					<div>
						<p className="m-0">Didn't receive the code?</p>
						<Button
							loading={loading}
							disabled={timer > 0 || loading}
							onClick={handleResend}
							className="bg-transparent disabled:bg-transparent px-2 border-0 min-h-12 font-semibold text-[#4f7d26] disabled:text-[#65695f] cursor-pointer disabled:cursor-default"
						>
							{timer > 0
								? `Resend OTP in ${String(Math.floor(timer / 60)).padStart(2, "0")}:${String(timer % 60).padStart(2, "0")}`
								: "Resend OTP"}
						</Button>
					</div>

					<Button
						loading={loading}
						disabled={loading || otpCode.some((d) => !d)}
						onClick={() => submit(otpCode.join(""))}
						className="bg-[#4f7d26] disabled:bg-[#dce4d0] border-0 rounded-[26px] w-full min-h-13 font-bold text-[16px] text-white disabled:text-[#536049] cursor-pointer disabled:cursor-default"
					>
						Verify &amp; Continue →
					</Button>
				</div>

				<p className="flex justify-center items-center gap-2 m-0 text-[12px]">
					<svg
						width="21"
						height="23"
						viewBox="0 0 24 26"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.8"
						className="flex-none text-[#4f7d26]"
					>
						<path d="M12 2 21 6v8c0 5-5 8-9 10-4-2-9-5-9-10V6Z M7 12l4 4 6-7" />
					</svg>
					We use your number to verify your account.
				</p>
			</div>
		</main>
	);
}
