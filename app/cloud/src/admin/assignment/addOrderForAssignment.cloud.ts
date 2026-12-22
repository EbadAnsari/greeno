import {
	AddOrderToAssignmentPayload,
	AddOrderToAssignmentResponse,
	Assignment,
	AssignmentType,
	DocIDSchema,
	OrderType,
} from "@shared/types";
import { serverConfig } from "@utils/config";
import { ServerError } from "@utils/error/error.utils";
import { assignmentCollection, orderCollection } from "@utils/firestore.utils";
import { runTransaction } from "@utils/transaction";
import { verifyAdmin } from "@utils/verifyAdmin.utils";
import { onCall } from "firebase-functions/https";
import { z } from "zod";

const AddOrderPayloadSchema = z.object({
	aid: DocIDSchema,
	oids: DocIDSchema.array().nonempty("At least one order ID is required."),
});

export const addOrderForAssignment = onCall<
	AddOrderToAssignmentPayload,
	AddOrderToAssignmentResponse
>(serverConfig, async (request) => {
	await verifyAdmin(request.auth);

	const result = AddOrderPayloadSchema.safeParse(request.data);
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
				`Cannot add orders to an assignment with status "${assignmentData.status}".`,
			);

		const orderSnaps = await Promise.all(
			orderRefs.map((orderRef) => tx.get(orderRef)),
		);

		const existingOids = new Set(
			assignmentData.orders.map((order) => order.oid),
		);

		const ordersData = orderSnaps.map((snap, i) => {
			const data = snap.data();
			if (!data)
				throw ServerError.notFound(
					`Order "${uniqueOids[i]}" not found.`,
				);
			return data;
		});

		const invalidOrder = ordersData.find(
			(order) =>
				existingOids.has(order.oid) ||
				(order.status !== OrderType.Status.Placed &&
					order.status !== OrderType.Status.Preparing),
		);

		if (invalidOrder)
			throw ServerError.failedPrecondition(
				existingOids.has(invalidOrder.oid)
					? `Order "${invalidOrder.oid}" is already assigned to this assignment.`
					: `Order "${invalidOrder.oid}" cannot be assigned because its status is "${invalidOrder.status}". Only Placed or Preparing orders can be assigned.`,
			);

		const ordersToAdd: Assignment["orders"] = ordersData.map((order) => ({
			oid: order.oid,
			price: order.price,
			status: OrderType.Status.Shipped,
			delivery: order.delivery,
		}));

		tx.update(assignmentRef, {
			orders: [...assignmentData.orders, ...ordersToAdd],
		});

		orderRefs.forEach((orderRef) =>
			tx.update(orderRef, { status: OrderType.Status.Shipped }),
		);
	});

	return { success: true };
});
