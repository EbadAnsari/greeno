import React, { useState } from "react";
import { NAGPUR_AREAS } from "../data/mockData";

interface LocationModalProps {
	isOpen: boolean;
	onClose: () => void;
	currentArea: string;
	onSelectArea: (areaName: string) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
	isOpen,
	onClose,
	currentArea,
	onSelectArea,
}) => {
	const [requestPincode, setRequestPincode] = useState("");
	const [requestMsg, setRequestMsg] = useState("");

	if (!isOpen) return null;

	const handleRequestSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (requestPincode.trim()) {
			setRequestMsg(
				`✓ Thank you! Pincode ${requestPincode} requested for Nagpur expansion.`,
			);
			setRequestPincode("");
			//   setTimeout(() => setRequestMsg(""), 4000);
		}
	};

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 animate-fade-in">
			<div className="relative bg-white shadow-2xl p-6 sm:p-8 border border-gray-100 rounded-[2.5rem] w-full max-w-md animate-scale-up">
				<div className="flex justify-between items-center mb-6">
					<div className="flex items-center gap-3">
						<div className="flex justify-center items-center bg-green-100 rounded-full w-10 h-10 text-[#2e7d32]">
							<span className="text-[20px] material-symbols-outlined">
								location_on
							</span>
						</div>
						<div>
							<h3 className="font-heading font-extrabold text-gray-900 text-xl">
								Select Nagpur Area
							</h3>
							<p className="font-medium text-gray-500 text-xs">
								Fresh 15-hour harvest delivery slots
							</p>
						</div>
					</div>
					<button
						onClick={onClose}
						className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-9 h-9 text-gray-500 transition-colors"
					>
						<span className="text-[20px] material-symbols-outlined">
							close
						</span>
					</button>
				</div>

				{/* Available Areas List */}
				<div className="space-y-2 mb-6 pr-1 max-h-60 overflow-y-auto">
					{NAGPUR_AREAS.map((area) => {
						const isSelected = currentArea === area.name;
						return (
							<button
								key={area.name}
								disabled={!area.isAvailable}
								onClick={() => {
									onSelectArea(area.name);
									onClose();
								}}
								className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all ${
									isSelected
										? "border-[#2e7d32] bg-green-50/80 font-bold"
										: area.isAvailable
											? "border-gray-200 hover:border-gray-300 bg-white"
											: "border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed"
								}`}
							>
								<div className="flex items-center gap-2.5">
									<span
										className={`w-2 h-2 rounded-full ${
											area.isAvailable
												? "bg-green-500"
												: "bg-amber-400"
										}`}
									></span>
									<div>
										<span className="font-bold text-gray-900 text-sm">
											{area.name}
										</span>
										{area.pincode && (
											<span className="ml-2 text-gray-400 text-xs">
												({area.pincode})
											</span>
										)}
									</div>
								</div>

								{isSelected ? (
									<span className="text-[#2e7d32] text-xl material-symbols-outlined">
										check_circle
									</span>
								) : !area.isAvailable ? (
									<span className="bg-amber-100 px-2 py-0.5 rounded-full font-extrabold text-[10px] text-amber-800 uppercase">
										Coming Soon
									</span>
								) : null}
							</button>
						);
					})}
				</div>

				{/* Request Area Form */}
				<div className="bg-gray-50 p-4 border border-gray-100 rounded-2xl">
					<p className="mb-2 font-bold text-gray-800 text-xs">
						Don't see your area in Nagpur?
					</p>
					<form onSubmit={handleRequestSubmit} className="flex gap-2">
						<input
							type="text"
							value={requestPincode}
							onChange={(e) => setRequestPincode(e.target.value)}
							placeholder="Enter Pincode / Locality"
							className="flex-1 bg-white px-3 py-2 border border-gray-200 focus:border-[#2e7d32] rounded-xl focus:outline-none text-xs"
						/>
						<button
							type="submit"
							className="bg-[#2e7d32] hover:bg-[#256628] px-4 py-2 rounded-xl font-bold text-white text-xs transition-colors"
						>
							Request
						</button>
					</form>
					{requestMsg && (
						<p className="mt-2 font-bold text-[#2e7d32] text-xs">
							{requestMsg}
						</p>
					)}
				</div>
			</div>
		</div>
	);
};
