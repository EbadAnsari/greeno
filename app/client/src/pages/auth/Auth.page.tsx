import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";

export namespace Auth {
	export const LoginPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			file="Login.auth.page.tsx"
		/>
	);
	export const OtpVerificationPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			file="OtpVerification.auth.page.tsx"
		/>
	);
	export const ProfileSetupPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			file="ProfileSetup.auth.page.tsx"
		/>
	);
}
