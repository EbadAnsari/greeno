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
		"flex flex-col lg:flex-row flex-1 justify-center lg:justify-start items-center gap-1.25 lg:gap-3 lg:bg-[#f7faf2] hover:bg-[#f7faf2] lg:hover:bg-[#eaf6dc] py-0.5 lg:px-3.5 lg:py-3 lg:border lg:border-[#e2edd5] lg:rounded-xl lg:font-semibold text-[#151515] text-[13px] lg:text-sm max-[380px]:text-xs whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#287b0b] focus-visible:outline-offset-2";

	return (
		<section
			aria-label="Quick actions"
			className="flex lg:gap-3 lg:grid lg:grid-cols-2 bg-white shadow-[0_3px_10px_#00000012] lg:p-4 py-3 rounded-[17px] divide-x lg:divide-x-0 divide-[#ddd] lg:h-full overflow-hidden"
		>
			{items.map(({ id, label, icon, to, onClick }) => {
				const content = (
					<>
						<DynamicIcon
							name={icon}
							className="w-7.5 lg:w-6 h-7.5 lg:h-6 text-[#287b0b] shrink-0"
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
