import { FirestoreWrapper, functions } from "@services";
import {
	CreateAddressPayload,
	CreateAddressResponse,
	MakeDefaultAddressPayload,
	MakeDefaultAddressResponse,
	RemoveAddressPayload,
	RemoveAddressResponse,
	SubCollections,
	UpdateAddressPayload,
	UpdateAddressResponse,
} from "@shared/types";
import { httpsCallable } from "firebase/functions";

export const addressCollection = new FirestoreWrapper(SubCollections.Address);

export namespace AddressService {
	export const create = (createAddressPayload: CreateAddressPayload) =>
		httpsCallable<CreateAddressPayload, Awaited<CreateAddressResponse>>(
			functions,
			"createAddress",
		)(createAddressPayload).then((res) => res.data);

	export const update = (updateAddressPayload: UpdateAddressPayload) =>
		httpsCallable<UpdateAddressPayload, Awaited<UpdateAddressResponse>>(
			functions,
			"updateAddress",
		)(updateAddressPayload).then((res) => res.data);

	export const remove = (deleteAddressPayload: RemoveAddressPayload) =>
		httpsCallable<RemoveAddressPayload, Awaited<RemoveAddressResponse>>(
			functions,
			"removeAddress",
		)(deleteAddressPayload).then((res) => res.data);

	export const makeDefaultAddress = (
		makeDefaultAddressPayload: MakeDefaultAddressPayload,
	) =>
		httpsCallable<
			MakeDefaultAddressPayload,
			Awaited<MakeDefaultAddressResponse>
		>(
			functions,
			"makeDefaultAddress",
		)(makeDefaultAddressPayload).then((res) => res.data);
}
