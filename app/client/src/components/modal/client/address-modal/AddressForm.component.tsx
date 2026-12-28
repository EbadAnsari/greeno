import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import {
	AddressSchema,
	Collections,
	CreateAddressPayload,
	DocID,
} from "@shared/types";
import { useProfile } from "@stores";
import { useAddress } from "@stores/client";
import {
	ADDRESS_TYPES,
	buildFormDefaults,
	formatProfileMobile,
	hasValidCoordinates,
	INITIAL_ADDRESS_FORM,
} from "@utils/addressForm.utils";
import { MapPin } from "lucide-react";
import { ComponentProps, ReactNode, useMemo, useState } from "react";
import { Resolver, useForm } from "react-hook-form";
import { AddressMapPicker } from "./AddressMapPicker.component";

interface AddressFormProps {
	addressId?: DocID | null;
	onCancel?(): void;
	onSubmit(): void;
}

const FULL_COL_SPAN = "min-[420px]:col-span-12";
const FIELD_CONTAINER_CLASS =
	"bg-white shadow-[0_1px_3px_#0000000a] border-[#d2d6d0] focus-within:border-[#48951b] focus-within:ring-2 focus-within:ring-[#48951b]/15 rounded-[10px] min-h-10.75";
const FIELD_INPUT_CLASS =
	"py-2.5 text-[13px] sm:text-sm text-[#202420] placeholder:text-gray-400";
const FIELD_PREFIX_CLASS = "stroke-[#48951b]";

function SectionHeading({ children }: { children: ReactNode }) {
	return (
		<h3 className="pl-2.5 border-[#42960d] border-l-[5px] font-bold text-[#154e16] text-[15px] sm:text-base leading-tight">
			{children}
		</h3>
	);
}

