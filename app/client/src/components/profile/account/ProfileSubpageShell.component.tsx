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
		<div className="mx-auto pt-1 sm:pt-2 pb-8 w-full max-w-162.5 md:max-w-4xl lg:max-w-6xl">
			<div className="flex items-center gap-4 mb-4 md:mb-6">
				<button
					type="button"
					onClick={onBack}
					aria-label="Back to My Account"
					className="bg-[#f4faed] hover:bg-[#eaf6dc] shadow-[0_3px_8px_#0001] p-2.5 rounded-full focus-visible:outline-[#287b0b] focus-visible:outline-2 focus-visible:outline-offset-2 text-[#287b0b] active:scale-95 transition-all cursor-pointer"
				>
					<ArrowLeft className="w-5 h-5" strokeWidth={1.8} />
				</button>

				<div className="flex items-center gap-3">
					<DynamicIcon
						name={icon}
						size={28}
						className="text-[#287b0b] shrink-0"
					/>
					<h1 className="m-0 font-bold text-[#174c0d] md:text-[28px] text-2xl leading-tight">
						{title}
					</h1>
				</div>
			</div>

			<div className="bg-white shadow-[0_3px_10px_#00000012] p-4 sm:p-6 md:p-7 border border-gray-100 rounded-[17px]">
				{children}
			</div>
		</div>
	);
}
