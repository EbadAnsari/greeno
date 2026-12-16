import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { ChevronRight, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

export interface ProfileMenuItem {
	id: string;
	title: string;
	subtitle?: string;
	icon: IconName;
	to?: string;
	onClick?: () => void;
}

interface ProfileMenuSectionProps {
	title: string;
	icon: LucideIcon;
	items: ProfileMenuItem[];
	variant?: "tiled" | "compact";
}

export function ProfileMenuSection({
	title,
	icon: SectionIcon,
	items,
	variant = "tiled",
}: ProfileMenuSectionProps) {
	const isCompact = variant === "compact";
	const rowClassName = `flex flex-1 items-center w-full text-left px-3 md:px-4 hover:bg-[#f9fcf5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#287b0b] focus-visible:outline-offset-2 ${
		isCompact
			? "gap-5 px-2 py-2.25 md:py-3.5"
			: "gap-3.25 md:gap-4 px-1 py-2 md:py-3"
	}`;

	return (
		<section aria-label={title} className="flex flex-col h-full">
			<h2 className="flex items-center gap-2.25 mx-1 mt-0.75 lg:mt-0 mb-2 lg:mb-3 font-bold text-[#174c0d] text-[21px]">
				<SectionIcon
					className="w-6.5 h-6.5 text-[#287b0b] shrink-0"
					strokeWidth={1.8}
					aria-hidden="true"
				/>
				<span>{title}</span>
			</h2>

			<div className="flex flex-col flex-1 justify-between bg-white shadow-[0_3px_10px_#00000012] rounded-[17px] divide-y divide-[#e5e5e5] overflow-hidden">
				{items.map(
					({ id, title: itemTitle, subtitle, icon, to, onClick }) => {
						const content = (
							<>
								<span
									className={
										subtitle && !isCompact
											? "grid place-items-center bg-[#edf8dd] rounded-[10px] w-12.25 h-10 shrink-0"
											: "grid place-items-center shrink-0"
									}
								>
									<DynamicIcon
										name={icon}
										className="w-6.5 h-6.5 text-[#287b0b]"
										strokeWidth={1.8}
										aria-hidden="true"
									/>
								</span>

								<span className="flex-1 min-w-0">
									{subtitle && !isCompact ? (
										<>
											<strong className="block font-bold text-[#151515] text-base leading-snug">
												{itemTitle}
											</strong>
											<p className="m-0 mt-0.5 text-[#414541] text-[13px] leading-snug">
												{subtitle}
											</p>
										</>
									) : (
										<span className="block text-[#151515] text-[15px]">
											{itemTitle}
										</span>
									)}
								</span>

								<ChevronRight
									className="w-4.5 h-4.5 text-[#287b0b] shrink-0"
									strokeWidth={2}
									aria-hidden="true"
								/>
							</>
						);

						return to ? (
							<Link key={id} to={to} className={rowClassName}>
								{content}
							</Link>
						) : (
							<button
								key={id}
								type="button"
								onClick={onClick}
								className={rowClassName}
							>
								{content}
							</button>
						);
					},
				)}
			</div>
		</section>
	);
}
