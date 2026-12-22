import {
	AssignmentType,
	DocIDSchema,
	OrderType,
	RemoveOrderFromAssignmentPayload,
	RemoveOrderFromAssignmentResponse,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { assignmentCollection, orderCollection } from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";
import { z } from "zod";

const RemoveOrderPayloadSchema = z.object({
	aid: DocIDSchema,
	oids: DocIDSchema.array().nonempty("At least one order ID is required."),
});

export const removeOrderFromAssignment = onCall<
	RemoveOrderFromAssignmentPayload,
	RemoveOrderFromAssignmentResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const result = RemoveOrderPayloadSchema.safeParse(request.data);
	if (!result.success)
		throw ServerError.invalidArgument(result.error.issues[0].message);

	const { aid, oids } = result.data;
	const uniqueOids = Array.from(new Set(oids));

	const assignmentRef = assignmentCollection.doc(aid);
	const orderRefs = uniqueOids.map((oid) => orderCollection.doc(oid));

	await runTransaction(async (tx) => {
		const assignmentData = (await tx.get(assignmentRef)).data();

		if (!assignmentData)
			throw ServerError.notFound("Assignment not found.");

		if (
			assignmentData.status === AssignmentType.Status.OutForDelivery ||
			assignmentData.status === AssignmentType.Status.Delivered ||
			assignmentData.status === AssignmentType.Status.Failed
		)
			throw ServerError.failedPrecondition(
				`Cannot remove orders from an assignment with status "${assignmentData.status}".`,
			);

		const existingOids = new Set(
			assignmentData.orders.map((order) => order.oid),
		);
		const missingOid = uniqueOids.find((oid) => !existingOids.has(oid));

		if (missingOid)
			throw ServerError.notFound(
				`Order "${missingOid}" is not assigned to this assignment.`,
			);

		const orderSnaps = await Promise.all(
			orderRefs.map((orderRef) => tx.get(orderRef)),
		);

		const removeSet = new Set(uniqueOids);
		tx.update(assignmentRef, {
			orders: assignmentData.orders.filter(
				(order) => !removeSet.has(order.oid),
			),
		});

		orderSnaps.forEach((orderSnap) => {
			if (orderSnap.exists)
				tx.update(orderSnap.ref, {
					status: OrderType.Status.Preparing,
				});
		});
	});

	return { success: true };
});
