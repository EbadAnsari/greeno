import { LazyLoadingWrapper } from "@components/lazy/LazyLoading.component";

const callerURL = import.meta.url;

export namespace Public {
	export const LandingPage = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="Landing.page.tsx" />
	);

	export const AboutPage = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="About.page.tsx" />
	);

	export const HelpFaqPage = () => (
		<LazyLoadingWrapper callerUrl={callerURL} path="HelpFaq.page.tsx" />
	);
	export const TermsPrivacyPage = () => (
		<LazyLoadingWrapper
			callerUrl={callerURL}
			path="TermsPrivacy.page.tsx"
		/>
	);
}
