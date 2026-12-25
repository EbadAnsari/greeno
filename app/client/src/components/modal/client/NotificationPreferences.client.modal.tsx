import { useToast } from "@components/toast/Toast.toast";
import { ModalLayout, useModal } from "@modal";
import { useState } from "react";

const PREFS_STORAGE_KEY = "greenoNotificationPreferences";

interface NotificationPrefs {
	orderUpdates: boolean;
	offersAndPromotions: boolean;
}

function loadPreferences(): NotificationPrefs {
	try {
		const raw = localStorage.getItem(PREFS_STORAGE_KEY);
		if (!raw) {
			return { orderUpdates: true, offersAndPromotions: false };
		}
		const parsed = JSON.parse(raw) as Partial<NotificationPrefs>;
		return {
			orderUpdates: parsed.orderUpdates ?? true,
			offersAndPromotions: parsed.offersAndPromotions ?? false,
		};
	} catch {
		return { orderUpdates: true, offersAndPromotions: false };
	}
}

export function NotificationPreferencesModal() {
	const { event } = useModal();
	const toast = useToast();
	const [prefs, setPrefs] = useState<NotificationPrefs>(() =>
		loadPreferences(),
	);

	function handleSave() {
		try {
			localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
		} catch {
			// Ignore storage quota / privacy mode errors
		}
		toast.success("Notification preferences saved");
		event.onClose();
	}

	return (
		<ModalLayout title="Notification Preferences" icon="bell">
			<div className="space-y-3 mb-5 text-[#151515] text-sm">
				<label className="flex items-center gap-3 bg-[#f7faf2] p-3 border border-[#e3ecd6] rounded-xl cursor-pointer">
					<input
						type="checkbox"
						checked={prefs.orderUpdates}
						onChange={(e) =>
							setPrefs((prev) => ({
								...prev,
								orderUpdates: e.target.checked,
							}))
						}
						className="rounded w-4 h-4 accent-[#287b0b] cursor-pointer"
					/>
					<div>
						<span className="block font-bold text-[#151515]">
							Order updates
						</span>
						<span className="block text-[#414541] text-xs">
							Harvest lock, dispatch, and delivery alerts
						</span>
					</div>
				</label>

				<label className="flex items-center gap-3 bg-[#f7faf2] p-3 border border-[#e3ecd6] rounded-xl cursor-pointer">
					<input
						type="checkbox"
						checked={prefs.offersAndPromotions}
						onChange={(e) =>
							setPrefs((prev) => ({
								...prev,
								offersAndPromotions: e.target.checked,
							}))
						}
						className="rounded w-4 h-4 accent-[#287b0b] cursor-pointer"
					/>
					<div>
						<span className="block font-bold text-[#151515]">
							Offers and promotions
						</span>
						<span className="block text-[#414541] text-xs">
							Seasonal coupons and fresh deal notifications
						</span>
					</div>
				</label>
			</div>

			<div className="flex justify-end items-center gap-2.5">
				<button
					type="button"
					onClick={event.onClose}
					className="hover:bg-[#287b0b]/10 px-4 py-2 border border-[#287b0b] rounded-[30px] font-bold text-[#174c0d] text-sm transition-colors cursor-pointer"
				>
					Close
				</button>
				<button
					type="button"
					onClick={handleSave}
					className="bg-[#246c0b] hover:bg-[#1d5809] px-5 py-2.25 rounded-[25px] font-bold text-white text-sm transition-colors cursor-pointer"
				>
					Save
				</button>
			</div>
		</ModalLayout>
	);
}
