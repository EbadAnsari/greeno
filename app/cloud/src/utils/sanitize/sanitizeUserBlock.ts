import { ServerError } from "@utils/error/error.utils";

export function sanitizeUserBlock(payload: unknown): {
	uid: string;
	isBlocked: boolean;
} {
	if (!payload || typeof payload !== "object")
		throw ServerError.invalidArgument(
			"User action payload must be an object.",
		);

	const data = payload as Record<string, any>;

	if (typeof data.uid !== "string" || !data.uid.trim())
		throw ServerError.invalidArgument("User ID (uid) is required.");

	if (typeof data.isBlocked !== "boolean")
		throw ServerError.invalidArgument(
			"isBlocked boolean flag is required.",
		);

	return {
		uid: data.uid.trim(),
		isBlocked: data.isBlocked,
	};
}
