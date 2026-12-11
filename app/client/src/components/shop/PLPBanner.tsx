interface PLPBannerProps {
	src?: string;
	alt?: string;
}

export function PLPBanner({
	src = "/images/plp-banner.webp",
	alt = "Fresh produce banner",
}: PLPBannerProps) {
	return (
		<img
			src={src}
			alt={alt}
			className="block mt-2 mb-3.5 rounded-2xl w-full"
		/>
	);
}
