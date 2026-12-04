import { DeepPartial } from "../../../utility";
import { Address, AddressSchema } from "../../collections/index.type";
import { Response } from "../index.function.type";

export interface CreateAddressPayload {
	address: AddressSchema.Types.Create;
}
export type CreateAddressResponse = Response<{
	address: Address;
}>;

export interface UpdateAddressPayload {
	aid: Address["aid"];
	addressUpdates: Partial<Address> | DeepPartial<Address>;
}
export type UpdateAddressResponse = Response<{
	addressAfterUpdate: Address;
}>;

export interface MakeDefaultAddressPayload {
	aid: Address["aid"];
}
export type MakeDefaultAddressResponse = Response<{
	defaultAddress: Address;
}>;

export interface RemoveAddressPayload {
	aid: Address["aid"];
}
export type RemoveAddressResponse = Response<{
	deletedAddress: Address;
}>;
