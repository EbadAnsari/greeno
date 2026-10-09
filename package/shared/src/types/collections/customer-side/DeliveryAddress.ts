export interface DeliveryAddress {
	id: string;
	fullName: string;
	mobileNumber: string;
	houseBuilding: string;
	streetArea: string;
	landmark?: string;
	city: string;
	pincode: string;
	type: "Home" | "Work" | "Other";
	isDefault?: boolean;
}
