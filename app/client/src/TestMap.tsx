import { faker } from "@faker-js/faker";
import { AddressType, Order, Vomit } from "@shared/types";
import { ellipse } from "@turf/turf";
import { redIcon, yellowIcon } from "@vectorial1024/leaflet-color-markers";
import "leaflet-ellipse";
import { useState } from "react";
import {
	CircleMarker,
	GeoJSON,
	MapContainer,
	Marker,
	TileLayer,
	useMapEvents,
} from "react-leaflet";
import { calculateClusters, Ellipse as EllipseUtil } from "./util";

function MapClickHandler({
	setPosition,
}: {
	setPosition: (position: AddressType.Coordinates) => void;
}) {
	useMapEvents({
		click(e) {
			setPosition(e.latlng);
		},
	});
	return null;
}

function randomOrderDetails(n: number, cityCenter: AddressType.Coordinates) {
	const ellipseUtils = new EllipseUtil(cityCenter, 7500, 5000);
	const points = ellipseUtils.randomPoints(30);

	return points.map(
		({ lat, lng }) =>
			({
				delivery: {
					address: {
						aid: faker.string.uuid(),
						coordinates: { lat, lng },
						details: {
							fullName: faker.person.fullName(),
							isDefault: false,
							mobileNumber: faker.phone.number(),
							type: "Home",
						},
					},
				},
				oid: faker.string.uuid(),
			}) as Vomit<Order, "createdAt">,
	);
}

export function TestMap() {
	const cityCenter: AddressType.Coordinates = { lat: 21.1458, lng: 79.076 };
	const [position, setPosition] =
		useState<AddressType.Coordinates>(cityCenter);

	const polygon = ellipse([cityCenter.lng, cityCenter.lat], 7500, 5000, {
		steps: 100,
		units: "meters",
	});

	const order = randomOrderDetails(30, cityCenter);

	const numberOfClusters = 2;
	const cluster = calculateClusters(order as Order[], numberOfClusters);

	console.log(cluster);

	const clusterMapPins = [yellowIcon, redIcon];

	return (
		<div className="w-full h-screen">
			<MapContainer
				center={cityCenter}
				zoom={12}
				scrollWheelZoom={true}
				style={{ height: "100%", width: "100%" }}
			>
				<TileLayer
					attribution="&copy; OpenStreetMap contributors"
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>
				<MapClickHandler setPosition={setPosition} />
				<Marker position={position} />

				{cluster.clusterCollection.map((cluster, index) =>
					cluster.map((cords) => (
						<Marker
							key={`${cords.delivery.address.coordinates.lat}, ${cords.delivery.address.coordinates.lng}`}
							position={cords.delivery.address.coordinates}
							icon={clusterMapPins[index]}
						/>
					)),
				)}

				{cluster.centroids.map((centroid, index) => (
					<CircleMarker
						center={{ lat: centroid[0], lng: centroid[1] }}
						radius={8}
						key={index}
						pathOptions={{
							color: "black",
							fillColor: "black",
						}}
					/>
				))}

				{/* Render ellipse */}
				<GeoJSON
					data={polygon}
					pathOptions={{
						color: "blue",
						fillColor: "blue",
						fillOpacity: 0.2,
					}}
				/>
			</MapContainer>
		</div>
	);
}
