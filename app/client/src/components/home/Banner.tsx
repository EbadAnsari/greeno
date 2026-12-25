import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { ArrowRight } from "lucide-react";
import { Children, isValidElement, PropsWithChildren } from "react";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";

interface BannerProps extends PropsWithChildren {
	title: string;
	subTitle?: string;
	description?: string;
	imageSrc?: string;
	alt?: string;
	actionText: string;
	icon?: IconName;
	to: string;
	reverse?: boolean;
	className?: string;
}

interface TextProps extends PropsWithChildren {
	text?: string;
	className?: string;
}

function Title({ text, children, className }: TextProps) {
	return (
		<h2
			className={twMerge(
				"font-sans font-bold text-[#111D07] text-[15px] min-[390px]:text-[16px] sm:text-lg md:text-xl lg:text-[22px] leading-tight sm:tracking-tight",
				className,
			)}
		>
			{children ?? text}
		</h2>
	);
}

function SubTitle({ text, children, className }: TextProps) {
	const baseClassName = twMerge(
		"block sm:mt-0.5 font-semibold text-[11px] text-primary min-[390px]:text-[11.5px] sm:text-xs md:text-[13.5px] lg:text-sm leading-tight sm:leading-snug",
		className,
	);

	if (children) {
		return <div className={baseClassName}>{children}</div>;
	}

	if (!text) return null;

	return <p className={baseClassName}>{text}</p>;
}

function Description({ text, children, className }: TextProps) {
	const baseClassName = twMerge(
		"block mt-1 sm:mt-1 md:max-w-xl text-[#455139] text-[9.5px] min-[390px]:text-[10px] sm:text-[11px] md:text-xs lg:text-[13px] leading-tight sm:leading-snug",
		className,
	);

	if (children) {
		return <div className={baseClassName}>{children}</div>;
	}

	if (!text) return null;

	return <p className={baseClassName}>{text}</p>;
}

