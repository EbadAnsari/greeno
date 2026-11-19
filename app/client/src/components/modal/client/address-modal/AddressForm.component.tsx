import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import {
	AddressSchema,
	CreateAddress,
	CreateAddressPayload,
	DocID,
	UpdateAddress,
} from "@shared/types";
import { useAddress } from "@stores/client";
import { INITIAL_ADDRESS_FORM } from "@utils/address.utils";
import { Milestone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface AddressFormProps {
	onCancel(): void;
	onSubmit(): void;
}

export function AddressForm({ onCancel, onSubmit }: AddressFormProps) {
	const [areaUnserviceable, setAreaUnserviceable] = useState(false);
	const { address, loading, getAddressById, addAddress, updateAddress } =
		useAddress();
	const { success, error } = useToast();
	const { event } = useModal();

	const editAddressId: DocID | null = event.state?.aid ?? null;

	const initialAddress = editAddressId
		? (getAddressById(editAddressId) ?? INITIAL_ADDRESS_FORM)
		: INITIAL_ADDRESS_FORM;
	const {
		register,
		setValue,
		handleSubmit,
		watch,
		reset,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: zodResolver(
			editAddressId
				? AddressSchema.UpdateAddress
				: AddressSchema.CreateAddress,
		),
		defaultValues: initialAddress,
	});

	const addressType = watch("details.type");
	const streetArea = watch("location.streetArea");

	async function submit(address: CreateAddress | UpdateAddress) {
		try {
			const result =
				(editAddressId && AddressSchema.UpdateAddress.parse(address)) ||
				AddressSchema.CreateAddress.parse(address);

			if (editAddressId) {
				await updateAddress({
					aid: editAddressId,
					addressUpdates: result,
				});
				success("Address updated successfully!");
			} else if (!editAddressId) {
				await addAddress({
					address: result,
				} as CreateAddressPayload);
				success("New delivery address added and selected!");
			}

			reset(INITIAL_ADDRESS_FORM);
			onSubmit();
		} catch (err: any) {
			error(err?.message || "Failed to save address.");
		}
	}

	return (
		<form onSubmit={handleSubmit(submit)} className="space-y-3.5">
			{/* Type Pills */}
			<div>
				<label className="block mb-1 font-extrabold text-[11px] text-gray-400 uppercase tracking-widest">
					Address Type
				</label>
				<div className="flex gap-2">
					{(["Home", "Work", "Other"] as const).map((type) => (
						<button
							type="button"
							key={type}
							onClick={() =>
								setValue("details.type", type, {
									shouldValidate: true,
								})
							}
							className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
								addressType === type
									? "bg-[#2e7d32] text-white shadow-xs"
									: "bg-gray-100 text-gray-600 hover:bg-gray-200"
							}`}
						>
							{type}
						</button>
					))}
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
						type="select"
						options={AddressSchema.SUPPORTED_NAGPUR_AREAS.map(
							(location) => ({
								label: location,
								value: location,
							}),
						)}
						{...register("location.streetArea")}
						label="Street / Area in Nagpur *"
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
				<div className="space-y-2 bg-amber-50 p-3 border border-amber-200 rounded-2xl text-xs animate-fade-in">
					<div className="flex items-center gap-2 font-bold text-amber-800">
						<Milestone className="w-4 h-4 text-amber-800 shrink-0" />
						<span>We're expanding to your area soon!</span>
					</div>
					<p className="text-[11px] text-gray-600">
						Upgrade Mandi currently delivers to Dharampeth, Khamla,
						Civil Lines, Gokulpeth, Ramdas Peth, Sadar, Wardha Road,
						and Mihan in Nagpur.
					</p>
					<button
						type="button"
						onClick={() => {
							success(
								`Request noted for ${streetArea || "your area"}! Expanding soon.`,
							);
							setAreaUnserviceable(false);
						}}
						className="bg-[#ff9800] shadow-xs px-3 py-1.5 rounded-xl font-extrabold text-[11px] text-white cursor-pointer"
					>
						Request Delivery in {streetArea || "this Area"}
					</button>
				</div>
			)}

			{/* Form Action Buttons */}
			<div className="flex items-center gap-2 pt-2 border-gray-100 border-t">
				{address.length > 0 && (
					<Button
						variant="secondary"
						disabled={loading}
						onClick={onCancel}
						className="w-full"
					>
						Cancel
					</Button>
				)}
				<Button
					variant="primary"
					disabled={isSubmitting}
					className="w-full"
				>
					{isSubmitting ? "Saving..." : "Save Address"}
				</Button>
			</div>
		</form>
	);
}
