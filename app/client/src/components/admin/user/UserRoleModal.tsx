import { Button } from "@components/ui/Button";
import { Input } from "@components/ui/Input.ui";
import { useModal } from "@modal";
import { ChangeUserRolePayload, DeliveryBoyType, Profile } from "@shared/types";
import { useAdminUser } from "@stores/admin";
import { Shield, Truck, User, X } from "lucide-react";
import { useEffect, useState } from "react";

export function UserRoleModal() {
	const { event } = useModal();

	const { loading, changeUserRole } = useAdminUser();

	const user = event.state?.user as Profile.Profile | undefined;

	if (!user) return null;

	const [selectedRole, setSelectedRole] = useState<Profile.Role>(
		Profile.Role.User,
	);
	const [secret, setSecret] = useState("");
	const [vehicleType, setVehicleType] = useState<DeliveryBoyType.VehicleType>(
		DeliveryBoyType.VehicleType.Bike,
	);
	const [vehicleNumber, setVehicleNumber] = useState("");
	const [drivingLicenseNumber, setDrivingLicenseNumber] = useState("");
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (user) {
			setSelectedRole(user.role);
			setSecret("");
			setError(null);
			if (
				user.role === Profile.Role.DeliveryBoy &&
				"vehicleDetails" in user
			) {
				setVehicleType(
					user.vehicleDetails?.vehicleType ||
						DeliveryBoyType.VehicleType.Bike,
				);
				setVehicleNumber(user.vehicleDetails?.vehicleNumber || "");
				setDrivingLicenseNumber(
					user.vehicleDetails?.drivingLicenseNumber || "",
				);
			} else {
				setVehicleType(DeliveryBoyType.VehicleType.Bike);
				setVehicleNumber("");
				setDrivingLicenseNumber("");
			}
		}
	}, [user]);

	async function handleRoleChange() {
		if (!user?.uid) return;
		const payload = {
			secret: secret.trim(),
			targetUid: user.uid,
			roleToSet: selectedRole,
		} as ChangeUserRolePayload;

		if (payload.roleToSet === Profile.Role.DeliveryBoy) {
			payload.vehicleDetails = {
				vehicleType,
				vehicleNumber: vehicleNumber.trim().toUpperCase(),
				drivingLicenseNumber: drivingLicenseNumber.trim().toUpperCase(),
			};
		}
		await changeUserRole(payload);
		event.onClose();
	}

	return (
		<div className="relative bg-white shadow-2xl p-6 rounded-2xl ring-1 ring-slate-100 w-full max-w-lg overflow-hidden">
			<div className="flex justify-between items-center pb-4 border-slate-100 border-b">
				<div>
					<h3 className="font-bold text-slate-900 text-lg">
						Manage Staff & User Role
					</h3>
					<p className="mt-0.5 text-slate-500 text-xs">
						Update permissions and assignment for{" "}
						<span className="font-semibold text-slate-700">
							{user.details?.fullName || user.uid}
						</span>
					</p>
				</div>
				<button
					onClick={event.onClose}
					className="hover:bg-slate-100 p-1.5 rounded-lg text-slate-400 hover:text-slate-600 transition-colors"
				>
					<X className="w-5 h-5" />
				</button>
			</div>

			<div className="space-y-4 mt-4">
				{error && (
					<div className="bg-rose-50 p-3 border border-rose-100 rounded-xl text-rose-600 text-xs">
						{error}
					</div>
				)}

				{/* Role Select Options */}
				<div>
					<label className="block mb-1.5 font-semibold text-slate-700 text-xs">
						Select New Role
					</label>
					<div className="gap-2.5 grid grid-cols-3">
						<button
							type="button"
							onClick={() => setSelectedRole(Profile.Role.User)}
							className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-xs font-medium ${
								selectedRole === Profile.Role.User
									? "border-emerald-600 bg-emerald-50 text-emerald-800 ring-2 ring-emerald-600/20"
									: "border-slate-200 text-slate-600 hover:bg-slate-50"
							}`}
						>
							<User className="w-5 h-5" />
							<span>Customer</span>
						</button>

						<button
							type="button"
							onClick={() => setSelectedRole(Profile.Role.Admin)}
							className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-xs font-medium ${
								selectedRole === Profile.Role.Admin
									? "border-purple-600 bg-purple-50 text-purple-800 ring-2 ring-purple-600/20"
									: "border-slate-200 text-slate-600 hover:bg-slate-50"
							}`}
						>
							<Shield className="w-5 h-5" />
							<span>Admin</span>
						</button>

						<button
							type="button"
							onClick={() =>
								setSelectedRole(Profile.Role.DeliveryBoy)
							}
							className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all text-xs font-medium ${
								selectedRole === Profile.Role.DeliveryBoy
									? "border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-600/20"
									: "border-slate-200 text-slate-600 hover:bg-slate-50"
							}`}
						>
							<Truck className="w-5 h-5" />
							<span>Delivery</span>
						</button>
					</div>
				</div>

				{/* Delivery Boy specifics */}
				{selectedRole === Profile.Role.DeliveryBoy && (
					<div className="space-y-3 bg-blue-50/50 p-3.5 border border-blue-100 rounded-xl">
						<h4 className="font-bold text-blue-900 text-xs uppercase tracking-wider">
							Delivery Vehicle Details
						</h4>
						<div className="gap-3 grid grid-cols-1 sm:grid-cols-2">
							<div>
								<Input
									type="select"
									value={vehicleType}
									label="Vehicle Type"
									onChange={(e) =>
										setVehicleType(
											e.target
												.value as DeliveryBoyType.VehicleType,
										)
									}
									options={Object.values(
										DeliveryBoyType.VehicleType,
									).map((vehicleType) => ({
										label: vehicleType
											.replaceAll("-", " ")
											.toUpperCase(),
										value: vehicleType,
									}))}
								/>
							</div>
							<div>
								<Input
									type="text"
									value={vehicleNumber}
									placeholder="e.g. MH 12 AB 1234"
									label="Vehicle Number"
									onChange={(e) =>
										setVehicleNumber(e.target.value)
									}
									// className="bg-white px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full text-xs uppercase"
								/>
							</div>
						</div>
						<div>
							<label className="block mb-1 font-medium text-slate-600 text-xs"></label>
							<Input
								type="text"
								value={drivingLicenseNumber}
								placeholder="e.g. DL-1420110012345"
								label="Driving License Number"
								onChange={(e) =>
									setDrivingLicenseNumber(e.target.value)
								}
								// className="bg-white px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full text-xs uppercase"
							/>
						</div>
					</div>
				)}

				{/* 16-Character Key Requirement */}
				<div>
					<Input
						type="password"
						maxLength={16}
						value={secret}
						prefix="key-round"
						label="16-Character Security Secret Key"
						placeholder="Enter 16-character authorization key"
						onChange={(e) => setSecret(e.target.value)}
						// className="bg-white py-2 pr-3 pl-9 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 w-full font-mono text-xs tracking-wider"
					/>
					<p className="mt-1 text-[11px] text-slate-400">
						Role changes require the 16-character administrative
						authorization key.
					</p>
				</div>

				<div className="flex justify-end items-center gap-2 pt-3 border-slate-100 border-t">
					<Button
						variant="ghost"
						disabled={loading}
						onClick={event.onClose}
						className="bg-slate-100 hover:bg-slate-200 px-4 py-2 rounded-lg font-medium text-slate-600 text-xs transition-colors"
					>
						Cancel
					</Button>
					<Button
						variant="primary"
						loading={loading}
						onClick={handleRoleChange}
						className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 px-4 py-2 rounded-lg font-medium text-white text-xs transition-colors"
					>
						Save Role Change
					</Button>
				</div>
			</div>
		</div>
	);
}
