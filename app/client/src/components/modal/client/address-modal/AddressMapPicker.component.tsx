import { useToast } from "@components/toast/Toast.toast";
import { Button } from "@components/ui/Button";
import {
	hasValidCoordinates,
	NAGPUR_AREA_CENTERS,
	NAGPUR_CENTER,
	roundCoordinate,
} from "@utils/addressForm.utils";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface AddressMapPickerProps {
	lat: number;
	lng: number;
	streetArea?: string;
	error?: string;
	className?: string;
	onChange(coords: { lat: number; lng: number }): void;
}

function getInitialCenter(
	lat: number,
	lng: number,
	streetArea?: string,
): { lat: number; lng: number; zoom: number } {
	if (hasValidCoordinates({ lat, lng })) {
		return { lat, lng, zoom: 16 };
	}
	if (streetArea && streetArea in NAGPUR_AREA_CENTERS) {
		const area = NAGPUR_AREA_CENTERS[streetArea];
		return { lat: area.lat, lng: area.lng, zoom: 15 };
	}
	return { lat: NAGPUR_CENTER.lat, lng: NAGPUR_CENTER.lng, zoom: 13 };
}

export function AddressMapPicker({
	lat,
	lng,
	streetArea,
	error,
	className,
	onChange,
}: Readonly<AddressMapPickerProps>) {
	const { error: showErrorToast } = useToast();
	const mapContainerRef = useRef<HTMLDivElement | null>(null);
	const mapRef = useRef<L.Map | null>(null);
	const onChangeRef = useRef(onChange);
	onChangeRef.current = onChange;

	const isMountedRef = useRef(true);
	const isProgrammaticMoveRef = useRef(false);
	const hasUserAdjustedMapRef = useRef(hasValidCoordinates({ lat, lng }));

	const [isLocating, setIsLocating] = useState(false);
	const [isMoving, setIsMoving] = useState(false);

	function commitCenter(targetLat: number, targetLng: number) {
		onChangeRef.current({
			lat: roundCoordinate(targetLat),
			lng: roundCoordinate(targetLng),
		});
	}

	const commitCenterRef = useRef(commitCenter);
	commitCenterRef.current = commitCenter;

	// Initialize Leaflet map once; center pin stays fixed over the div while the map moves
	useEffect(() => {
		isMountedRef.current = true;
		const container = mapContainerRef.current;
		if (!container) return;

		const initial = getInitialCenter(lat, lng, streetArea);

		const map = L.map(container, {
			center: [initial.lat, initial.lng],
			zoom: initial.zoom,
			zoomControl: true,
			scrollWheelZoom: false,
			attributionControl: false,
		});

		L.control.attribution({ prefix: false }).addTo(map);

		L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
			maxZoom: 19,
			attribution:
				'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>',
		}).addTo(map);

		map.whenReady(() => {
			if (!isMountedRef.current) return;
			const center = map.getCenter();
			commitCenterRef.current(center.lat, center.lng);
		});

		map.on("movestart", () => {
			if (!isMountedRef.current) return;
			setIsMoving(true);
			if (!isProgrammaticMoveRef.current) {
				hasUserAdjustedMapRef.current = true;
			}
		});

		map.on("moveend", () => {
			if (!isMountedRef.current) return;
			isProgrammaticMoveRef.current = false;
			setIsMoving(false);
			const center = map.getCenter();
			commitCenterRef.current(center.lat, center.lng);
		});

		// Clicking a point smoothly moves that point underneath the fixed center pin
		map.on("click", (event: L.LeafletMouseEvent) => {
			hasUserAdjustedMapRef.current = true;
			map.panTo(event.latlng, { animate: true });
		});

		mapRef.current = map;

		// Ensure Leaflet calculates accurate dimensions after modal scale/layout animations
		const rafId = requestAnimationFrame(() => map.invalidateSize());
		const timerId = window.setTimeout(() => map.invalidateSize(), 260);
		const resizeObserver = new ResizeObserver(() => {
			map.invalidateSize();
		});
		resizeObserver.observe(container);

		return () => {
			isMountedRef.current = false;
			cancelAnimationFrame(rafId);
			window.clearTimeout(timerId);
			resizeObserver.disconnect();
			mapRef.current = null;
			map.remove();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// Auto-center on selected Nagpur area until the user manually moves the map or uses GPS
	useEffect(() => {
		const map = mapRef.current;
		if (!map || hasUserAdjustedMapRef.current) return;
		if (!streetArea || !(streetArea in NAGPUR_AREA_CENTERS)) return;

		const area = NAGPUR_AREA_CENTERS[streetArea];
		isProgrammaticMoveRef.current = true;
		map.setView([area.lat, area.lng], 15, { animate: true });
	}, [streetArea]);

	function handleUseCurrentLocation() {
		if (!("geolocation" in navigator)) {
			showErrorToast("Geolocation is not supported by your browser.");
			return;
		}

		setIsLocating(true);
		navigator.geolocation.getCurrentPosition(
			(position) => {
				if (!isMountedRef.current) return;
				setIsLocating(false);

				const nextLat = roundCoordinate(position.coords.latitude);
				const nextLng = roundCoordinate(position.coords.longitude);

				hasUserAdjustedMapRef.current = true;
				commitCenterRef.current(nextLat, nextLng);

				mapRef.current?.setView([nextLat, nextLng], 16, {
					animate: true,
				});
			},
			(geoError) => {
				if (!isMountedRef.current) return;
				setIsLocating(false);

				switch (geoError.code) {
					case geoError.PERMISSION_DENIED:
						showErrorToast(
							"Location permission denied. Drag the map to set your drop point.",
						);
						break;
					case geoError.TIMEOUT:
						showErrorToast(
							"Location request timed out. Please try again or move the map.",
						);
						break;
					default:
						showErrorToast(
							"Unable to detect your location. Move the map to set your drop point.",
						);
				}
			},
			{
				enableHighAccuracy: true,
				timeout: 10000,
				maximumAge: 60000,
			},
		);
	}

	return (
		<div className={`flex flex-col flex-1 space-y-2 ${className ?? ""}`}>
			{/* Action Row */}
			<div className="flex flex-wrap justify-between items-center gap-2 shrink-0">
				<span className="flex items-center gap-1.5 font-medium text-[#555] text-xs">
					<MapPin
						className="w-3.5 h-3.5 text-[#48951b] shrink-0"
						aria-hidden="true"
					/>
					Move map to position pin
				</span>

				<Button
					variant="secondary"
					size="sm"
					className="w-auto"
					onClick={handleUseCurrentLocation}
					disabled={isLocating}
					prefix={isLocating ? "loader-2" : "locate-fixed"}
				>
					{isLocating ? "Locating..." : "Use Current Location"}
				</Button>
			</div>

			{/* Leaflet Map Viewport with Fixed Center Pin */}
			<div
				className={`relative z-0 isolate flex flex-col flex-1 min-h-56 sm:min-h-60 rounded-xl overflow-hidden border shadow-[0_1px_3px_#0000000a] transition-colors ${
					error
						? "border-rose-500 ring-2 ring-rose-500/15"
						: "border-[#d2d6d0]"
				}`}
			>
				<div
					ref={mapContainerRef}
					aria-label="Interactive delivery location map"
					className="flex-1 bg-[#edf6e5] [&_.leaflet-control-attribution]:bg-white/85 [&_.leaflet-control-attribution]:px-1.5 [&_.leaflet-control-attribution]:rounded-tl-md w-full min-h-56 sm:min-h-60 [&_.leaflet-control-attribution]:text-[10px]"
				/>

				{/* Fixed Center Pin Overlay (map moves beneath it) */}
				<div
					aria-hidden="true"
					className="top-1/2 left-1/2 z-1000 absolute w-0 h-0 pointer-events-none"
				>
					{/* Ground shadow dot anchored at exact (50%, 50%) center point */}
					<span
						className={`top-0 left-0 absolute block bg-[#154e16]/35 rounded-full -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ${
							isMoving
								? "w-3.5 h-1.5 opacity-55"
								: "w-2.5 h-1 opacity-80"
						}`}
					/>

					{/* Pin SVG whose bottom tip rests on the center point */}
					<div
						className={`bottom-0 left-0 absolute -translate-x-1/2 origin-bottom transition-transform duration-150 ${
							isMoving
								? "-translate-y-2 scale-105"
								: "translate-y-0 scale-100"
						}`}
						style={{
							filter: "drop-shadow(0 4px 6px rgba(21,78,22,0.35))",
						}}
					>
						<svg
							width="36"
							height="43"
							viewBox="0 0 36 43"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
							className="block"
						>
							<path
								d="M18 2C9.71573 2 3 8.71573 3 17C3 27.5 18 41.5 18 41.5C18 41.5 33 27.5 33 17C33 8.71573 26.2843 2 18 2Z"
								fill="#48951b"
								stroke="#ffffff"
								strokeWidth="2.5"
							/>
							<circle cx="18" cy="17" r="6" fill="#ffffff" />
						</svg>
					</div>
				</div>

				{/* Drop Location Status Pill */}
				<div className="bottom-2.5 left-2.5 z-1000 absolute flex items-center gap-1.5 bg-white/95 shadow-sm backdrop-blur-xs px-2.5 py-1 border border-[#d7ddd3] rounded-full font-semibold text-[#173d16] text-[11px] pointer-events-none">
					<span
						className={`rounded-full w-2 h-2 ${
							isMoving
								? "bg-amber-500 animate-pulse"
								: "bg-[#48951b]"
						}`}
					/>
					<span>
						{isMoving
							? "Release to set drop location"
							: "Order will be delivered here"}
					</span>
				</div>
			</div>

			{error && <p className="text-red-500 text-xs">{error}</p>}
		</div>
	);
}
