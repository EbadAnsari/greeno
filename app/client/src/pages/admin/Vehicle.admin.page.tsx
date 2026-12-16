import { AdminFilterBar } from "@components/admin";
import { Table } from "@components/ui/Table";
import { ModalType, useModal, VehicleEntryFormModal } from "@modal";
import { Vehicle, VehicleType } from "@shared/types";
import { usePage } from "@stores";
import { useAdminVehicle, vehicleCollection } from "@stores/admin";
import { Bike, Car, Edit2, Loader2, Plus, Trash2 } from "lucide-react";
import {
	ComponentType,
	useCallback,
	useEffect,
	useMemo,
	useState,
} from "react";

const CATEGORY_LABELS: Record<VehicleType.Category, string> = {
	[VehicleType.Category.TwoWheeler]: "2-Wheeler",
	[VehicleType.Category.FourWheeler]: "4-Wheeler",
};

const AVAILABILITY_LABELS: Record<VehicleType.Availability, string> = {
	[VehicleType.Availability.Available]: "Available",
	[VehicleType.Availability.Unavailable]: "Unavailable",
	[VehicleType.Availability.OnDelivery]: "On Delivery",
	[VehicleType.Availability.Assigned]: "Assigned",
};

const AVAILABILITY_STYLES: Record<VehicleType.Availability, string> = {
	[VehicleType.Availability.Available]:
		"bg-emerald-50 text-emerald-700 ring-emerald-600/20",
	[VehicleType.Availability.Unavailable]:
		"bg-rose-50 text-rose-700 ring-rose-600/20",
	[VehicleType.Availability.OnDelivery]:
		"bg-amber-50 text-amber-700 ring-amber-600/20",
	[VehicleType.Availability.Assigned]:
		"bg-blue-50 text-blue-700 ring-blue-600/20",
};

