import { LazyLoadingWrapper } from "../LazyLoading";

export namespace Auth {
	export const LoginPage = () => (
		<LazyLoadingWrapper path="./auth/LoginPage.tsx" />
	);
	export const OtpVerificationPage = () => (
		<LazyLoadingWrapper path="./auth/OtpVerificationPage.tsx" />
	);
	export const ProfileSetupPage = () => (
		<LazyLoadingWrapper path="./auth/ProfileSetupPage.tsx" />
	);
}
