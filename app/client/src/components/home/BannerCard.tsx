import React from "react";

interface CardProps {
	imageSrc: string;
	alt: string;
	action?: string;
	onClick?: (action?: string) => void;
	className?: string;
}

function Card({ imageSrc, alt, action, onClick, className = "" }: CardProps) {
	return (
		<button
			type="button"
			data-action={action}
			onClick={() => onClick?.(action)}
			className={`group block w-full p-0 active:scale-[0.98] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${className}`}
		>
			<img
				src={imageSrc}
				alt={alt}
				className="block w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
				loading="lazy"
			/>
		</button>
	);
}

interface GridProps {
	children: React.ReactNode;
	className?: string;
}

function Grid({ children, className = "" }: GridProps) {
	return (
		<div
			className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4 lg:gap-6 ${className}`}
		>
			{children}
		</div>
	);
}

export const Banner = {
	Grid,
	Card,
};
