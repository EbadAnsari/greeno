import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { Link } from "react-router-dom";

export interface ProfileQuickActionItem {
	id: string;
	label: string;
	icon: IconName;
	to?: string;
	onClick?: () => void;
}

interface ProfileQuickActionsProps {
	items: ProfileQuickActionItem[];
}

export function ProfileQuickActions({ items }: ProfileQuickActionsProps) {
	const itemClassName =
		"flex flex-col lg:flex-row flex-1 justify-center lg:justify-start items-center gap-1.5 lg:gap-2.5 py-2.5 px-1 lg:bg-[#FAFDF8] hover:bg-[#FAFDF8] lg:hover:bg-[#EFF7E4] lg:px-3 lg:py-2.5 lg:border lg:border-[#EDF2E7] lg:hover:border-[#CFE0B8] lg:rounded-xl font-sans font-semibold text-[#162409] text-[11px] sm:text-xs lg:text-[13px] whitespace-nowrap active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2";

	return (
		<section
			aria-label="Quick actions"
			className="flex lg:gap-2.5 lg:grid lg:grid-cols-2 bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] lg:p-3.5 border border-[#EAEFE4] rounded-xl sm:rounded-2xl divide-x lg:divide-x-0 divide-[#EAEFE4] lg:h-full overflow-hidden"
		>
			{items.map(({ id, label, icon, to, onClick }) => {
				const content = (
					<>
						<DynamicIcon
							name={icon}
							className="w-5 lg:w-4.5 h-5 lg:h-4.5 text-[#3D7E1C] shrink-0"
							strokeWidth={1.8}
							aria-hidden="true"
						/>
						<span className="truncate">{label}</span>
					</>
				);

				return to ? (
					<Link key={id} to={to} className={itemClassName}>
						{content}
					</Link>
				) : (
					<button
						key={id}
						type="button"
						onClick={onClick}
						className={itemClassName}
					>
						{content}
					</button>
				);
			})}
		</section>
	);
}
