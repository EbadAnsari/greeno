import { DeliveryBoyType } from "@shared/types";
import { useDeliveryAssignment, useDeliveryProfile } from "@stores/delivery";
import { useEffect, useRef } from "react";

/**
 * Tracks delivery boy's live GPS coordinates and broadcasts to Firestore
 * when status is Online or OnDelivery.
 */
export function useLocationTracker() {
	const { profile } = useDeliveryProfile();
	const { updateLocation } = useDeliveryAssignment();
	const watchIdRef = useRef<number | null>(null);
	const lastSentTimeRef = useRef<number>(0);

	const uid = profile.uid;

	useEffect(() => {
		const isBroadcasting =
			profile.presense === DeliveryBoyType.Presence.Online ||
			profile.availability === DeliveryBoyType.Availability.OnDelivery;

		if (!isBroadcasting || !uid) {
			if (watchIdRef.current !== null) {
				navigator.geolocation.clearWatch(watchIdRef.current);
				watchIdRef.current = null;
			}
			return;
		}

		if (!("geolocation" in navigator)) {
			console.warn("Geolocation API not supported by browser");
			return;
		}

		const handleSuccess = (pos: GeolocationPosition) => {
			const now = Date.now();
			// Throttle updates: send at most once every 10 seconds
			if (now - lastSentTimeRef.current >= 10000) {
				lastSentTimeRef.current = now;
				updateLocation(uid, pos.coords.latitude, pos.coords.longitude);
			}
		};

		const handleError = (error: GeolocationPositionError) => {
			console.warn("Geolocation watch error:", error.message);
		};

		watchIdRef.current = navigator.geolocation.watchPosition(
			handleSuccess,
			handleError,
			{
				enableHighAccuracy: true,
				timeout: 15000,
				maximumAge: 5000,
			},
		);

		return () => {
			if (watchIdRef.current !== null) {
				navigator.geolocation.clearWatch(watchIdRef.current);
				watchIdRef.current = null;
			}
		};
	}, [profile.presense, profile.availability, uid, updateLocation]);
}
