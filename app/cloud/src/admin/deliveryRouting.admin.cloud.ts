import {
	DeliveryBoyProfile,
	DeliveryBoyType,
	Order,
	OrderType,
	VehicleType,
} from "@shared/types";
import { calculateClusters } from "@utils/calculateCluster";
import { Setting } from "@utils/config";
import { Ellipse } from "@utils/Ellipse";
import {
	deliveryBoyCollection,
	orderCollection,
	vehicleCollection,
} from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { onSchedule } from "firebase-functions/scheduler";

function createClusterForDelivery(
	orders: Order[],
	numberOfDeliveryVehicle: number,
) {
	return calculateClusters(orders, numberOfDeliveryVehicle);
}

export const deliveryRouting = onSchedule(
	{
		schedule: "0 8 * * *",
		timeZone: "Asia/Kolkata",

		retryCount: 3,
		minBackoffSeconds: 10,
		maxBackoffSeconds: 60,
		maxDoublings: 3,
		maxRetrySeconds: 300,
	},
	async () => {
		const preparingOrderFactory = orderCollection.where(
			"status",
			"==",
			OrderType.Status.Preparing,
		);

		const ellipse = new Ellipse(
			Setting.geoFencing.nagpur.ellipse.center,
			Setting.geoFencing.nagpur.ellipse.x,
			Setting.geoFencing.nagpur.ellipse.y,
		);

		runTransaction(async (tx) => {
			const preparingOrder = await tx.get(preparingOrderFactory);
			const activeVehicles = await tx.get(
				vehicleCollection.where(
					"availability",
					"==",
					VehicleType.Availability.Available,
				),
			);
			const { twoWheeler, fourWheeler } = (
				await tx.get(
					deliveryBoyCollection
						.where(
							"presense",
							"==",
							DeliveryBoyType.Presence.Online,
						)
						.where(
							"availability",
							"==",
							DeliveryBoyType.Availability.Available,
						),
				)
			).docs.reduce(
				(prev, doc) => {
					const deliveryBoy = doc.data();
					const wheeler =
						deliveryBoy.drivingLicense.wheeler ===
						VehicleType.Category.TwoWheeler
							? "twoWheeler"
							: "fourWheeler";

					return {
						...prev,
						[wheeler]: [...prev[wheeler], deliveryBoy],
					};
				},
				{
					twoWheeler: [],
					fourWheeler: [],
				} as Record<"twoWheeler" | "fourWheeler", DeliveryBoyProfile[]>,
			);

			const minDeliveryAgents = Math.min(
				activeVehicles.docs.length,
				twoWheeler.length + fourWheeler.length,
			);

			// seprate out which one will go with 2 wheeler and which one with 4 wheeler

			const cluster = createClusterForDelivery(
				preparingOrder.docs.map((doc) => doc.data()),
				minDeliveryAgents,
			);

			// cluster.clusterCollection.forEach(async (clusters) =>
			// 	assignmentCollection.add(
			// 		...clusters.map(({ oid, uid }) => ({
			// 			oid,
			// 			uid,
			// 			status: AssignmentType.Status.Assigned,

			// 		})),
			// 	),
			// );
		});
	},
);
