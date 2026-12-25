import { Headphones, MessageCircle, Phone } from "lucide-react";

const SUPPORT_ACTION_CLASS =
	"inline-flex items-center gap-1 sm:gap-1.5 md:gap-2 bg-white hover:bg-[#EFF7E4] sm:shadow-2xs px-2 sm:px-4 md:px-5 border border-[#D4E2C4] hover:border-[#B9D19E] rounded-full h-7 sm:h-9 md:h-10 font-bold text-[10px] sm:text-xs md:text-sm text-secondary whitespace-nowrap active:scale-95 transition-all cursor-pointer";

const SUPPORT_ICON_CLASS =
	"w-3 sm:w-3.5 md:w-4 h-3 sm:h-3.5 md:h-4 text-[#3F7E1C]";

export function SupportBanner() {
	const phoneNumber = "7030429119";
	const whatsAppSupportUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent("Hi Greeno")}`;

	return (
		<section id="help-support-section" aria-label="We're Here to Help">
			<div className="bg-[#FAFDF8] sm:shadow-2xs px-2.5 sm:px-5 md:px-7 lg:px-8 py-2 sm:py-3.5 md:py-4 lg:py-4.5 border border-[#EAEFE4] rounded-xl sm:rounded-2xl transition-all">
				<div className="flex min-[375px]:flex-row flex-col min-[375px]:justify-between min-[375px]:items-center gap-2 sm:gap-4 md:gap-6">
					<div className="flex items-center gap-2 sm:gap-3 md:gap-3.5 min-w-0">
						<span className="inline-flex justify-center items-center sm:bg-[#EEF7E2] sm:p-2 md:p-2.5 sm:border sm:border-[#D7E7C2] sm:rounded-xl md:rounded-2xl shrink-0">
							<Headphones
								className="w-5 sm:w-5.5 md:w-6 lg:w-6.5 h-5 sm:h-5.5 md:h-6 lg:h-6.5 text-[#498B1E]"
								aria-hidden="true"
							/>
						</span>
						<div className="min-w-0">
							<h2 className="font-sans font-bold text-[#111D07] text-[12.5px] sm:text-base md:text-lg lg:text-xl leading-tight sm:tracking-tight">
								We&apos;re Here to Help
							</h2>
							<p className="sm:mt-0.5 text-[#556149] text-[9.5px] sm:text-xs md:text-[13px] lg:text-sm leading-tight sm:leading-snug">
								Have a question? Connect with our team.
							</p>
						</div>
					</div>

					<div className="flex items-center gap-1.5 sm:gap-2.5 md:gap-3 pl-7 min-[375px]:pl-0 shrink-0">
						<a
							id="whatsapp-us-btn"
							href={whatsAppSupportUrl}
							target="_blank"
							rel="noopener noreferrer"
							className={SUPPORT_ACTION_CLASS}
						>
							<MessageCircle
								className={SUPPORT_ICON_CLASS}
								aria-hidden="true"
							/>
							<span>WhatsApp Us</span>
						</a>

						<a
							href={`tel:+91${phoneNumber}`}
							id="call-us-btn"
							className={SUPPORT_ACTION_CLASS}
						>
							<Phone
								className={SUPPORT_ICON_CLASS}
								aria-hidden="true"
							/>
							<span>Call Us</span>
						</a>
					</div>
				</div>
			</div>
		</section>
	);
}
