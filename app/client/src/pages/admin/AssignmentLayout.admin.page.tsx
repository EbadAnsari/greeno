import { deliveryAssignmentCollection } from "@services";
import {
	useAdminAssignment,
	useAdminVehicle,
	vehicleCollection,
} from "@stores/admin";
import { useEffect } from "react";
import { Outlet } from "react-router-dom";

interface AssignmentLayoutProps {}

export default function AssignmentLayout({}: Readonly<AssignmentLayoutProps>) {
	const { initAssignments } = useAdminAssignment();
	const { initVehicle } = useAdminVehicle();

	useEffect(() => {
		const unSubAssignments = deliveryAssignmentCollection.onSnapshot(
			(snapshot) => initAssignments(snapshot.docs.map((d) => d.data())),
		);
		const unSubVehicles = vehicleCollection.onSnapshot((snapshot) =>
			initVehicle(snapshot.docs.map((d) => d.data())),
		);

		return () => {
			unSubAssignments();
			unSubVehicles();
		};
	}, [initAssignments, initVehicle]);

	return <Outlet />;
}
