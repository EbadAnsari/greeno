import { DynamicIcon, IconName } from "@components/icons/DynamicIcon";
import { ArrowLeft } from "lucide-react";
import { ReactNode } from "react";

interface ProfileSubpageShellProps {
	title: string;
	icon: IconName;
	onBack: () => void;
	children: ReactNode;
}

export function ProfileSubpageShell({
	title,
	icon,
	onBack,
	children,
}: ProfileSubpageShellProps) {
	return (
		<>
			<div className="flex items-center gap-3 mb-4 md:mb-6">
				<button
					type="button"
					onClick={onBack}
					aria-label="Back to My Account"
					className="bg-[#FAFDF8] hover:bg-[#EFF7E4] shadow-[0_1px_2px_rgba(20,31,10,0.03)] p-2 border border-[#D4E2C4] hover:border-[#B9D19E] rounded-full focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 text-secondary active:scale-95 transition-all cursor-pointer"
				>
					<ArrowLeft
						className="w-4.5 h-4.5 text-[#3F7E1C]"
						strokeWidth={1.8}
					/>
				</button>

				<div className="flex items-center gap-2.5">
					<span className="inline-flex justify-center items-center sm:bg-[#F2F8EA] sm:p-1.5 sm:border sm:border-[#DDEBCB] sm:rounded-lg shrink-0">
						<DynamicIcon
							name={icon}
							size={18}
							className="text-primary shrink-0"
						/>
					</span>
					<h1 className="m-0 font-sans font-bold text-[#111D07] text-[17px] lg:text-[22px] sm:text-lg md:text-xl leading-tight tracking-tight">
						{title}
					</h1>
				</div>
			</div>

			<div className="bg-white shadow-[0_1px_2px_rgba(20,31,10,0.03)] p-4 sm:p-6 md:p-7 border border-[#EAEFE4] rounded-xl sm:rounded-2xl">
				{children}
			</div>
		</>
	);
}
