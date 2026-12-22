import { DeliveryBoyType } from "@shared/types";
import { Check, Phone, User } from "lucide-react";
import { DeliveryBoyOption } from "../../../../utils/admin/deliveryBoyEligibility.utils";

const AVAILABILITY_STYLES: Record<DeliveryBoyType.Availability, string> = {
	[DeliveryBoyType.Availability.Available]:
		"bg-emerald-50 text-emerald-700 ring-emerald-600/20",
	[DeliveryBoyType.Availability.Assigned]:
		"bg-blue-50 text-blue-700 ring-blue-600/20",
	[DeliveryBoyType.Availability.OnDelivery]:
		"bg-amber-50 text-amber-700 ring-amber-600/20",
	[DeliveryBoyType.Availability.Unavailable]:
		"bg-slate-100 text-slate-600 ring-slate-300/60",
};

interface DeliveryBoyOptionItemProps {
	option: DeliveryBoyOption;
	isSelected: boolean;
	onSelect: (uid: string) => void;
}

export function DeliveryBoyOptionItem({
	option,
	isSelected,
	onSelect,
}: Readonly<DeliveryBoyOptionItemProps>) {
	const { boy, reasons, isEligible } = option;
	const isOnline = boy.presense === DeliveryBoyType.Presence.Online;

	return (
		<button
			type="button"
			disabled={!isEligible}
			onClick={() => onSelect(boy.uid)}
			className={`flex items-center justify-between gap-3 w-full p-3 rounded-xl border text-left transition-all ${
				!isEligible
					? "bg-gray-50/70 border-gray-200 opacity-70 cursor-not-allowed"
					: isSelected
						? "bg-emerald-50/60 border-emerald-500 ring-1 ring-emerald-500/30 cursor-pointer"
						: "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50/50 cursor-pointer"
			}`}
		>
			<div className="space-y-1 min-w-0">
				<div className="flex flex-wrap items-center gap-1.5">
					<span className="inline-flex items-center gap-1 font-semibold text-gray-900 text-sm truncate">
						<User className="w-3.5 h-3.5 text-gray-400 shrink-0" />
						{boy.details?.fullName || boy.uid}
					</span>
					<span
						className={`px-2 py-0.5 rounded-full ring-1 font-semibold text-[10px] uppercase ${
							isOnline
								? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
								: "bg-slate-100 text-slate-600 ring-slate-300/60"
						}`}
					>
						{isOnline ? "Online" : "Offline"}
					</span>
					<span
						className={`px-2 py-0.5 rounded-full ring-1 font-semibold text-[10px] uppercase ${
							AVAILABILITY_STYLES[boy.availability] ??
							"bg-slate-100 text-slate-600 ring-slate-300/60"
						}`}
					>
						{boy.availability ?? "unavailable"}
					</span>
				</div>

				<div className="flex flex-wrap items-center gap-2 text-gray-600 text-xs">
					{boy.details?.mobileNumber && (
						<span className="inline-flex items-center gap-1 font-mono">
							<Phone className="w-3 h-3 text-gray-400" />
							{boy.details.mobileNumber}
						</span>
					)}
					{boy.drivingLicense?.number && (
						<>
							<span>&middot;</span>
							<span className="font-mono">
								{boy.drivingLicense.number}
							</span>
						</>
					)}
					{boy.drivingLicense?.wheeler && (
						<>
							<span>&middot;</span>
							<span className="uppercase">
								{boy.drivingLicense.wheeler}
							</span>
						</>
					)}
				</div>

				{!isEligible && (
					<p className="text-[11px] text-rose-600">
						{reasons.join(" · ")}
					</p>
				)}
			</div>

			<div
				className={`flex justify-center items-center rounded-full w-5 h-5 shrink-0 border transition-colors ${
					isSelected
						? "bg-emerald-600 border-emerald-600 text-white"
						: "border-gray-300 bg-white"
				}`}
			>
				{isSelected && <Check className="w-3.5 h-3.5" />}
			</div>
		</button>
	);
}
