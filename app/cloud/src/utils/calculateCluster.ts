import { Order } from "@shared/types";
import { kmeans } from "kmeans-wasm";

export function calculateClusters(
	points: Order[],
	numberOfClusters: number,
	maxIter: number = 300,
) {
	const cluster = kmeans(
		points.map(
			({
				delivery: {
					address: { coordinates },
				},
			}) => [coordinates.lat, coordinates.lng],
		),
		numberOfClusters,
		maxIter,
		0.000001,
	);

	const clusterCollection = cluster.idxs.reduce(
		(clusters, idx, index) => {
			clusters[idx] = [
				...clusters[idx],
				{ ...points[index], clusterId: idx },
			];
			return clusters;
		},
		Array.from({ length: numberOfClusters }, () => []) as (Order & {
			clusterId: number;
		})[][],
	);
	return { ...cluster, clusterCollection };
}
