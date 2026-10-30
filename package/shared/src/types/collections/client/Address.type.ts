export namespace AddressType {
	export interface Location {
		houseBuilding: string;
		streetArea: string;
		city: string;
		pincode: string;
		landmark?: string;
	}

	export interface Details {
		fullName: string;
		mobileNumber: string;
		type: "Home" | "Work" | "Other";
		isDefault?: boolean;
	}

	export interface Coordinates {
		lat: number;
		lng: number;
	}
}

export interface Address {
	aid: string;
	details: AddressType.Details;

	location: AddressType.Location;
	coordinates: AddressType.Coordinates;
}
