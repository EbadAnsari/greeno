import { AddressType } from "@shared/types";

export class Ellipse {
	constructor(
		private center: AddressType.Coordinates,
		public x: number,
		public y: number,
	) {}

	public isInside(point: AddressType.Coordinates): boolean {
		const lat = (this.center.lat * Math.PI) / 180;

		const dx = (point.lng - this.center.lng) * 111320 * Math.cos(lat);

		const dy = (point.lat - this.center.lat) * 111320;

		return (dx / this.x) ** 2 + (dy / this.y) ** 2 <= 1;
	}

	public randomPoints(n: number) {
		const points: AddressType.Coordinates[] = [];

		const lat = (this.center.lat * Math.PI) / 180;

		for (let i = 0; i < n; i++) {
			// Random angle
			const angle = Math.random() * 2 * Math.PI;

			// Square root ensures uniform distribution
			const radius = Math.sqrt(Math.random());

			// Generate X and Y distances in metres
			const dx = radius * this.x * Math.cos(angle);
			const dy = radius * this.y * Math.sin(angle);

			// Convert metres back to latitude/longitude
			points.push({
				lat: this.center.lat + dy / 111320,
				lng: this.center.lng + dx / (111320 * Math.cos(lat)),
			});
		}

		return points;
	}
}
