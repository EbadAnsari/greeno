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
			className="flex items-center gap-3.5 md:gap-5 bg-[linear-gradient(155deg,#f1f9e7_65%,#d9f2b7)] shadow-[0_3px_10px_#00000012] hover:shadow-[0_6px_18px_#00000016] p-3.5 md:p-6 rounded-[17px] h-full overflow-hidden transition-shadow"
		>
			{/* Avatar */}
			<div className="place-items-center grid bg-[#d9efb3] shadow-[0_3px_7px_#0002] border-4 border-white rounded-full w-20.5 max-[380px]:w-16.25 md:w-24 h-20.5 max-[380px]:h-16.25 md:h-24 shrink-0">
				<User
					className="fill-[#287b0b] w-13.25 max-[380px]:w-10.5 md:w-14 h-13.25 max-[380px]:h-10.5 md:h-14 text-[#287b0b]"
					strokeWidth={1.6}
					aria-hidden="true"
				/>
			</div>

			{/* User Name, Contact & Edit CTA */}
			<div className="flex-1 pl-3.5 md:pl-5 border-[#8ba86f] border-l min-w-0">
				<strong className="block font-bold text-[#151515] text-[21px] max-[380px]:text-[17px] md:text-2xl truncate">
					{fullName}
				</strong>

				<div className="flex flex-wrap items-center gap-x-4 gap-y-1 my-1.5 mb-2.5 text-[#414541] text-sm">
					<span className="inline-flex items-center gap-1.5 min-w-0">
						<Phone
							className="w-4.25 h-4.25 text-[#287b0b] shrink-0"
							strokeWidth={1.8}
							aria-hidden="true"
						/>
						<span className="truncate">{primaryContact}</span>
					</span>

					{showSecondaryEmail && (
						<span className="hidden sm:inline-flex items-center gap-1.5 min-w-0">
							<Mail
								className="w-4 h-4 text-[#287b0b] shrink-0"
								strokeWidth={1.8}
								aria-hidden="true"
							/>
							<span className="truncate">{email}</span>
						</span>
					)}
				</div>

				<Link
					to={editPage}
					type="button"
					className="inline-flex items-center gap-1.75 hover:bg-[#287b0b]/10 px-3.25 md:px-4 py-1.5 md:py-2 border border-[#287b0b] rounded-[30px] focus-visible:outline-[#287b0b] focus-visible:outline-2 focus-visible:outline-offset-2 font-bold text-[#174c0d] text-sm transition-colors cursor-pointer"
				>
					<Pencil
						className="w-4.75 h-4.75 text-[#287b0b] shrink-0"
						strokeWidth={1.8}
						aria-hidden="true"
					/>
					<span>Edit Profile</span>
				</Link>
			</div>

			<Link
				type="button"
				to={editPage}
				aria-label="Open profile"
				className="hover:bg-[#287b0b]/10 p-1.5 md:p-2 rounded-full focus-visible:outline-[#287b0b] focus-visible:outline-2 focus-visible:outline-offset-2 text-[#287b0b] transition-colors cursor-pointer shrink-0"
			>
				<ChevronRight
					className="w-4.5 md:w-5 h-4.5 md:h-5"
					strokeWidth={2}
				/>
			</Link>
		</section>
	);
}
