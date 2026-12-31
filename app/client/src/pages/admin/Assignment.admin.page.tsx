import { AssignmentCard } from "@components/admin";
import { Button } from "@components/ui/Button";
import { AssignmentEntryFormModal, ModalType, useModal } from "@modal";
import { usePage } from "@stores";
import { useAdminAssignment } from "@stores/admin";
import { Loader2, Truck } from "lucide-react";
import { useEffect } from "react";

export default function AssignmentPage() {
	const { setTitle } = usePage();
	const { modal } = useModal();

	const { assignments, loading } = useAdminAssignment();

	useEffect(() => {
		setTitle("Delivery Assignments");
	}, [setTitle]);

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-3">
				<div>
					<h1 className="font-semibold text-gray-900 text-xl">
						Delivery Assignments
					</h1>
					<p className="text-gray-500 text-sm">
						Manually assign orders to vehicles and inspect vehicle
						assignments.
					</p>
				</div>
				<Button
					variant="primary"
					prefix="plus"
					className="w-auto"
					onClick={() =>
						modal({
							type: ModalType.Modal,
							name: <AssignmentEntryFormModal />,
						})
					}
				>
					Add Assignment
				</Button>
			</div>

			{/* Grid Layout */}
			{loading ? (
				<div className="flex justify-center items-center py-16 text-gray-500">
					<Loader2 className="mr-2 w-5 h-5 animate-spin" />
					Loading assignments...
				</div>
			) : assignments.length === 0 ? (
				<div className="flex flex-col justify-center items-center bg-white py-16 border border-gray-300 border-dashed rounded-xl text-center">
					<Truck className="mb-3 w-10 h-10 text-gray-400" />
					<p className="font-medium text-gray-900 text-sm">
						No assignments yet
					</p>
					<p className="mt-1 text-gray-500 text-xs">
						Click &ldquo;Add Assignment&rdquo; to assign an order to
						a vehicle.
					</p>
				</div>
			) : (
				<div className="gap-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
					{assignments.map((assignment, index) => (
						<AssignmentCard key={index} assignment={assignment} />
					))}
				</div>
			)}
		</div>
	);
}
