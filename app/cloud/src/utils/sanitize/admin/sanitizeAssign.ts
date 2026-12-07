import { AssignmentSchema } from "@shared/types";
import { ServerError } from "@utils/error/error.utils";
import { logger } from "firebase-functions";

export function sanitizeAssign(
	assign: AssignmentSchema.Types.Create,
): AssignmentSchema.Types.Create {
	const result = AssignmentSchema.Create.safeParse(assign);

	if (!result.success) {
		// TODO should be removed after asignment automation
		logger.error(
			`Unable to assign vehicle for delivery: oid ${assign.order.map((order) => `#${order.oid}`).join(" ")}`,
			{
				issues: result.error.issues.map((issue) => ({
					path: issue.path.join("."),
					message: issue.message,
					code: issue.code,
				})),
			},
		);
		throw ServerError.invalidArgument("Invalid admin profile data");
	}
	return result.data;
}
