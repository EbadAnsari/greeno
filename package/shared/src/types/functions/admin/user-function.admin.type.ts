import { DocID } from "../../../utils/firestore.utils";
import { DeliveryBoyProfile } from "../../collections/delivery";
import { Profile } from "../../collections/Profile.type";
import { Response } from "../index.function.type";

export interface ToggleUserBlockPayload {
	uid: DocID;
	isBlocked: boolean;
}
export interface ToggleUserBlockResponse extends Response<{ uid: DocID }> {}

export type ChangeUserRolePayload = {
	targetUid: DocID;
	secret: string;
} & (
	| {
			roleToSet: Exclude<Profile.Role, Profile.Role.DeliveryBoy>;
	  }
	| ({
			roleToSet: Profile.Role.DeliveryBoy;
	  } & Pick<DeliveryBoyProfile, "drivingLicense">)
);
export interface ChangeUserRoleResponse extends Response<{
	targetUid: DocID;
	role: Profile.Role;
}> {}

export interface MakeDeliveryBoyPayload {
	uid: DocID;
}
export interface MakeDeliveryBoyResponse extends Response<{
	uid: DocID;
	type: Profile.Role.DeliveryBoy;
}> {}
