export * from "./admin/admin.function.type";
export * from "./client/client.function.type";
export * from "./delivery/delivery.function.type";

export type Response<T = {}> = Promise<
	{
		success: true;
	} & T
>;
