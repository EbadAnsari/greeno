import z from "zod";
import { DocIDSchema, FieldValue } from "../../../utils/firestore.utils";
import { OrderType } from "../client/Order.type";
import {
	DeliveryBoyProfileSchema,
	OrderSchema,
	Profile,
	ProfileSchema,
} from "../index.type";
import { VehicleSchema } from "./Vehicle.type";

export namespace AssignmentType {
	export enum Type {
		PickUp = "pick-up",
		Delivery = "delivery",
	}
	export enum Status {
		Assigned = "assigned",
		Unassigned = "unassigned",

		PickedUp = "picked-up",

		OutForDelivery = "out-for-delivery",
		Delivered = "delivered",

		Failed = "failed",
	}

	export interface ProofOfDelivery extends Pick<
		OrderType.DeliveryBoyDetails,
		"otp"
	> {
		otpVerified?: boolean;

		recipientName?: Profile.Profile["details"]["fullName"];
		deliveryNotes?: OrderType.DeliveryBoyDetails["notes"];

		deliveredAt?: FieldValue;
	}

	export interface TimingInfo {
		assignedAt: FieldValue;
		acceptedAt?: FieldValue;
		pickedUpAt?: FieldValue;
		deliveredAt?: FieldValue;
	}
}

export namespace AssignmentSchema {
	export const ProofOfDelivery = OrderSchema.DeliveryBoyDetails.pick({
		otp: true,
	}).extend({
		otpVerified: z.boolean().default(false),
		recipientName: ProfileSchema.Details.pick({ fullName: true }),
		deliveryNotes: OrderSchema.DeliveryBoyDetails.pick({ notes: true }),
	});

	// export const TimingInfo = z.object({
	// 	assignedAt: z.any(),
	// 	acceptedAt: z.any().optional(),
	// 	pickedUpAt: z.any().optional(),
	// 	deliveredAt: z.any().optional(),
	// });

	export const Assignment = z
		.object({
			aid: DocIDSchema,
			type: z.enum(AssignmentType.Type),
			orders: OrderSchema.Order.pick({
				oid: true,
				price: true,
				status: true,
				delivery: true,
			}).array(),
			status: z
				.enum(AssignmentType.Status)
				.default(AssignmentType.Status.Unassigned),
			deliveryVehicle: VehicleSchema.Vehicle,
			deliveryBoy: DeliveryBoyProfileSchema.Create.pick({
				uid: true,
				details: true,
			}).optional(),
			failedReason: z.string().nonempty().optional(),
			proof: ProofOfDelivery.optional(),
			// timingInfo: TimingInfo.optional(),
		})
		.strict();

	export const Create = Assignment.pick({
		deliveryVehicle: true,
		type: true,
	}).strict();

	export const Update = Assignment.pick({
		deliveryVehicle: true,
		orders: true,
		// timingInfo: true,
	}).strict();

	export namespace Types {
		export interface Assignment extends z.infer<typeof Assignment> {}
		export interface Update extends z.infer<typeof Update> {}
		export interface Create extends z.infer<typeof Create> {}
	}
}

export interface Assignment extends AssignmentSchema.Types.Assignment {}
