import { DocID, FieldValue } from "../../../utils/firestore.utils";

export interface Profile {
	uid: DocID;
	fullName: string;
	mobileNumber: string;
	email?: string;
	photoURL?: string;
	dateOfBirth?: string;
	primaryHealthGoal?: string;

	createdAt?: FieldValue;

	admin: boolean;

	emailVarified: boolean;

	isBlocked?: boolean;
}

