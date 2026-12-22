import { DeliveryBoyType } from "@shared/types";
import { useDeliveryProfile } from "@stores/delivery";
import { Bike, LogOut, ShieldCheck } from "lucide-react";

export default function ProfilePage() {
	const { profile, logOut, toggleDutyStatus } = useDeliveryProfile();

	return (
		<div className="space-y-4 p-4">
			{/* Profile Info Card */}
			<div className="bg-white shadow-xs p-6 border border-slate-100 rounded-3xl text-center">
				<div className="flex justify-center items-center bg-emerald-100 shadow-inner mx-auto rounded-full w-20 h-20 font-black text-emerald-700 text-2xl">
					{profile.details.fullName.charAt(0)}
				</div>

				<h2 className="mt-3 font-bold text-slate-800 text-lg">
					{profile.details.fullName || "Primary Delivery Partner"}
				</h2>
				<p className="text-slate-400 text-xs">
					{profile.details.mobileNumber || "+91 9876543210"}
				</p>

				<div className="inline-flex items-center gap-1.5 bg-emerald-50 mt-4 px-3 py-1 border border-emerald-200 rounded-full font-semibold text-emerald-700 text-xs">
					<ShieldCheck className="w-3.5 h-3.5" />
					Verified Fleet Member
				</div>
			</div>

			{/* Vehicle Details */}
			<div className="space-y-3 bg-white shadow-xs p-5 border border-slate-100 rounded-3xl">
				<h3 className="font-bold text-slate-400 text-xs uppercase tracking-wider">
					Vehicle Info
				</h3>
				<div className="flex justify-between items-center text-sm">
					<span className="flex items-center gap-2 text-slate-500">
						<Bike className="w-4 h-4 text-emerald-600" />
						Vehicle Type
					</span>
					<span className="font-mono font-bold text-slate-800">
						{profile.drivingLicense.wheeler
							.replaceAll("-", " ")
							.toUpperCase()}
					</span>
				</div>
				<div className="flex justify-between items-center pt-2 border-slate-100 border-t text-sm">
					<span className="text-slate-500">Driving License</span>
					<span className="font-mono font-bold text-slate-800">
						{profile.drivingLicense.number}
					</span>
				</div>
			</div>

			{/* Lifetime Metrics */}
			<div className="space-y-3 bg-white shadow-xs p-5 border border-slate-100 rounded-3xl">
				<h3 className="font-bold text-slate-400 text-xs uppercase tracking-wider">
					Fleet Metrics
				</h3>
				<div className="gap-3 grid grid-cols-2">
					<div className="bg-slate-50 p-3 rounded-2xl">
						<span className="text-slate-500 text-xs">
							Lifetime Deliveries
						</span>
						<p className="mt-1 font-black text-slate-800 text-xl">
							{profile.metrics?.totalDeliveries ?? 0}
						</p>
					</div>
					<div className="bg-slate-50 p-3 rounded-2xl">
						<span className="text-slate-500 text-xs">
							Service Rating
						</span>
						<p className="mt-1 font-black text-amber-500 text-xl">
							★ {profile.metrics?.rating ?? 5.0}
						</p>
					</div>
				</div>
			</div>

			{/* Duty status toggle row */}
			<div className="flex justify-between items-center bg-white shadow-xs p-5 border border-slate-100 rounded-3xl">
				<div>
					<p className="font-bold text-slate-800 text-sm">
						Duty Availability
					</p>
					<p className="text-slate-400 text-xs">
						Controls whether you appear online to receive orders
					</p>
				</div>
				<button
					onClick={toggleDutyStatus}
					className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
						profile.presense === DeliveryBoyType.Presence.Online ||
						profile.availability ===
							DeliveryBoyType.Availability.OnDelivery
							? "bg-emerald-600 text-white"
							: "bg-slate-200 text-slate-700"
					}`}
				>
					{`${profile.presense.toUpperCase()} & ${DeliveryBoyType.Availability.OnDelivery}`}
				</button>
			</div>

			{/* Logout button */}
			<div className="pt-2">
				<button
					onClick={() => logOut()}
					className="flex justify-center items-center gap-2 bg-rose-50 hover:bg-rose-100 py-3 border border-rose-200 rounded-2xl w-full font-bold text-rose-600 text-xs transition"
				>
					<LogOut className="w-4 h-4" />
					Sign Out
				</button>
			</div>
		</div>
	);
}