export function AddressForm({
	addressId,
	onCancel,
	onSubmit,
}: AddressFormProps) {
	const {
		address,
		addressesLoading: loading,
		getAddressById,
		addAddress,
		updateAddress,
	} = useAddress();
	const { user, profile } = useProfile<Collections.UserProfile>();
	const { success, error } = useToast();
	const { event } = useModal();

	const editAddressId: DocID | null =
		addressId !== undefined ? addressId : (event.state?.aid ?? null);
	const existingAddress = editAddressId
		? getAddressById(editAddressId)
		: null;

	const profileFullName = profile?.details?.fullName?.trim() ?? "";
	const profileMobile = formatProfileMobile(
		profile?.details?.mobileNumber || user?.phoneNumber,
	);
	const hasProfileDetails = Boolean(profileFullName || profileMobile);

	const initialAddress = useMemo(
		() =>
			buildFormDefaults(existingAddress, profileFullName, profileMobile),
		[existingAddress, profileFullName, profileMobile],
	);

	type AddressFormValues =
		| AddressSchema.Types.Create
		| AddressSchema.Types.Update;

	const formResolver: Resolver<AddressFormValues> = async (
		values,
		context,
		options,
	) => {
		const baseResolver = zodResolver(
			editAddressId ? AddressSchema.Update : AddressSchema.Create,
		) as Resolver<AddressFormValues>;
		const result = await baseResolver(values, context, options);

		if (!hasValidCoordinates(values.coordinates)) {
			return {
				values: {},
				errors: {
					...result.errors,
					coordinates: {
						type: "manual",
						message: "Please pin your delivery location on the map",
					},
				},
			};
		}

		return result;
	};

	const {
		register,
		setValue,
		clearErrors,
		handleSubmit,
		watch,
		reset,
		formState: { errors, isSubmitting },
	} = useForm<AddressFormValues>({
		resolver: formResolver,
		defaultValues: initialAddress,
	});

	const [useProfileDetails, setUseProfileDetails] = useState<boolean>(() =>
		existingAddress
			? Boolean(
					hasProfileDetails &&
					existingAddress.details?.fullName?.trim() ===
						profileFullName &&
					existingAddress.details?.mobileNumber === profileMobile,
				)
			: hasProfileDetails,
	);

	const addressType = watch("details.type") || "Home";
	const streetArea = watch("location.streetArea") || "";
	const cityValue = watch("location.city") || "";
	const coordinates = watch("coordinates");
	const currentLat = coordinates?.lat ?? 0;
	const currentLng = coordinates?.lng ?? 0;
	const coordinatesError =
		errors.coordinates?.message ||
		errors.coordinates?.lat?.message ||
		errors.coordinates?.lng?.message;

	function handleCoordinatesChange(nextCoords: { lat: number; lng: number }) {
		setValue("coordinates", nextCoords, {
			shouldValidate: Boolean(errors.coordinates),
			shouldDirty: true,
			shouldTouch: true,
		});
		if (hasValidCoordinates(nextCoords)) {
			clearErrors("coordinates");
		}
	}

	function handleToggleProfileDetails(checked: boolean) {
		if (checked && !hasProfileDetails) {
			error("No connected profile details found.");
			return;
		}
		setUseProfileDetails(checked);
		setValue("details.fullName", checked ? profileFullName : "", {
			shouldValidate: checked && Boolean(errors.details?.fullName),
		});
		setValue("details.mobileNumber", checked ? profileMobile : "", {
			shouldValidate: checked && Boolean(errors.details?.mobileNumber),
		});
	}

	async function submit(
		formData: AddressSchema.Types.Create | AddressSchema.Types.Update,
	) {
		try {
			const result =
				(editAddressId && AddressSchema.Update.parse(formData)) ||
				AddressSchema.Create.parse(formData);

			if (editAddressId) {
				await updateAddress({
					aid: editAddressId,
					addressUpdates: result,
				});
				success("Address updated successfully!");
			} else {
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

	const streetAreaError = errors.location?.streetArea
		? !streetArea
			? "Please select an area / locality"
			: errors.location.streetArea.message
		: undefined;

	const addressInputs: ComponentProps<typeof Input>[] = [
		{
			type: "text",
			prefix: "home",
			className: FULL_COL_SPAN,
			...register("location.houseBuilding"),
			"aria-label": "House / Flat / Building *",
			placeholder: "House / Flat / Building *",
			error: errors.location?.houseBuilding?.message,
			containerClassName: FIELD_CONTAINER_CLASS,
			inputClassName: FIELD_INPUT_CLASS,
			prefixClassName: FIELD_PREFIX_CLASS,
		},
		{
			type: "select",
			prefix: "map-pin",
			className: "min-[420px]:col-span-7",
			...register("location.streetArea"),
			"aria-label": "Area / Locality *",
			options: [
				{ label: "Area / Locality *", value: "", disabled: true },
				...AddressSchema.SUPPORTED_NAGPUR_AREAS.map((area) => ({
					label: area,
					value: area,
				})),
			],
			error: streetAreaError,
			containerClassName: FIELD_CONTAINER_CLASS,
			inputClassName: `${FIELD_INPUT_CLASS} cursor-pointer ${
				streetArea ? "text-[#202420]" : "text-gray-400"
			}`,
			prefixClassName: FIELD_PREFIX_CLASS,
		},
		{
			type: "text",
			inputMode: "numeric",
			maxLength: 6,
			prefix: "scan",
			className: "min-[420px]:col-span-5",
			...register("location.pincode"),
			"aria-label": "PIN Code *",
			placeholder: "PIN Code *",
			error: errors.location?.pincode?.message,
			containerClassName: FIELD_CONTAINER_CLASS,
			inputClassName: FIELD_INPUT_CLASS,
			prefixClassName: FIELD_PREFIX_CLASS,
		},
		{
			type: "text",
			prefix: "signpost",
			className: FULL_COL_SPAN,
			...register("location.landmark"),
			"aria-label": "Nearby Landmark (Optional)",
			placeholder: "Nearby Landmark (Optional)",
			error: errors.location?.landmark?.message,
			containerClassName: FIELD_CONTAINER_CLASS,
			inputClassName: FIELD_INPUT_CLASS,
			prefixClassName: FIELD_PREFIX_CLASS,
		},
	];

	return (
		<form
			onSubmit={handleSubmit(submit)}
			className="@container space-y-5 px-0.5"
		>
			<div className="items-stretch gap-4 @2xl:gap-6 grid grid-cols-1 @2xl:grid-cols-12">
				{/* Left Column: Address Type, Address Details, Receiver Details & Default Address */}
				<div className="space-y-4 @2xl:col-span-6">
					{/* Address Type */}
					<div className="space-y-2">
						<SectionHeading>Address Type</SectionHeading>
						<div className="gap-2.5 grid grid-cols-3">
							{ADDRESS_TYPES.map(({ value, label, icon }) => {
								const isActive = addressType === value;
								return (
									<Button
										variant={
											isActive ? "secondary" : "outline"
										}
										key={value}
										onClick={() =>
											setValue("details.type", value, {
												shouldValidate: true,
											})
										}
										prefix={icon}
										aria-pressed={isActive}
									>
										{label}
									</Button>
								);
							})}
						</div>
					</div>

					{/* Address Details */}
					<div className="space-y-2.5">
						<SectionHeading>
							{addressType} Address Details
						</SectionHeading>

						{editAddressId && (
							<input type="hidden" {...register("aid")} />
						)}
						<input type="hidden" {...register("location.city")} />

						<div className="items-start gap-2.5 grid grid-cols-1 min-[420px]:grid-cols-12">
							{addressInputs.map((inputProps, index) => (
								<Input
									key={inputProps["aria-label"] ?? index}
									{...inputProps}
								/>
							))}
						</div>

						<div className="flex items-center gap-2.5 bg-[#edf6e5] px-3 py-2.5 rounded-xl text-[#173d16] text-[13px]">
							<MapPin
								className="w-4 h-4 text-[#48951b] shrink-0"
								aria-hidden="true"
							/>
							<span className="font-medium">
								{cityValue.trim() || "Nagpur"}, Maharashtra
							</span>
						</div>
					</div>

					{/* Receiver Details */}
					<div className="space-y-2.5">
						<SectionHeading>Receiver Details</SectionHeading>

						<label className="flex items-center gap-2 text-[#202420] text-[13.5px] cursor-pointer select-none">
							<input
								type="checkbox"
								checked={useProfileDetails}
								onChange={(e) =>
									handleToggleProfileDetails(e.target.checked)
								}
								className="rounded w-4.5 h-4.5 accent-[#48951b] cursor-pointer shrink-0"
							/>
							<span className="font-medium">
								Use my profile details
							</span>
						</label>

						<div className="items-start gap-2.5 grid grid-cols-1 sm:grid-cols-2">
							<Input
								type="text"
								prefix="user"
								{...register("details.fullName")}
								aria-label="Receiver's Name *"
								placeholder="Receiver's Name *"
								error={errors.details?.fullName?.message}
								containerClassName={FIELD_CONTAINER_CLASS}
								inputClassName={FIELD_INPUT_CLASS}
								prefixClassName={FIELD_PREFIX_CLASS}
							/>

							<Input
								type="tel"
								inputMode="numeric"
								maxLength={10}
								prefix="phone"
								{...register("details.mobileNumber")}
								aria-label="Mobile Number *"
								placeholder="Mobile Number *"
								error={errors.details?.mobileNumber?.message}
								containerClassName={FIELD_CONTAINER_CLASS}
								inputClassName={FIELD_INPUT_CLASS}
								prefixClassName={FIELD_PREFIX_CLASS}
							/>
						</div>
					</div>

					{/* Default Address */}
					<label className="flex items-start gap-2.5 pt-0.5 cursor-pointer select-none">
						<input
							type="checkbox"
							{...register("details.isDefault")}
							className="mt-0.5 rounded w-4.5 h-4.5 accent-[#48951b] cursor-pointer shrink-0"
						/>
						<span>
							<span className="block font-medium text-[#202420] text-[13.5px] leading-snug">
								Set as default delivery address
							</span>
							<small className="block text-[#555] text-xs">
								Use this address for your future orders.
							</small>
						</span>
					</label>
				</div>

				{/* Right Column: Pin Delivery Location stretched to full column height */}
				<div className="flex flex-col @2xl:col-span-6">
					<div className="flex flex-col flex-1 space-y-2.5">
						<SectionHeading>Pin Delivery Location</SectionHeading>
						<AddressMapPicker
							lat={currentLat}
							lng={currentLng}
							streetArea={streetArea}
							error={coordinatesError}
							onChange={handleCoordinatesChange}
						/>
					</div>
				</div>
			</div>

			{/* Actions */}
			<div className="flex flex-wrap gap-2 pt-1">
				<Button
					variant="outline"
					loading={isSubmitting}
					onClick={onCancel}
				>
					Cancel
				</Button>
				<Button
					type="submit"
					variant="primary"
					loading={isSubmitting}
					prefix="circle-check"
				>
					{editAddressId
						? "Update Address"
						: "Save Address & Continue"}
				</Button>
			</div>
		</form>
	);
}
