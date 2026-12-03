import { ClientProfile, CollectionType } from "@shared/types";
import { USER_ROLE_UPDATE_SECRET } from "@utils/config";
import { HttpsError } from "firebase-functions/https";
import { AuthData } from "firebase-functions/tasks";

export namespace ServerError {
	export function notFound(msg: string) {
		return new HttpsError("not-found", msg);
	}

	export function alreadyExists(msg: string) {
		return new HttpsError("already-exists", msg);
	}

	export function internal(msg: string) {
		return new HttpsError("internal", msg);
	}

	export function invalidArgument(msg: string) {
		return new HttpsError("invalid-argument", msg);
	}

	export function failedPrecondition(msg: string) {
		return new HttpsError("failed-precondition", msg);
	}

	export function failedAuthentication(msg: string) {
		return new HttpsError("unauthenticated", msg);
	}
	export function permissionDenied(msg: string) {
		return new HttpsError("permission-denied", msg);
	}
}

export function documentFound<T extends CollectionType[keyof CollectionType]>(
	doc: T | null | undefined,
	text: string,
): asserts doc is T {
	if (doc === undefined || doc === null)
		throw ServerError.notFound(`${text} not found`);
}

export function userAuthenticated(
	user: AuthData | undefined,
): asserts user is AuthData {
	if (user === undefined)
		throw ServerError.failedAuthentication(
			"You must be logged in to place an order.",
		);
}

export function verifySecret(secret: string) {
	if (
		typeof secret === "string" &&
		secret === USER_ROLE_UPDATE_SECRET.value()
	)
		return true as const;
	throw ServerError.failedAuthentication("Invalid secret.");
}

export function userFound(
	user: ClientProfile | undefined,
	userType: string,
): asserts user is ClientProfile {
	if (user === undefined) throw ServerError.notFound(`${userType} not found`);
}
