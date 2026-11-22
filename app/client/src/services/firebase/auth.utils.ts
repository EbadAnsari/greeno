import {
	ConfirmationResult,
	GoogleAuthProvider,
	RecaptchaVerifier,
	signInWithPhoneNumber,
	signInWithRedirect,
	signOut,
} from "firebase/auth";
import { auth } from "./config.client";

export type PhoneNumber = `+${string}`;

export class Authentication {
	private captcha: RecaptchaVerifier | null = null;

	private confirmationResult: ConfirmationResult | null = null;

	initializeCaptcha(containerOrId: string) {
		const el =
			typeof document !== "undefined"
				? document.getElementById(containerOrId)
				: null;
		if (!el) {
			console.warn(
				`reCAPTCHA container '#${containerOrId}' not found yet in DOM.`,
			);
			return;
		}
		if (this.captcha) {
			return;
		}
		this.captcha = new RecaptchaVerifier(
			containerOrId,
			{
				size: "invisible",

				callback() {
					// Called when reCAPTCHA is successfully solved
					console.log("reCAPTCHA solved");
				},

				"expired-callback"() {
					// 2. Properly clear and nullify the reference when it expires
					if (this.captcha) {
						this.captcha.clear();
						this.captcha = null;
					}
					console.log("reCAPTCHA expired. Resetting...");
				},

				"error-callback"() {
					// 3. Recommended: Handle network or initialization errors
					console.error("reCAPTCHA error");
				},
			},
			auth,
		);

		return () => {
			this.captcha?.clear();
			this.captcha = null;
		};
	}

	async loginWithPhoneNumber(number: PhoneNumber) {
		if (!this.captcha) throw new Error("CAPTCHA has not been initialized");
		this.confirmationResult = await signInWithPhoneNumber(
			auth,
			number,
			this.captcha,
		);
	}

	verifyOTP(code: string) {
		if (!this.confirmationResult)
			throw new Error("OTP session expired. Please request a new OTP.");
		return this.confirmationResult?.confirm(code);
	}

	loginWithGoogleAuth() {
		signInWithRedirect(auth, new GoogleAuthProvider());
	}

	logOut() {
		return signOut(auth);
	}
}
