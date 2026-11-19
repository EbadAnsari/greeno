import {
	Address,
	AddressSchema,
	CreateAddress,
	DeepPartial,
	UpdateAddress,
} from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { logger } from "firebase-functions";

export function sanitizeAddress<
	Update extends boolean,
	Return = Update extends false ? CreateAddress : UpdateAddress,
>(address: Partial<Address> | DeepPartial<Address>, isUpdate: Update): Return {
	const schema = isUpdate
		? AddressSchema.UpdateAddress
		: AddressSchema.CreateAddress;

	const result = schema.safeParse(address);

	if (!result.success) {
		logger.error(`Address validation failed for: aid #${address.aid}`, {
			issues: result.error.issues.map((issue) => ({
				path: issue.path.join("."),
				message: issue.message,
				code: issue.code,
			})),
		});
		throw ServerError.invalidArgument("Invalid address data");
	}
	return result.data as Return;
}
