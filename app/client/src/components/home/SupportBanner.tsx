import { Headphones, MessageCircle, Phone } from "lucide-react";

export function SupportBanner() {
	const phoneNumber = "7030429119";
	const whatsAppSupportUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent("Hi Greeno")}`;

	return (
		<section id="help-support-section" aria-label="We're Here to Help">
			<div className="space-y-1.5 bg-[#FAFDF8] px-2.5 py-2 border border-[#EAEFE4] rounded-xl">
				<div className="flex min-[375px]:flex-row flex-col min-[375px]:justify-between min-[375px]:items-center gap-2">
					<div className="flex items-center gap-2 min-w-0">
						<Headphones
							className="w-5 h-5 text-[#498B1E] shrink-0"
							aria-hidden="true"
						/>
						<div className="min-w-0">
							<h2 className="font-sans font-bold text-[#111D07] text-[12.5px] leading-tight">
								We&apos;re Here to Help
							</h2>
							<p className="text-[#556149] text-[9.5px] leading-tight">
								Have a question? Connect with our team.
							</p>
						</div>
					</div>

					<div className="flex items-center gap-1.5 pl-7 min-[375px]:pl-0 shrink-0">
						<a
							id="whatsapp-us-btn"
							href={whatsAppSupportUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-1 bg-white hover:bg-[#EFF7E4] px-2 border border-[#D4E2C4] rounded-full h-7 font-bold text-[10px] text-secondary whitespace-nowrap active:scale-95 transition-all cursor-pointer"
						>
							<MessageCircle
								className="w-3 h-3 text-[#3F7E1C]"
								aria-hidden="true"
							/>
							<span>WhatsApp Us</span>
						</a>

						<a
							href={`tel:+91${phoneNumber}`}
							id="call-us-btn"
							type="button"
							className="inline-flex items-center gap-1 bg-white hover:bg-[#EFF7E4] px-2 border border-[#D4E2C4] rounded-full h-7 font-bold text-[10px] text-secondary whitespace-nowrap active:scale-95 transition-all cursor-pointer"
						>
							<Phone
								className="w-3 h-3 text-[#3F7E1C]"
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
