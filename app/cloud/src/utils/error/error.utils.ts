import { CollectionType, Profile } from "@shared/types";
import { HttpsError } from "firebase-functions/https";
import { AuthData } from "firebase-functions/tasks";

export class ServerError {
	static notFound(msg: string) {
		return new HttpsError("not-found", msg);
	}

	static alreadyExists(msg: string) {
		return new HttpsError("already-exists", msg);
	}

	static internal(msg: string) {
		return new HttpsError("internal", msg);
	}

	static invalidArgument(msg: string) {
		return new HttpsError("invalid-argument", msg);
	}

	static failedPrecondition(msg: string) {
		return new HttpsError("failed-precondition", msg);
	}

	static failedAuthentication(msg: string) {
		return new HttpsError("unauthenticated", msg);
	}
	static permissionDenied(msg: string) {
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

export function userFound(
	user: Profile.Client | undefined,
	userType: string,
): asserts user is Profile.Client {
	if (user === undefined) throw ServerError.notFound(`${userType} not found`);
}
