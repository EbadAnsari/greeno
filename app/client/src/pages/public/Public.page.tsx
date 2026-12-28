import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";

const callerURL = import.meta.url;

export namespace Public {
	export const LandingPage = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="Landing.page.tsx" />
	);

	export const AboutPage = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="About.page.tsx" />
	);

	export const HelpFaqPage = () => (
		<LazyLoadingWrapper callerUrl={callerURL} file="HelpFaq.page.tsx" />
	);
	export const TermsPrivacyPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			file="TermsPrivacy.page.tsx"
		/>
	);
}
