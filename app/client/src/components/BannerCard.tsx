import React from "react";

export interface BannerCardProps {
	imageSrc: string;
	alt: string;
	action?: string;
	onClick?: (action?: string) => void;
	className?: string;
}

export const BannerCard: React.FC<BannerCardProps> = ({
	imageSrc,
	alt,
	action,
	onClick,
	className = "",
}) => {
	return (
		<button
			type="button"
			data-action={action}
			onClick={() => onClick?.(action)}
			className={`group relative block w-full p-0 overflow-hidden rounded-2xl sm:rounded-[1.25rem] lg:rounded-3xl shadow-[0_2px_4px_rgba(0,0,0,0.06)] hover:shadow-md active:scale-[0.98] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2e7d32] ${className}`}
		>
			<img
				src={imageSrc}
				alt={alt}
				className="block w-full h-auto object-cover transition-transform duration-300 group-hover:scale-[1.02]"
				loading="lazy"
			/>
		</button>
	);
};

export interface BannerGridProps {
	children: React.ReactNode;
	className?: string;
}

export const BannerGrid: React.FC<BannerGridProps> = ({
	children,
	className = "",
}) => {
	return (
		<div
			className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 lg:gap-6 px-4 sm:px-6 ${className}`}
		>
			{children}
		</div>
	);
};