export default function VehiclePage() {
	const { setTitle } = usePage();
	const { modal } = useModal();
	const { vehicles, loading, error, deleteVehicle, initVehicle } =
		useAdminVehicle();

	// Filters & pagination
	const [search, setSearch] = useState<string | null>(null);
	const [categoryFilter, setCategoryFilter] = useState<string>("");
	const [availabilityFilter, setAvailabilityFilter] = useState<string>("");
	const [currentPage, setCurrentPage] = useState(1);
	const [pageSize, setPageSize] = useState(10);

	useEffect(() => {
		setTitle("Vehicles");
	}, [setTitle]);

	useEffect(() => {
		const unSubVehicle = vehicleCollection.onSnapshot((snapshot) =>
			initVehicle(snapshot.docs.map((doc) => doc.data())),
		);
		return () => unSubVehicle();
	}, [setTitle]);

	const filteredVehicles = useMemo(() => {
		const q = (search ?? "").trim().toLowerCase();
		return vehicles.filter((v) => {
			if (categoryFilter && v.category !== categoryFilter) return false;
			if (availabilityFilter && v.availability !== availabilityFilter)
				return false;
			if (q) {
				const plate =
					v.vehicleDetails?.numberPlate?.toLowerCase() ?? "";
				const vid = v.vid?.toLowerCase() ?? "";
				if (!plate.includes(q) && !vid.includes(q)) return false;
			}
			return true;
		});
	}, [vehicles, search, categoryFilter, availabilityFilter]);

	const totalPages = Math.max(
		1,
		Math.ceil(filteredVehicles.length / pageSize),
	);

	useEffect(() => {
		if (currentPage > totalPages) {
			setCurrentPage(totalPages);
		}
	}, [currentPage, totalPages]);

	const paginatedVehicles = useMemo(() => {
		const start = (currentPage - 1) * pageSize;
		return filteredVehicles.slice(start, start + pageSize);
	}, [filteredVehicles, currentPage, pageSize]);

	const openCreateModal = useCallback(() => {
		modal({
			type: ModalType.Modal,
			name: <VehicleEntryFormModal />,
		});
	}, [modal]);

	const openEditModal = useCallback(
		(vehicle: Vehicle) => {
			modal({
				type: ModalType.Modal,
				name: <VehicleEntryFormModal vehicle={vehicle} />,
			});
		},
		[modal],
	);

	const openDeleteModal = useCallback(
		(vehicle: Vehicle) => {
			if (!vehicle.vid) return;
			modal(
				{
					type: ModalType.Prompt,
					title: "Delete Vehicle",
					description: `Are you sure you want to delete vehicle ${vehicle.vehicleDetails?.numberPlate ?? vehicle.vid}? This action cannot be undone.`,
					icon: "trash-2",
					variant: "danger",
					successButtonLabel: "Delete",
				},
				{
					onConfirm: async () => {
						await deleteVehicle(vehicle.vid!);
					},
				},
			);
		},
		[modal, deleteVehicle],
	);

	const rowStructure: ComponentType<{ item: Vehicle }>[] = useMemo(
		() => [
			({ item }) => (
				<div className="flex flex-col">
					<span className="font-semibold text-slate-800 tracking-wide">
						{item.vehicleDetails?.numberPlate || "—"}
					</span>
					{item.vid && (
						<span className="font-mono text-slate-400 text-xs">
							#{item.vid}
						</span>
					)}
				</div>
			),
			({ item }) => {
				const isTwoWheeler =
					item.category === VehicleType.Category.TwoWheeler;
				return (
					<span className="inline-flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-full font-medium text-slate-700 text-xs">
						{isTwoWheeler ? (
							<Bike className="w-3.5 h-3.5 text-slate-500" />
						) : (
							<Car className="w-3.5 h-3.5 text-slate-500" />
						)}
						{CATEGORY_LABELS[item.category] ?? item.category}
					</span>
				);
			},
			({ item }) => (
				<span
					className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ring-1 ring-inset ${
						AVAILABILITY_STYLES[item.availability] ??
						"bg-slate-50 text-slate-700 ring-slate-600/20"
					}`}
				>
					{AVAILABILITY_LABELS[item.availability] ??
						item.availability}
				</span>
			),
			({ item }) => (
				<div className="flex items-center gap-2">
					<button
						type="button"
						onClick={() => openEditModal(item)}
						className="inline-flex items-center gap-1 hover:bg-emerald-50 px-2.5 py-1.5 rounded-lg font-medium text-slate-600 hover:text-emerald-700 text-xs transition-colors"
						title="Edit vehicle"
					>
						<Edit2 className="w-3.5 h-3.5" />
						Edit
					</button>
					<button
						type="button"
						onClick={() => openDeleteModal(item)}
						className="inline-flex items-center gap-1 hover:bg-rose-50 px-2.5 py-1.5 rounded-lg font-medium text-slate-600 hover:text-rose-700 text-xs transition-colors"
						title="Delete vehicle"
					>
						<Trash2 className="w-3.5 h-3.5" />
						Delete
					</button>
				</div>
			),
		],
		[openEditModal, openDeleteModal],
	);

	return (
		<div className="space-y-6">
			{/* Filter Bar */}
			<AdminFilterBar
				searchPlaceholder="Search by number plate or ID..."
				searchValue={search}
				onSearchChange={(val) => {
					setSearch(val);
					setCurrentPage(1);
				}}
				categoryFilter={categoryFilter}
				onCategoryChange={(cat) => {
					setCategoryFilter(cat);
					setCurrentPage(1);
				}}
				categories={Object.values(VehicleType.Category).map((cat) => ({
					label: CATEGORY_LABELS[cat],
					value: cat,
				}))}
				statusFilter={availabilityFilter}
				onStatusChange={(status) => {
					setAvailabilityFilter(status);
					setCurrentPage(1);
				}}
				statuses={Object.values(VehicleType.Availability).map(
					(avail) => ({
						label: AVAILABILITY_LABELS[avail],
						value: avail,
					}),
				)}
				actionButton={
					<button
						type="button"
						onClick={openCreateModal}
						className="inline-flex justify-center items-center gap-2 bg-emerald-600 hover:bg-emerald-700 shadow-xs px-4 py-2 rounded-xl font-semibold text-white text-sm transition-colors"
					>
						<Plus className="w-4 h-4" />
						Add Vehicle
					</button>
				}
			/>

			{error && (
				<div className="bg-rose-50 p-4 border border-rose-200 rounded-xl text-rose-700 text-sm">
					{error}
				</div>
			)}

			{/* Content */}
			{loading ? (
				<div className="flex justify-center items-center bg-white py-16 rounded-2xl ring-1 ring-slate-100">
					<Loader2 className="w-6 h-6 text-emerald-600 animate-spin" />
				</div>
			) : filteredVehicles.length === 0 ? (
				<div className="bg-white py-16 rounded-2xl ring-1 ring-slate-100 text-center">
					<p className="font-medium text-slate-700 text-sm">
						No vehicles found
					</p>
					<p className="mt-1 text-slate-400 text-xs">
						{vehicles.length === 0
							? "Add your first vehicle to get started."
							: "Try adjusting your search or filters."}
					</p>
				</div>
			) : (
				<Table
					heading={[
						"Number Plate",
						"Category",
						"Availability",
						"Actions",
					]}
					items={paginatedVehicles}
					rowStructure={rowStructure}
					pagination={{
						currentPage,
						totalPages,
						onPageChange: setCurrentPage,
						pageSize,
						totalItems: filteredVehicles.length,
						pageSizeOptions: [5, 10, 20, 50],
						onPageSizeChange: (size) => {
							setPageSize(size);
							setCurrentPage(1);
						},
					}}
				/>
			)}
		</div>
	);
}