function Banner({
	title,
	subTitle,
	description,
	imageSrc,
	alt,
	icon,
	actionText,
	to,
	reverse = false,
	children,
	className = "",
}: BannerProps) {
	const childArray = Children.toArray(children);

	const titleElement = childArray.find(
		(child) => isValidElement(child) && child.type === Banner.Title,
	);

	const subTitleElement = childArray.find(
		(child) => isValidElement(child) && child.type === Banner.SubTitle,
	);

	const descriptionElement = childArray.find(
		(child) => isValidElement(child) && child.type === Banner.Description,
	);

	return (
		<section
			aria-label={title}
			className={twMerge(
				"group relative flex justify-between items-center gap-2.5 sm:gap-5 md:gap-4 lg:gap-6 xl:gap-8 bg-linear-to-br from-[#F4FAED] via-[#EEF7E2] to-[#E5F1D4] sm:shadow-xs hover:sm:shadow-sm p-3 sm:px-5 sm:py-3.5 md:px-6 md:py-4 lg:px-8 lg:py-4 border border-[#E2ECD5] hover:sm:border-[#CFE0B8] rounded-[14px] sm:rounded-2xl min-h-26 sm:min-h-32 md:min-h-34 lg:min-h-36 overflow-hidden transition-all duration-300",
				reverse && "flex-row-reverse",
				className,
			)}
		>
			<div
				className={twMerge(
					"z-10 relative flex-1 sm:flex-initial pr-1 sm:pr-0 sm:max-w-xs md:max-w-sm lg:max-w-md min-w-0",
					reverse && "pl-1 pr-0 sm:pl-0",
				)}
			>
				<div className="flex items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
					{icon && (
						<span className="inline-flex justify-center items-center sm:bg-white/85 sm:p-1.5 sm:border sm:border-[#D4E4BC] sm:rounded-lg shrink-0">
							<DynamicIcon
								name={icon}
								className="w-3.5 sm:w-4 md:w-4.5 h-3.5 sm:h-4 md:h-4.5 text-[#3D7E1C]"
								aria-hidden="true"
							/>
						</span>
					)}
					{titleElement ?? <Title text={title} />}
				</div>

				{subTitleElement ??
					(subTitle ? <SubTitle text={subTitle} /> : null)}

				{descriptionElement ??
					(description ? <Description text={description} /> : null)}

				<div className="mt-2.5 sm:mt-3 md:mt-3.5">
					<Link
						to={to}
						className="inline-flex items-center gap-1 sm:gap-1.5 bg-linear-to-r from-[#589C23] to-[#2F7514] shadow-sm hover:sm:shadow-md hover:brightness-105 px-3 sm:px-4 md:px-5 rounded-full h-6.5 sm:h-8 md:h-9 font-semibold md:font-bold text-[10.5px] sm:text-xs md:text-[13px] text-white whitespace-nowrap active:scale-95 transition-all cursor-pointer"
					>
						<span>{actionText}</span>
						<ArrowRight
							className="w-3 sm:w-3.5 md:w-4 h-3 sm:h-3.5 md:h-4 transition-transform md:group-hover:translate-x-0.5 duration-200"
							aria-hidden="true"
						/>
					</Link>
				</div>
			</div>

			{/* Decorative botanical pattern filling the mid-section gap on md+ screens */}
			<div
				aria-hidden="true"
				className={twMerge(
					"hidden md:flex relative flex-1 justify-center items-center self-stretch min-w-0 pointer-events-none select-none",
					reverse && "-scale-x-100",
				)}
			>
				<div className="absolute inset-0 bg-[radial-gradient(#558b2f_1.25px,transparent_1.25px)] opacity-30 bg-size-[14px_14px] mask-[radial-gradient(ellipse_at_center,black_38%,transparent_82%)]" />
				<svg
					viewBox="0 0 360 120"
					fill="none"
					preserveAspectRatio="xMidYMid meet"
					className="relative w-full h-full max-h-28"
				>
					<path
						d="M12 88 C 85 32, 165 104, 248 48 C 288 22, 324 38, 350 22"
						stroke="#4B8B20"
						strokeOpacity="0.24"
						strokeWidth="1.75"
						strokeDasharray="5 6"
						strokeLinecap="round"
					/>
					<path
						d="M24 102 C 108 72, 194 110, 276 68 C 308 52, 332 62, 352 48"
						stroke="#7CB342"
						strokeOpacity="0.26"
						strokeWidth="1.25"
						strokeLinecap="round"
					/>
					<circle
						cx="180"
						cy="60"
						r="36"
						stroke="#558B2F"
						strokeOpacity="0.14"
						strokeWidth="1.25"
						strokeDasharray="4 5"
					/>
					<circle
						cx="180"
						cy="60"
						r="50"
						stroke="#7CB342"
						strokeOpacity="0.1"
						strokeWidth="1"
					/>
					<g fill="#3D7E1C" fillOpacity="0.2">
						<path d="M164 56c12-16 32-16 40-2-12 14-30 14-40 2Z" />
						<path d="M112 36c9-8 20-5 24 4-8 8-18 8-24-4Z" />
						<path d="M244 82c10-9 22-6 26 5-9 8-20 8-26-5Z" />
						<circle cx="88" cy="74" r="3" />
						<circle cx="216" cy="34" r="2.5" />
						<circle cx="288" cy="40" r="3" />
					</g>
				</svg>
			</div>

			{imageSrc && (
				<div
					className={twMerge(
						"z-10 relative flex justify-end sm:justify-center items-center w-28.5 min-[360px]:w-32 min-[390px]:w-35.5 sm:w-40 md:w-38 lg:w-44 xl:w-48 shrink-0",
						reverse && "justify-start",
					)}
				>
					<div
						aria-hidden="true"
						className="hidden sm:block absolute inset-2 bg-white/55 blur-xl rounded-full pointer-events-none"
					/>
					<img
						src={imageSrc}
						alt={alt ?? title}
						loading="eager"
						fetchPriority="high"
						referrerPolicy="no-referrer"
						className="relative drop-shadow-sm sm:drop-shadow-md w-full h-auto max-h-21.5 min-[390px]:max-h-23 sm:max-h-26 md:max-h-26 lg:max-h-28 xl:max-h-30 object-contain sm:group-hover:scale-[1.03] transition-transform duration-500 select-none"
					/>
				</div>
			)}
		</section>
	);
}

Banner.Title = Title;
Banner.SubTitle = SubTitle;
Banner.Description = Description;

export { Banner };
