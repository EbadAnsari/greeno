import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import { DocID } from "@shared/types";
import { useAddress } from "@stores/client";
import {
	AddressFormData,
	INITIAL_ADDRESS_FORM,
	SUPPORTED_NAGPUR_AREAS,
	addressFormSchema,
	checkIsAreaSupported,
} from "@utils/address.utils";
import { useState } from "react";
import { useForm } from "react-hook-form";

export function AddressModal() {
	const { address, getAddressById, addAddress } = useAddress();
	const { event } = useModal();

	const [areaUnserviceable, setAreaUnserviceable] = useState(false);

	const aid: DocID | undefined = event.state.aid;

	if (!aid) return null;

	const initialAddress = getAddressById(aid) ?? INITIAL_ADDRESS_FORM;
	const editingAddressId = aid;

	const {
		register,
		handleSubmit,
		setValue,
		watch,
		formState: { errors },
	} = useForm<AddressFormData>({
		resolver: zodResolver(addressFormSchema),
		defaultValues: initialAddress,
	});

	const addressType = watch("details.type");
	const streetArea = watch("location.streetArea");

	function onSubmit(data: AddressFormData) {
		// Check if area is supported in Nagpur
		if (!checkIsAreaSupported(data.location as any)) {
			setAreaUnserviceable(true);
			return;
		}

		addAddress({ ...data, aid: editingAddressId || "" } as any);
		event.onClose();
	}

	return (
		<div className="relative flex flex-col bg-white shadow-2xl p-5 sm:p-7 border border-gray-100 rounded-4xl w-full max-w-lg max-h-[90vh] animate-scale-up">
			{/* Header */}
			<div className="flex justify-between items-center pb-4 border-gray-100 border-b">
				<div className="flex items-center gap-3">
					<div className="flex justify-center items-center bg-emerald-50 rounded-full w-10 h-10 text-[#2e7d32]">
						<span className="text-xl material-symbols-outlined">
							location_on
						</span>
					</div>
					<div>
						<h3 className="font-extrabold text-gray-900 text-lg">
							{editingAddressId
								? "Edit Delivery Address"
								: "Add Delivery Address"}
						</h3>
						<p className="font-medium text-gray-500 text-xs">
							Nagpur Fresh Delivery Network
						</p>
					</div>
				</div>
				<Button
					onClick={() => event.onClose()}
					className="flex justify-center items-center bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 text-gray-500 transition-colors"
				>
					<span className="text-lg material-symbols-outlined">
						close
					</span>
				</Button>
			</div>

			{/* Content Body */}
			<div className="flex-1 space-y-4 py-4 overflow-y-auto">
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-3.5">
					{/* Type Pills */}
					<div>
						<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
							Address Type
						</label>
						<div className="flex gap-2">
							{(["Home", "Work", "Other"] as const).map(
								(type) => (
									<button
										type="button"
										key={type}
										onClick={() =>
											setValue("details.type", type, {
												shouldValidate: true,
											})
										}
										className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
											addressType === type
												? "bg-[#2e7d32] text-white shadow-xs"
												: "bg-gray-100 text-gray-600 hover:bg-gray-200"
										}`}
									>
										{type}
									</button>
								),
							)}
						</div>
					</div>

					{/* Full Name & Mobile */}
					<div className="gap-3 grid grid-cols-1 sm:grid-cols-2">
						<div>
							<Input
								type="text"
								{...register("details.fullName")}
								label="Full Name *"
								placeholder="e.g. Priya Sharma"
								error={errors.details?.fullName?.message}
							/>
						</div>

						<div>
							<Input
								type="tel"
								maxLength={10}
								{...register("details.mobileNumber")}
								placeholder="10-digit mobile"
								label="Mobile Number *"
								error={errors.details?.mobileNumber?.message}
							/>
						</div>
					</div>

					{/* House / Building */}
					<div>
						<Input
							type="text"
							{...register("location.houseBuilding")}
							label="House / Flat / Building *"
							placeholder="e.g. Flat 302, Royal Residency"
							error={errors.location?.houseBuilding?.message}
						/>
					</div>

					{/* Street / Area & Landmark */}
					<div className="gap-3 grid grid-cols-1 sm:grid-cols-2">
						<div>
							<Input
								options={SUPPORTED_NAGPUR_AREAS.map(
									(location) => ({
										label: location,
										value: location,
									}),
								)}
								type="select"
								{...register("location.streetArea")}
								label="Street / Area *"
								error={errors.location?.streetArea?.message}
							/>
						</div>

						<div>
							<Input
								type="text"
								{...register("location.landmark")}
								label="Landmark (Optional)"
								placeholder="e.g. Near Shankar Nagar Square"
								error={errors.location?.landmark?.message}
							/>
						</div>
					</div>

					{/* City & Pincode */}
					<div className="gap-3 grid grid-cols-2">
						<div>
							<Input
								type="text"
								{...register("location.city")}
								label="City"
								placeholder="Nagpur"
								error={errors.location?.city?.message}
							/>
						</div>

						<div>
							<Input
								type="text"
								maxLength={6}
								{...register("location.pincode")}
								label="Pincode *"
								placeholder="440010"
								error={errors.location?.pincode?.message}
							/>
						</div>
					</div>

					{/* Area Unserviceable Alert */}
					{areaUnserviceable && (
						<div className="space-y-2 bg-amber-50 p-3 border border-amber-200 rounded-2xl text-xs">
							<div className="flex items-center gap-2 font-bold text-amber-800">
								<span className="text-base material-symbols-outlined">
									distance
								</span>
								<span>We're expanding to your area soon!</span>
							</div>
							<p className="text-[11px] text-gray-600">
								Upgrade Mandi currently delivers to Dharampeth,
								Khamla, Civil Lines, Gokulpeth, Ramdas Peth,
								Sadar, Wardha Road, and Mihan in Nagpur.
							</p>
							<button
								type="button"
								onClick={() => {
									// TODO
									// showToast(
									// 	`Request noted for ${streetArea}! Expanding soon.`,
									// );
									setAreaUnserviceable(false);
								}}
								className="bg-[#ff9800] shadow-xs px-3 py-1.5 rounded-xl font-extrabold text-[11px] text-white"
							>
								Request Delivery in {streetArea || "this Area"}
							</button>
						</div>
					)}

					{/* Action Buttons */}
					<div className="flex items-center gap-2 pt-2">
						{address.length > 0 && (
							<Button
								type="button"
								onClick={() => event.onClose()}
								className="bg-gray-100 py-2.5 rounded-xl w-1/3 font-extrabold text-gray-700 text-xs"
							>
								Cancel
							</Button>
						)}
						<button
							type="submit"
							className="flex-1 bg-[#2e7d32] hover:bg-[#256828] shadow-md py-2.5 rounded-xl font-extrabold text-white text-xs transition-colors"
						>
							Save Address & Deliver Here
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
