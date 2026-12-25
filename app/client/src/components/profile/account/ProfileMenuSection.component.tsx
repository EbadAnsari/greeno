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
	const rowClassName = `group flex flex-1 items-center w-full text-left px-3 md:px-4 hover:bg-[#FAFDF8] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
		isCompact
			? "gap-3.5 py-2.5 md:py-3"
			: "gap-3 md:gap-3.5 py-2.5 md:py-3"
	}`;

	return (
		<section aria-label={title} className="flex flex-col h-full">
			<h2 className="flex items-center gap-2 sm:gap-2.5 mx-1 mt-0.5 lg:mt-0 mb-2 lg:mb-2.5 font-sans font-bold text-[#111D07] text-[15px] sm:text-base md:text-lg leading-tight tracking-tight">
				<span className="inline-flex justify-center items-center sm:bg-[#F2F8EA] sm:p-1.5 sm:border sm:border-[#DDEBCB] sm:rounded-lg shrink-0">
					<SectionIcon
						className="w-4 sm:w-4.5 h-4 sm:h-4.5 text-primary shrink-0"
						strokeWidth={1.8}
						aria-hidden="true"
					/>
				</span>
				<span>{title}</span>
			</h2>

			<div className="flex flex-col flex-1 justify-between bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] border border-[#EAEFE4] rounded-xl sm:rounded-2xl divide-y divide-[#EAEFE4] overflow-hidden">
				{items.map(
					({ id, title: itemTitle, subtitle, icon, to, onClick }) => {
						const content = (
							<>
								<span
									className={
										subtitle && !isCompact
											? "grid place-items-center bg-[#F2F8EA] border border-[#DDEBCB] rounded-lg sm:rounded-xl w-9 sm:w-10 h-9 sm:h-10 shrink-0"
											: "grid place-items-center shrink-0"
									}
								>
									<DynamicIcon
										name={icon}
										className="w-4.5 sm:w-5 h-4.5 sm:h-5 text-[#3D7E1C]"
										strokeWidth={1.8}
										aria-hidden="true"
									/>
								</span>

								<span className="flex-1 min-w-0">
									{subtitle && !isCompact ? (
										<>
											<strong className="block font-sans font-semibold text-[#111D07] text-[13px] sm:text-sm leading-snug">
												{itemTitle}
											</strong>
											<p className="m-0 mt-0.5 font-sans text-[#556348] text-[11px] sm:text-xs leading-snug">
												{subtitle}
											</p>
										</>
									) : (
										<span className="block font-sans font-medium text-[#111D07] text-[13px] sm:text-sm leading-snug">
											{itemTitle}
										</span>
									)}
								</span>

								<ChevronRight
									className="w-4 h-4 text-[#7A876E] group-hover:text-primary transition-colors shrink-0"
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
