import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { ArrowRight } from "lucide-react";
import { Children, isValidElement, PropsWithChildren } from "react";
import { Link } from "react-router-dom";
import { twMerge } from "tailwind-merge";

interface BannerProps extends PropsWithChildren {
	title: string;
	subTitle?: string;
	description: string;
	imageSrc?: string;
	alt?: string;
	actionText: string;
	icon?: IconName;
	to: string;
	className?: string;
}

interface Text extends PropsWithChildren {
	text?: string;
}

function Title({ text, children }: Text) {
	return (
		<h2 className="font-sans font-bold text-[#111D07] text-[15px] min-[390px]:text-[16px] leading-tight">
			{children ?? text}
		</h2>
	);
}

function SubTitle({ text, children }: Text) {
	return (
		<span className="font-semibold text-[11px] text-primary min-[390px]:text-[11.5px] leading-tight">
			{children ?? text}
		</span>
	);
}

function Description({ text, children }: Text) {
	return (
		<span className="mt-1 text-[#455139] text-[9.5px] min-[390px]:text-[10px] leading-tight">
			{children ?? text}
		</span>
	);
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
	children,
	className = "",
}: BannerProps) {
	const childArray = Children.toArray(children);

	const TitleComponnet = childArray.find(
		(child) => isValidElement(child) && child.type === Banner.Title,
	);

	const SubTitleComponnet = childArray.find(
		(child) => isValidElement(child) && child.type === Banner.SubTitle,
	);

	const DescriptionComponnet = childArray.find(
		(child) => isValidElement(child) && child.type === Banner.Description,
	);

	return (
		<section
			aria-label="Catering Solutions"
			className={twMerge(
				"relative flex justify-between items-center gap-2.5 bg-linear-to-br from-[#F4FAED] to-[#EAF3DD] p-3 border border-[#E2ECD5] rounded-[14px] min-h-26 overflow-hidden",
				className,
			)}
		>
			<div className="z-10 relative flex-1 pr-1 min-w-0">
				<div className="flex items-center gap-1.5 mb-0.5">
					{icon && (
						<DynamicIcon
							name={icon}
							className="w-3.5 h-3.5 text-[#3D7E1C] shrink-0"
							aria-hidden="true"
						/>
					)}
					{TitleComponnet ? TitleComponnet : <Title text={title} />}
					{/* <h2 className="font-sans font-bold text-[#111D07] text-[15px] min-[390px]:text-[16px] leading-tight">
						{title}
						</h2> */}
				</div>
				{/* <p className="font-semibold text-[11px] text-primary min-[390px]:text-[11.5px] leading-tight">
					Fresh ingredients. Seamless catering.
				</p> */}

				{SubTitleComponnet ? (
					SubTitleComponnet
				) : (
					<SubTitle text={subTitle} />
				)}

				{DescriptionComponnet ? (
					DescriptionComponnet
				) : (
					<Description text={description} />
				)}
				<div className="mt-2.5">
					<Link
						to={to}
						id="catering-explore-btn"
						type="button"
						className="inline-flex items-center gap-1 bg-linear-to-r from-[#589C23] to-[#2F7514] shadow-sm hover:brightness-105 px-3 rounded-full h-6.5 font-semibold text-[10.5px] text-white whitespace-nowrap active:scale-95 transition-all cursor-pointer"
					>
						<span>{actionText}</span>
						<ArrowRight className="w-3 h-3" aria-hidden="true" />
					</Link>
				</div>
			</div>

			<div className="z-10 relative flex justify-end items-center w-28.5 min-[360px]:w-32 min-[390px]:w-35.5 shrink-0">
				<img
					src={imageSrc}
					alt={alt}
					loading="eager"
					fetchPriority="high"
					referrerPolicy="no-referrer"
					className="drop-shadow-sm w-full h-auto max-h-21.5 min-[390px]:max-h-23 object-contain select-none"
				/>
			</div>
		</section>
	);
}

Banner.Title = Title;
Banner.SubTitle = SubTitle;
Banner.Description = Description;

export { Banner };
