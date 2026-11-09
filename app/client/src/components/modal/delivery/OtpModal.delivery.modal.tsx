import { zodResolver } from "@hookform/resolvers/zod";
import { useModal } from "@modal";
import { DocID } from "@shared/types";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores/delivery";
import { CheckCircle2, KeyRound, Loader2, X } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const otpFormSchema = z.object({
	otp: z
		.string()
		.min(1, "Please enter the OTP provided by the customer")
		.regex(/^\d+$/, "OTP must contain only numbers")
		.min(4, "OTP must be at least 4 digits")
		.max(6, "OTP cannot exceed 6 digits"),
	notes: z.string().optional(),
});

type OtpFormData = z.infer<typeof otpFormSchema>;

export function OTPModal() {
	const [serverError, setServerError] = useState<string | null>(null);
	const [isVerified, setIsVerified] = useState(false);
	const { event } = useModal();
	const { verifyAndCompleteDelivery } = useDeliveryAssignment();
	const { user } = useDeliveryProfile();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm<OtpFormData>({
		resolver: zodResolver(otpFormSchema),
		defaultValues: {
			otp: "",
			notes: "",
		},
	});

	const { aid, oid } = event.state as { aid: DocID; oid: DocID };

	if (!aid || !oid) return null;

	async function onSubmit(data: OtpFormData) {
		setServerError(null);

		try {
			const res = await verifyAndCompleteDelivery(
				aid,
				oid,
				user.uid,
				data.otp.trim(),
				data.notes?.trim(),
			);
			if (res.success) {
				setIsVerified(true);
				setTimeout(() => {
					event.onClose();
				}, 1400);
			} else {
				setServerError(res.message || "Invalid OTP code");
			}
		} catch (err: any) {
			setServerError(err.message || "Failed to verify delivery");
		}
	}

	return (
		<div className="z-50 fixed inset-0 flex justify-center items-center bg-black/60 backdrop-blur-xs p-4 animate-in duration-200 fade-in">
			<div className="bg-white shadow-2xl p-6 rounded-3xl w-full max-w-sm transition-all">
				<div className="flex justify-between items-center pb-3 border-slate-100 border-b">
					<div className="flex items-center gap-2">
						<div className="flex justify-center items-center bg-emerald-100 rounded-xl w-9 h-9 text-emerald-600">
							<KeyRound className="w-5 h-5" />
						</div>
						<h3 className="font-bold text-slate-800 text-lg">
							Verify Customer OTP
						</h3>
					</div>
					<button
						type="button"
						onClick={event.onClose}
						disabled={isSubmitting}
						className="hover:bg-slate-100 disabled:opacity-50 p-1.5 rounded-full text-slate-400 hover:text-slate-600"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				{isVerified ? (
					<div className="py-8 text-center animate-in zoom-in-95">
						<div className="flex justify-center items-center bg-emerald-100 mx-auto rounded-full w-16 h-16 text-emerald-600">
							<CheckCircle2 className="w-10 h-10" />
						</div>
						<h4 className="mt-4 font-bold text-slate-800 text-xl">
							Delivery Verified!
						</h4>
						<p className="mt-1 text-slate-500 text-sm">
							Order marked as completed successfully.
						</p>
					</div>
				) : (
					<form
						onSubmit={handleSubmit(onSubmit)}
						className="space-y-4 mt-4"
					>
						<p className="text-slate-500 text-xs">
							Ask the customer at the delivery location for their
							confirmation OTP.
						</p>

						<div>
							<label className="block mb-1.5 font-semibold text-slate-600 text-xs uppercase tracking-wider">
								Customer OTP Code
							</label>
							<input
								type="text"
								inputMode="numeric"
								maxLength={6}
								placeholder="e.g. 4821"
								autoFocus
								{...register("otp", {
									onChange: (e) => {
										e.target.value = e.target.value.replace(
											/\D/g,
											"",
										);
									},
								})}
								className={`px-4 py-3 border-2 rounded-2xl focus:outline-none focus:ring-4 w-full font-bold text-slate-800 text-2xl text-center tracking-widest ${
									errors.otp
										? "border-rose-300 focus:border-rose-500 focus:ring-rose-500/10"
										: "border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/10"
								}`}
							/>
							{errors.otp && (
								<p className="mt-1 font-medium text-rose-500 text-xs text-center">
									{errors.otp.message}
								</p>
							)}
						</div>

						<div>
							<label className="block mb-1.5 font-semibold text-slate-600 text-xs uppercase tracking-wider">
								Delivery Note (Optional)
							</label>
							<input
								type="text"
								placeholder="Handed over to customer"
								{...register("notes")}
								className="px-3.5 py-2 border border-slate-200 focus:border-emerald-500 rounded-xl focus:outline-none w-full text-slate-800 text-sm"
							/>
						</div>

						{serverError && (
							<div className="bg-rose-50 p-2.5 border border-rose-100 rounded-xl font-medium text-rose-600 text-xs text-center">
								{serverError}
							</div>
						)}

						<div className="pt-2">
							<button
								type="submit"
								disabled={isSubmitting}
								className="flex justify-center items-center gap-2 bg-emerald-600 disabled:opacity-50 shadow-emerald-600/25 shadow-lg py-3.5 rounded-2xl w-full font-bold text-white text-sm active:scale-98 transition disabled:pointer-events-none"
							>
								{isSubmitting ? (
									<>
										<Loader2 className="w-4 h-4 animate-spin" />
										<span>Verifying...</span>
									</>
								) : (
									"Confirm & Complete Delivery"
								)}
							</button>
						</div>
					</form>
				)}
			</div>
		</div>
	);
}
