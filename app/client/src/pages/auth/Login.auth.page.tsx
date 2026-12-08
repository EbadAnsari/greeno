import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { AppRoutes } from "@routes";
import { PhoneNumber } from "@services";
import { useProfile } from "@stores";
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
				navigate(AppRoutes.auth.otp, {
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
		<div className="flex justify-center bg-[#f1f7df] min-[600px]:bg-[#e7efda] min-h-dvh">
			<div
				id="recaptcha-container"
				className="hidden"
				aria-hidden="true"
			/>
			<main className="flex flex-col bg-[#f1f7df] min-[600px]:shadow-[0_0_30px_#243a1710] w-full max-w-120 min-h-dvh">
				<header className="flex-none bg-[#edf5e2] w-full h-[clamp(245px,44.5dvh,420px)] overflow-hidden">
					<img
						src="/public/login-page-banner.webp"
						alt="greenO — Freshness for Every Need. Fresh vegetable basket in a farm landscape."
						className="block w-full h-full object-bottom object-cover"
					/>
				</header>
				<section
					className="flex-none bg-[#fffffc] mx-3.5 px-[clamp(18px,5vw,24px)] pt-6 pb-4.5 rounded-[28px] text-[#142b13] text-center"
					aria-labelledby="heading"
				>
					<h1
						id="heading"
						className="m-0 mb-2.25 font-bold text-[clamp(23px,6.5vw,29px)] leading-[1.2]"
					>
						Log In / Sign Up
					</h1>
					<p className="m-0 mb-5.75 text-[#50534e] text-[15px] leading-[1.45]">
						Enter your mobile number to continue.
					</p>

					<form className="text-left" noValidate>
						<Input
							name="mobile"
							type="tel"
							label="Mobile Number"
							prefix="phone"
							inputMode="numeric"
							autoComplete="tel-national"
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
							placeholder="Enter 10-digit mobile number"
							error={error}
							required
						/>

						<Button
							onClick={handleClick}
							disabled={phoneDigits?.length !== 10}
							loading={loading}
							className="mt-2 rounded-xl w-full font-bold cursor-pointer disabled:cursor-not-allowed"
						>
							Send OTP
						</Button>
					</form>

					<p className="mt-3.75 mb-1 text-[#50534e] text-[12px] leading-[1.55]">
						By continuing, you agree to our{" "}
						<Link
							to="/terms"
							className="font-semibold text-[#285d20] underline underline-offset-[3px]"
						>
							Terms of Service
						</Link>{" "}
						and acknowledge our{" "}
						<Link
							to="/privacy"
							className="font-semibold text-[#285d20] underline underline-offset-[3px]"
						>
							Privacy Policy
						</Link>
						.
					</p>
					<Link
						to="/"
						className="inline-flex justify-center items-center min-h-12 font-semibold text-[#285d20] text-[15px] underline underline-offset-[3px]"
					>
						Continue as Guest
					</Link>
				</section>
				<img
					src="/public/login-page-banner-2.webp"
					alt=""
					aria-hidden="true"
					className="block mt-auto w-full h-auto"
				/>
			</main>
		</div>
	);
}
