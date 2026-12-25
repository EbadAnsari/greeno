import { ChevronRight, Mail, Pencil, Phone, User } from "lucide-react";
import { Link } from "react-router-dom";

interface ProfileAccountCardProps {
	fullName: string;
	phone?: string;
	email?: string;
	editPage: string;
}

export function ProfileAccountCard({
	fullName,
	phone,
	email,
	editPage,
}: ProfileAccountCardProps) {
	const primaryContact = phone || email || "Add mobile number";
	const showSecondaryEmail = Boolean(email && phone && email !== phone);

	return (
		<section
			aria-label="Profile overview"
			className="flex items-center gap-3.5 md:gap-4.5 bg-[#FAFDF8] shadow-[0_1px_2px_rgba(20,31,10,0.03)] p-3.5 sm:p-4 md:p-5 border border-[#EAEFE4] hover:border-[#CFE0B8] rounded-xl sm:rounded-2xl h-full overflow-hidden transition-colors"
		>
			{/* Avatar */}
			<div className="place-items-center grid bg-[#EEF7E2] border border-[#D7E7C2] rounded-full w-14 sm:w-16 md:w-18 h-14 sm:h-16 md:h-18 shrink-0">
				<User
					className="w-7 sm:w-8 md:w-9 h-7 sm:h-8 md:h-9 text-[#3D7E1C]"
					strokeWidth={1.7}
					aria-hidden="true"
				/>
			</div>

			{/* User Name, Contact & Edit CTA */}
			<div className="flex-1 pl-3.5 md:pl-4.5 border-[#E2ECD5] border-l min-w-0">
				<strong className="block font-sans font-bold text-[#111D07] text-[15px] min-[390px]:text-base sm:text-[17px] md:text-lg truncate leading-tight tracking-tight">
					{fullName}
				</strong>

				<div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 my-1 mb-2.5 font-sans text-[#556348] text-[11px] sm:text-xs md:text-[13px]">
					<span className="inline-flex items-center gap-1.5 min-w-0">
						<Phone
							className="w-3.5 h-3.5 text-[#3F7E1C] shrink-0"
							strokeWidth={1.8}
							aria-hidden="true"
						/>
						<span className="truncate">{primaryContact}</span>
					</span>

					{showSecondaryEmail && (
						<span className="hidden sm:inline-flex items-center gap-1.5 min-w-0">
							<Mail
								className="w-3.5 h-3.5 text-[#3F7E1C] shrink-0"
								strokeWidth={1.8}
								aria-hidden="true"
							/>
							<span className="truncate">{email}</span>
						</span>
					)}
				</div>

				<Link
					to={editPage}
					className="inline-flex items-center gap-1.5 bg-white hover:bg-[#EFF7E4] px-3 sm:px-3.5 py-1.5 border border-[#D4E2C4] hover:border-[#B9D19E] rounded-full focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2 font-sans font-semibold text-[11px] text-secondary sm:text-xs md:text-[13px] active:scale-95 transition-all cursor-pointer"
				>
					<Pencil
						className="w-3.5 h-3.5 text-[#3F7E1C] shrink-0"
						strokeWidth={1.8}
						aria-hidden="true"
					/>
					<span>Edit Profile</span>
				</Link>
			</div>

			<Link
				to={editPage}
				aria-label="Open profile"
				className="hover:bg-[#EFF7E4] p-1.5 rounded-full focus-visible:outline-primary focus-visible:outline-2 focus-visible:outline-offset-2 text-[#7A876E] hover:text-primary transition-colors cursor-pointer shrink-0"
			>
				<ChevronRight className="w-4 h-4" strokeWidth={2} />
			</Link>
		</section>
	);
}
