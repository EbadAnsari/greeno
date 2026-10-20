import { LazyLoadingWrapper } from "../LazyLoading";

export namespace Auth {
	export const LoginPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="./Login.page.tsx"
		/>
	);
	export const OtpVerificationPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="./OtpVerification.page.tsx"
		/>
	);
	export const ProfileSetupPage = () => (
		<LazyLoadingWrapper
			callerUrl={import.meta.url}
			path="./ProfileSetup.page.tsx"
		/>
	);
}
