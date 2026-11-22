import { DeliveryBoyType } from "@shared/types";
import { useDeliveryProfile } from "@stores/delivery";
import { Radio } from "lucide-react";

export function Header() {
	const { profile, toggleDutyStatus } = useDeliveryProfile();

	const isOnlineAndAvailable =
		profile.presense === DeliveryBoyType.Presence.Online ||
		profile.availability === DeliveryBoyType.Availability.OnDelivery;

	return (
		<>
			{/* Top Header & Duty Switcher */}
			<header className="top-0 z-40 sticky flex justify-between items-center bg-white/95 backdrop-blur-md px-4 py-3 border-slate-100 border-b">
				<div className="flex items-center gap-2">
					<div className="flex justify-center items-center bg-linear-to-tr from-emerald-600 to-teal-500 shadow-emerald-500/20 shadow-md rounded-xl w-8 h-8 font-black text-white text-sm">
						UM
					</div>
					<div>
						<h1 className="font-bold text-slate-800 text-sm leading-tight">
							Upgrade Mandi
						</h1>
						<p className="font-medium text-[10px] text-slate-400">
							Delivery Partner
						</p>
					</div>
				</div>

				{/* Duty Toggle Button */}
				<button
					onClick={toggleDutyStatus}
					className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs ${
						isOnlineAndAvailable
							? "bg-emerald-50 text-emerald-700 border border-emerald-200"
							: "bg-slate-100 text-slate-600 border border-slate-200"
					}`}
				>
					<span
						className={`h-2 w-2 rounded-full ${
							isOnlineAndAvailable
								? "bg-emerald-500 animate-pulse"
								: "bg-slate-400"
						}`}
					/>
					{isOnlineAndAvailable ? "ONLINE" : "OFFLINE"}
				</button>
			</header>

			{/* Tracking Indicator Pill */}
			{isOnlineAndAvailable && (
				<div className="flex justify-between items-center bg-emerald-600 px-4 py-1.5 font-semibold text-[11px] text-white">
					<div className="flex items-center gap-1.5">
						<Radio className="w-3.5 h-3.5 animate-pulse" />
						<span>Live GPS location broadcasting to Admin</span>
					</div>
					<span className="opacity-80 text-[10px]">
						High Accuracy
					</span>
				</div>
			)}
		</>
	);
}
