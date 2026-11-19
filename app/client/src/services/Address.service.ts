import { FirestoreWrapper, functions } from "@services";
import {
	CreateAddressPayload,
	CreateAddressResponse,
	DocID,
	MakeDefaultAddressPayload,
	MakeDefaultAddressResponse,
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

	export const remove = (aid: DocID) => addressCollection.deleteDoc(aid);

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
